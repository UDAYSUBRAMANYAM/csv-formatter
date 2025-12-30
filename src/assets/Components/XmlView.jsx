import { useState } from "react";

const XmlView = ({ parsedData }) => {
  if (!parsedData || !parsedData.rows.length) {
    return <p className="table-empty">No data to display</p>;
  }

  const { headers, rows } = parsedData;

  let xml = `<rows>\n`;
  rows.forEach(row => {
    xml += `  <row>\n`;
    headers.forEach(h => {
      xml += `    <${h}>${row[h]}</${h}>\n`;
    });
    xml += `  </row>\n`;
  });
  xml += `</rows>`;

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(xml);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleDownload = () => {
    const blob = new Blob([xml], { type: "application/xml" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "data.xml";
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

      <textarea readOnly value={xml} />
    </div>
  );
};

export default XmlView;
