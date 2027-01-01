// 避難包同步點：貼到全新的 Google Apps Script 專案。只存打勾紀錄和人數，讀不到試算表、信箱或其他檔案
function doPost(e) {
  const lock = LockService.getScriptLock();
  let out;
  try {
    lock.waitLock(10000);
    const store = PropertiesService.getScriptProperties();
    const s = JSON.parse(store.getProperty('bag') || '{"done":{},"n":null}');
    const q = JSON.parse(e.postData.contents);
    Object.keys(q.set || {}).forEach(k => {
      if (!/^\d\d$/.test(k)) return;
      if (q.set[k]) s.done[k] = 1; else delete s.done[k];
    });
    if (q.n) {
      s.n = {};
      ['a', 'k', 'b', 'e', 'p'].forEach(k => s.n[k] = Math.min(9, Math.max(k === 'a' ? 1 : 0, Math.floor(Number(q.n[k])) || 0)));
    }
    store.setProperty('bag', JSON.stringify(s));
    out = s;
  } catch (x) {
    out = { error: 'busy' };
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
