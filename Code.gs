const FOLDER_ID = '1RBn1cLmqBVhYZRhd0zKnzFCce5CculM7';

function doGet(e) {
  const p = (e && e.parameter) || {};
  const callback = p.callback;
  try {
    let result;
    if (p.action === 'image') {
      const file = DriveApp.getFileById(p.id);
      const blob = file.getBlob();
      result = {
        success: true,
        mimeType: blob.getContentType(),
        base64: Utilities.base64Encode(blob.getBytes())
      };
    } else {
      const files = [];
      scanFolder_(DriveApp.getFolderById(FOLDER_ID), files);
      result = { success: true, count: files.length, files: files };
    }
    return output_(result, callback);
  } catch (err) {
    return output_({ success: false, error: String(err && err.message || err) }, callback);
  }
}

function scanFolder_(folder, files) {
  const it = folder.getFiles();
  while (it.hasNext()) {
    const f = it.next();
    if (f.getMimeType().indexOf('image/') === 0) {
      files.push({
        id: f.getId(),
        name: f.getName(),
        mimeType: f.getMimeType(),
        url: 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(f.getId()) + '&sz=w500'
      });
    }
  }
  const folders = folder.getFolders();
  while (folders.hasNext()) scanFolder_(folders.next(), files);
}

function output_(obj, callback) {
  const json = JSON.stringify(obj);
  if (callback && /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}
