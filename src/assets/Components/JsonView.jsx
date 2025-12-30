import { useState } from "react";

const JsonView = ({ parsedData }) => {
  if (!parsedData || !parsedData.rows.length) {
    return <p className="table-empty">No data to display</p>;
  }

  const jsonText = JSON.stringify(parsedData.rows, null, 2);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(jsonText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonText], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "data.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="view-wrapper">
      {/* Top bar (ChatGPT style) */}
      <div className="view-actions">
        <button onClick={handleCopy}>
          {copied ? "Copied ✓" : "Copy"}
        </button>
        <button onClick={handleDownload}>Download</button>
      </div>

      {/* View area */}
      <textarea readOnly value={jsonText} />
    </div>
  );
};

export default JsonView;
