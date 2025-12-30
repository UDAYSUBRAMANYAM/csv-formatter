import { useState } from "react";
import { exportToExcel } from "../Utils/exportToExcel";

const ExcelView = ({ parsedData }) => {
    if (!parsedData ||!Array.isArray(parsedData.rows) ||parsedData.rows.length === 0){
    return <p className="table-empty">No data to display</p>;
  }
  const { headers = [], rows = [] } = parsedData;

  const ROW_STEP = 10;
  const COL_STEP = 5;

  const [visibleRows, setVisibleRows] = useState(ROW_STEP);
  const [visibleCols, setVisibleCols] = useState(COL_STEP);
  const [fileName, setFileName] = useState("csv-cleaned");

  if (!headers.length || !rows.length) {
    return <p className="table-empty">No data to display</p>;
  }

  const shownHeaders = headers.slice(0, visibleCols);
  const shownRows = rows.slice(0, visibleRows);

  return (
    <div className="modern-table-wrapper">
      <div className="modern-table-scroll fixed-height">
        <table className="modern-table">
          <thead>
            <tr>
              {shownHeaders.map(h => <th key={h}>{h}</th>)}
            </tr>
          </thead>

          <tbody>
            {shownRows.map((row, i) => (
              <tr key={i}>
                {shownHeaders.map(h => (
                  <td key={h}>{row[h]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="modern-table-controls">
        {visibleRows < rows.length && (
          <button onClick={() => setVisibleRows(v => v + ROW_STEP)}>
            Load more rows
          </button>
        )}

        {visibleCols < headers.length && (
          <button onClick={() => setVisibleCols(c => c + COL_STEP)}>
            Load more columns
          </button>
        )}
        <input
            type="text"
            className="filename-input"
            placeholder="File name"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
        />
        <button
            className="export-btn"
            disabled={!rows.length}
            onClick={() => {
                const safeName = fileName.trim() || "csv-cleaned";
                exportToExcel(parsedData, `${safeName}.xlsx`);
            }}
            >
            Export to Excel
        </button>
      </div>
    </div>
  );
};

export default ExcelView;
