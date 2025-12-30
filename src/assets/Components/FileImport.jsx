const FileImport = ({ setFile }) => {
  const handleChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const isCSV =
      selectedFile.type === "text/csv" ||
      selectedFile.name.toLowerCase().endsWith(".csv");

    if (!isCSV) {
      alert("Only CSV files are allowed");
      return;
    }

    setFile(selectedFile);
  };

  return (
    <div className="file-import">
      <label className="drag-box">
        <input type="file" accept=".csv" onChange={handleChange} hidden />
        <p>Drag & drop CSV here</p>
        <span>or click to upload</span>
      </label>
    </div>
  );
};

export default FileImport;