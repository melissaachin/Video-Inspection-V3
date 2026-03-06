/**
 * Parse Video Inspection Videos CSV text.
 * Returns { videos: [{ url, inCartList }], productNames: string[] } (unique non-empty inCartList values).
 */
export function parseVideoCSV(csvText) {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim());
  const headerIndex = lines.findIndex((l) => l.startsWith('VIDEO_URL') || l === 'VIDEO_URL,IN_CART_LIST,,,');
  if (headerIndex === -1) return { videos: [], productNames: [] };

  const videos = [];
  const nameSet = new Set();

  for (let i = headerIndex + 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    const row = parseRow(line);
    if (row.url) {
      videos.push({ url: row.url, inCartList: row.inCartList });
      if (row.inCartList) nameSet.add(row.inCartList.trim());
    }
  }

  return {
    videos,
    productNames: Array.from(nameSet).filter(Boolean).sort(),
  };
}

function parseRow(line) {
  const idx = line.indexOf(',');
  if (idx === -1) return { url: line.trim(), inCartList: '' };
  const url = line.slice(0, idx).trim();
  let rest = line.slice(idx + 1);
  let inCartList = '';
  if (rest.startsWith('"')) {
    const end = rest.indexOf('"', 1);
    inCartList = (end >= 0 ? rest.slice(1, end) : rest).replace(/""/g, '"').trim();
  } else {
    const nextComma = rest.indexOf(',');
    inCartList = (nextComma >= 0 ? rest.slice(0, nextComma) : rest).trim();
  }
  return { url, inCartList };
}
