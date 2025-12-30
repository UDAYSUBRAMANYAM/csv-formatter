import { useState } from "react";

const ToonView = ({ parsedData }) => {
  if (!parsedData || !parsedData.rows.length) {
    return <p className="table-empty">No data to display</p>;
  }

  const { headers, rows } = parsedData;

  const toonText = rows
    .map((row, index) => {
      const body = headers
        .map(h => `  ${h}  => ${row[h] ?? ""}`)
        .join("\n");

      return `ROW ${index + 1}:\n${body}`;
    })
    .join("\n\n");

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(toonText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleDownload = () => {
    const blob = new Blob([toonText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "data.toon";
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

      <textarea readOnly value={toonText} />
    </div>
  );
};

export default ToonView;
