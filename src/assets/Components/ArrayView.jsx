import { useState } from "react";

const ArrayView = ({ parsedData }) => {
  if (!parsedData || !parsedData.rows.length) {
    return <p className="table-empty">No data to display</p>;
  }

  const { headers, rows } = parsedData;

  const arrayData = [
    headers,
    ...rows.map(row => headers.map(h => row[h] ?? ""))
  ];

  const arrayText = JSON.stringify(arrayData, null, 2);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(arrayText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleDownload = () => {
    const blob = new Blob([arrayText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "data-array.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="view-wrapper">
      <div className="view-actions">
        <button onClick={handleCopy}>
          {copied ? "Copied ✓" : "Copy"}
        </button>
        <button onClick={handleDownload}>Download</button>
      </div>

      <textarea readOnly value={arrayText} />
    </div>
  );
};

export default ArrayView;
