export const parseCSV = (
  content,
  {
    useHeader = true,
    removeEmptyRows = false,
    removeDuplicates = false
  } = {}
) => {
  if (!content) return { headers: [], rows: [] };

  let lines = content
    .trim()
    .split(/\r?\n/);

  // Remove empty rows
  if (removeEmptyRows) {
    lines = lines.filter(line =>
      line.split(",").some(cell => cell.trim() !== "")
    );
  }

  if (!lines.length) return { headers: [], rows: [] };

  let headers = [];
  let dataLines = [];

  if (useHeader) {
    headers = lines[0].split(",").map(h => h.trim());
    dataLines = lines.slice(1);
  } else {
    const columnCount = lines[0].split(",").length;
    headers = Array.from({ length: columnCount }, (_, i) => `col${i + 1}`);
    dataLines = lines;
  }

  let rows = dataLines.map(line => {
    const values = line.split(",");
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i]?.trim() || "";
    });
    return obj;
  });

  // Remove duplicates
  if (removeDuplicates) {
    const seen = new Set();
    rows = rows.filter(row => {
      const key = JSON.stringify(row);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  return { headers, rows };
};
