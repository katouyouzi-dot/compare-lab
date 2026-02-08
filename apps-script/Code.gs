/**
 * 更新ボタン2つ:
 * 1) exportRecent()  … games_recent（今月）だけ更新
 * 2) exportYearly()  … games_yearly（年別）だけ更新
 *
 * products はどちらでも同じJSONに含めます（サイト側で共通利用のため）。
 * -> つまり「どっち押しても products は最新」になります。
 */

function exportRecent() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const products = sheetToObjects_(ss.getSheetByName('products')).filter(isPublished_);
  const recentAll = sheetToObjects_(ss.getSheetByName('games_recent')).filter(isPublished_);

  // B仕様: 今月（カレンダー月）のみ残す
  const now = new Date();
  const recent = recentAll.filter(r => {
    const d = parseDate_(r.release_date);
    if (!d) return true; // release_date 未入力は残す（運用初期に便利）
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  });

  const existing = readExistingJson_();
  const payload = {
    generatedAt: new Date().toISOString(),
    products: products,
    games_recent: recent,
    games_yearly: (existing && existing.games_yearly) ? existing.games_yearly : {}
  };

  writeJsonToDrive_(payload);
  SpreadsheetApp.getUi().alert('更新完了：今月の話題（games_recent）を更新しました');
}

function exportYearly() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const products = sheetToObjects_(ss.getSheetByName('products')).filter(isPublished_);
  const rows = sheetToObjects_(ss.getSheetByName('games_yearly')).filter(isPublished_);

  // year列でグルーピング
  const games_yearly = {};
  rows.forEach(r => {
    const y = String(r.year || '').trim();
    if (!y) return;
    if (!games_yearly[y]) games_yearly[y] = [];
    const copy = Object.assign({}, r);
    delete copy.year;
    games_yearly[y].push(copy);
  });

  const existing = readExistingJson_();
  const payload = {
    generatedAt: new Date().toISOString(),
    products: products,
    games_recent: (existing && existing.games_recent) ? existing.games_recent : [],
    games_yearly: games_yearly
  };

  writeJsonToDrive_(payload);
  SpreadsheetApp.getUi().alert('更新完了：年別（games_yearly）を更新しました');
}

// ---------------- helpers ----------------

function isPublished_(r){
  return String(r.published).toUpperCase() !== 'FALSE';
}

function parseDate_(v){
  if (!v) return null;
  // Sheetsの日付型/文字列どちらでも対応
  if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v.getTime())) return v;
  const d = new Date(String(v));
  if (isNaN(d.getTime())) return null;
  return d;
}

function sheetToObjects_(sheet) {
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0].map(h => String(h).trim());
  return values.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    return obj;
  });
}

function getOrCreateFolder_(name) {
  const it = DriveApp.getFoldersByName(name);
  return it.hasNext() ? it.next() : DriveApp.createFolder(name);
}

function writeJsonToDrive_(payload){
  const folderName = 'site-data';
  const fileName = 'site-data.json';
  const folder = getOrCreateFolder_(folderName);

  const existing = folder.getFilesByName(fileName);
  let file;

  if (existing.hasNext()) {
    file = existing.next();
    file.setContent(JSON.stringify(payload, null, 2));
  } else {
    file = folder.createFile(
      fileName,
      JSON.stringify(payload, null, 2)
    );
  }
}

function readExistingJson_(){
  try{
    const folder = getOrCreateFolder_('site-data');
    const it = folder.getFilesByName('site-data.json');
    if (!it.hasNext()) return null;
    const file = it.next();
    const txt = file.getBlob().getDataAsString();
    return JSON.parse(txt);
  }catch(e){
    return null;
  }
}
