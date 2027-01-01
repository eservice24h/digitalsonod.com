/**
 * apps-script/Code.gs — Smart Union / Digital Sonod Backend Template (No Secrets)
 * Google Sheet -> Extensions -> Apps Script -> Deploy as Web App (Anyone)
 */

const SHEET_NAMES = {
  ACCOUNTS: "System_Accounts",
  OFFICES: "Offices",
  APPLICATIONS: "Applications",
  CERTIFICATES: "Certificates",
  MESSAGES: "Messages",
  NOTICES: "Notices",
  AUDIT_LOGS: "Audit_Logs"
};

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = String(params.action || "").trim();

    if (action === "get_offices") {
      return jsonOut_({ ok: true, offices: readSheetRows_(SHEET_NAMES.OFFICES) });
    }
    if (action === "get_applications") {
      const officeId = String(params.office_id || "all").toLowerCase().trim();
      const rows = readSheetRows_(SHEET_NAMES.APPLICATIONS);
      const filtered = officeId === "all"
        ? rows
        : rows.filter(r => String(r.Office_ID || "").toLowerCase().trim() === officeId);
      return jsonOut_({ ok: true, applications: filtered });
    }
    if (action === "get_certificates") {
      const officeId = String(params.office_id || "all").toLowerCase().trim();
      const rows = readSheetRows_(SHEET_NAMES.CERTIFICATES);
      const filtered = officeId === "all"
        ? rows
        : rows.filter(r => String(r.Office_ID || "").toLowerCase().trim() === officeId);
      return jsonOut_({ ok: true, certificates: filtered });
    }
    if (action === "get_messages") {
      return jsonOut_({ ok: true, messages: readSheetRows_(SHEET_NAMES.MESSAGES) });
    }
    if (action === "get_notices") {
      return jsonOut_({ ok: true, notices: readSheetRows_(SHEET_NAMES.NOTICES) });
    }

    return jsonOut_({ ok: false, message: "Unsupported GET action" });
  } catch (err) {
    return jsonOut_({ ok: false, message: String(err) });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const body = JSON.parse(raw);
    const action = String(body.action || "").trim();

    if (action === "system_login") {
      return handleLogin_(body, true);
    }
    if (action === "office_login") {
      return handleLogin_(body, false);
    }
    if (action === "add_office") {
      return handleAddOffice_(body);
    }
    if (action === "add_office_account") {
      return handleAddOfficeAccount_(body);
    }
    if (action === "createApplication") {
      return handleCreateApplication_(body);
    }
    if (action === "updateOfficeFee") {
      return handleUpdateOfficeFee_(body);
    }
    if (action === "approveApplication") {
      return handleApproveApplication_(body);
    }
    if (action === "add_notice") {
      return handleAddNotice_(body);
    }

    return jsonOut_({ ok: false, message: "Unsupported POST action" });
  } catch (err) {
    return jsonOut_({ ok: false, message: String(err) });
  }
}

function handleLogin_(body, isSystemMode) {
  const id = String(body.email || body.username || "").trim().toLowerCase();
  const pass = String(body.password || "");
  const rows = readSheetRows_(SHEET_NAMES.ACCOUNTS);

  const match = rows.find(r => {
    const userMatch =
      String(r.Username || "").trim().toLowerCase() === id ||
      String(r.Email || "").trim().toLowerCase() === id;
    const activeOk = String(r.Status || "Active").toLowerCase() === "active";
    const passOk = String(r.Password || "") === pass;
    const role = String(r.Role || "").trim();
    const roleOk = isSystemMode ? (role === "chief_admin" || role === "super_admin") : true;
    return userMatch && activeOk && passOk && roleOk;
  });

  if (!match) {
    return jsonOut_({ ok: false, message: "Invalid credentials or inactive account" });
  }

  const role = String(match.Role || (isSystemMode ? "chief_admin" : "office_admin"));
  const redirect = role === "chief_admin" || role === "super_admin"
    ? "/chief-admin"
    : (role === "operator" ? "/operator-dashboard" : "/dashboard");

  appendAuditLog_(actionNameForLogin_(isSystemMode), match.Email || match.Username, role);

  return jsonOut_({
    ok: true,
    role: role,
    username: match.Username || "",
    email: match.Email || "",
    name: match.Full_Name || "",
    officeId: match.Office_ID || (isSystemMode ? "all" : ""),
    redirect: redirect
  });
}

function actionNameForLogin_(isSystemMode) {
  return isSystemMode ? "system_login" : "office_login";
}

function handleAddOffice_(body) {
  const sheet = getOrCreateSheet_(SHEET_NAMES.OFFICES, [
    "Office_ID", "Office_Name_BN", "Office_Name_EN", "Office_Type",
    "Sender_Gmail", "Contact_Phone", "Logo_URL", "Seal_URL",
    "Signature_URL", "Theme_Color", "Active"
  ]);
  const officeId = String(body.officeId || "").toLowerCase().trim();
  if (!officeId) return jsonOut_({ ok: false, message: "officeId required" });

  upsertByKey_(sheet, "Office_ID", officeId, {
    Office_ID: officeId,
    Office_Name_BN: body.officeNameBn || "",
    Office_Name_EN: body.officeNameEn || "",
    Office_Type: body.officeType || "union",
    Sender_Gmail: body.senderGmail || "",
    Contact_Phone: body.contactPhone || "",
    Theme_Color: body.themeColor || "#006a4e",
    Active: true
  });

  appendAuditLog_("add_office", body.by || "chief_admin", officeId);
  return jsonOut_({ ok: true });
}

function handleAddOfficeAccount_(body) {
  const sheet = getOrCreateSheet_(SHEET_NAMES.ACCOUNTS, [
    "Account_ID", "Username", "Email", "Password",
    "Role", "Full_Name", "Office_ID", "Status"
  ]);
  const email = String(body.email || "").toLowerCase().trim();
  if (!email) return jsonOut_({ ok: false, message: "email required" });

  upsertByKey_(sheet, "Email", email, {
    Account_ID: body.accountId || ("ACC-" + Date.now()),
    Username: body.username || email.split("@")[0],
    Email: email,
    Password: body.password || "",
    Role: body.role || "office_admin",
    Full_Name: body.nameBn || "",
    Office_ID: String(body.officeId || "").toLowerCase().trim(),
    Status: "Active"
  });

  appendAuditLog_("add_office_account", body.by || "chief_admin", email);
  return jsonOut_({ ok: true });
}

function handleCreateApplication_(body) {
  const rec = body.record || {};
  const sheet = getOrCreateSheet_(SHEET_NAMES.APPLICATIONS, [
    "Tracking_No", "Office_ID", "Sonod_Type", "Applicant_Name",
    "NID_or_BirthReg", "Server_Fee_Status", "Server_Fee_TxID",
    "Office_Fee_Status", "Office_Fee", "Status", "Submitted_At"
  ]);
  sheet.appendRow([
    rec.trackingNo || "",
    String(rec.officeId || body.officeId || "").toLowerCase(),
    rec.sonodType || "",
    rec.nameBn || "",
    rec.nid || "",
    rec.serverFeeStatus || "Unpaid",
    rec.trxId || "",
    rec.officeFeeStatus || "Unpaid",
    rec.officeFee || 0,
    rec.status || "Pending",
    rec.submittedAt || new Date().toISOString()
  ]);
  return jsonOut_({ ok: true });
}

function handleUpdateOfficeFee_(body) {
  const sheet = getOrCreateSheet_(SHEET_NAMES.APPLICATIONS, [
    "Tracking_No", "Office_ID", "Sonod_Type", "Applicant_Name",
    "NID_or_BirthReg", "Server_Fee_Status", "Server_Fee_TxID",
    "Office_Fee_Status", "Office_Fee", "Status", "Submitted_At"
  ]);
  updateRowByKey_(sheet, "Tracking_No", body.trackingNo, {
    Office_Fee_Status: body.status || "Paid",
    Office_Fee: body.officeFee || 0
  });
  return jsonOut_({ ok: true });
}

function handleApproveApplication_(body) {
  const appSheet = getOrCreateSheet_(SHEET_NAMES.APPLICATIONS, [
    "Tracking_No", "Office_ID", "Sonod_Type", "Applicant_Name",
    "NID_or_BirthReg", "Server_Fee_Status", "Server_Fee_TxID",
    "Office_Fee_Status", "Office_Fee", "Status", "Submitted_At"
  ]);
  updateRowByKey_(appSheet, "Tracking_No", body.trackingNo, { Status: "Approved" });

  const cert = body.certificate || {};
  if (cert.certNo) {
    const certSheet = getOrCreateSheet_(SHEET_NAMES.CERTIFICATES, [
      "Certificate_No", "Office_ID", "Sonod_Type",
      "Applicant_Name_BN", "NID_or_BirthReg", "Issue_Date"
    ]);
    certSheet.appendRow([
      cert.certNo,
      String(cert.officeId || body.officeId || "").toLowerCase(),
      cert.type || "",
      cert.nameBn || "",
      cert.nid || "",
      cert.issueDate || new Date().toLocaleDateString("en-GB")
    ]);
  }
  return jsonOut_({ ok: true });
}

function handleAddNotice_(body) {
  const sheet = getOrCreateSheet_(SHEET_NAMES.NOTICES, [
    "Date", "Title", "Office_ID", "Content", "Posted_By"
  ]);
  sheet.appendRow([
    new Date().toLocaleDateString("en-GB"),
    body.title || "",
    String(body.officeId || "all").toLowerCase(),
    body.content || "",
    body.postedBy || "chief_admin"
  ]);
  return jsonOut_({ ok: true });
}

function readSheetRows_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(name);
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0].map(h => String(h).trim());
  return values.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = row[i]; });
    return obj;
  });
}

function getOrCreateSheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
  }
  return sheet;
}

function upsertByKey_(sheet, keyCol, keyVal, dataObj) {
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  const keyIdx = headers.indexOf(keyCol);
  let targetRow = -1;

  for (let i = 1; i < values.length; i++) {
    if (String(values[i][keyIdx] || "").toLowerCase().trim() === String(keyVal).toLowerCase().trim()) {
      targetRow = i + 1;
      break;
    }
  }

  const rowArr = headers.map(h => (dataObj[h] !== undefined ? dataObj[h] : ""));
  if (targetRow > 0) {
    sheet.getRange(targetRow, 1, 1, headers.length).setValues([rowArr]);
  } else {
    sheet.appendRow(rowArr);
  }
}

function updateRowByKey_(sheet, keyCol, keyVal, patchObj) {
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  const keyIdx = headers.indexOf(keyCol);
  if (keyIdx < 0) return;

  for (let i = 1; i < values.length; i++) {
    if (String(values[i][keyIdx] || "").trim() === String(keyVal || "").trim()) {
      Object.keys(patchObj).forEach(k => {
        const colIdx = headers.indexOf(k);
        if (colIdx >= 0) sheet.getRange(i + 1, colIdx + 1).setValue(patchObj[k]);
      });
      break;
    }
  }
}

function appendAuditLog_(action, actor, target) {
  const sheet = getOrCreateSheet_(SHEET_NAMES.AUDIT_LOGS, [
    "Timestamp", "Action", "Actor", "Target"
  ]);
  sheet.appendRow([new Date().toISOString(), action, actor, target]);
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
