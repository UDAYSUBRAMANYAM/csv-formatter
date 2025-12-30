const ImportOptions = ({
  useHeader,
  setUseHeader,
  removeDuplicates,
  setRemoveDuplicates,
  removeEmptyRows,
  setRemoveEmptyRows
}) => {
  return (
    <div className="import-options">
      <h3 className="options-title">Cleaning Options</h3>

      <div className="option-group">
        <p>Use first row as header?</p>
        <label className="radio-label">
          <input
            type="radio"
            name="header"
            checked={useHeader}
            onChange={() => setUseHeader(true)}
          />
          Yes
        </label>
        <label className="radio-label">
          <input
            type="radio"
            name="header"
            checked={!useHeader}
            onChange={() => setUseHeader(false)}
          />
          No
        </label>
      </div>

      <div className="option-group">
        <p>Remove duplicate rows?</p>
        <label className="radio-label">
          <input
            type="radio"
            name="duplicates"
            checked={removeDuplicates}
            onChange={() => setRemoveDuplicates(true)}
          />
          Yes
        </label>
        <label className="radio-label">
          <input
            type="radio"
            name="duplicates"
            checked={!removeDuplicates}
            onChange={() => setRemoveDuplicates(false)}
          />
          No
        </label>
      </div>

      <div className="option-group">
        <p>Remove empty rows?</p>
        <label className="radio-label">
          <input
            type="radio"
            name="empty"
            checked={removeEmptyRows}
            onChange={() => setRemoveEmptyRows(true)}
          />
          Yes
        </label>
        <label className="radio-label">
          <input
            type="radio"
            name="empty"
            checked={!removeEmptyRows}
            onChange={() => setRemoveEmptyRows(false)}
          />
          No
        </label>
      </div>
    </div>
  );
};

export default ImportOptions;
