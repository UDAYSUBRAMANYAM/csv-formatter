import * as XLSX from "xlsx";

export const exportToExcel = (parsedData, fileName = "output.xlsx") => {
  if (!parsedData || !parsedData.rows.length) return;

  const { rows } = parsedData;

  // 1. Convert rows (array of objects) → worksheet
  const worksheet = XLSX.utils.json_to_sheet(rows);

  // 2. Create a workbook
  const workbook = XLSX.utils.book_new();

  // 3. Append worksheet to workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

  // 4. Trigger download
  XLSX.writeFile(workbook, fileName);
};
