import { useState } from "react";
import "./App.css";
import {NavOptions, InputPreview, FileImport, ExcelOptions, ExcelView, JsonView, XmlView, ArrayView,ToonView} from "./assets/Components";


import { parseCSV } from "./assets/Utils/ParseCsv";


function App() {
  const [option, setOption] = useState("arrays");
  const [file, setFile] = useState(null);
  const [content, setContent] = useState("");
  
  const [useHeader, setUseHeader] = useState(true);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [removeEmptyRows, setRemoveEmptyRows] = useState(false);
  
  const parsedData = parseCSV(content);
  return (
    <>
      <FileImport setFile={setFile} />
      <InputPreview file={file} content={content} setContent={setContent} />
      <NavOptions setOption={setOption} />

      {option === "excelsheet" && (
        <>
          <ExcelOptions
            useHeader={useHeader}
            setUseHeader={setUseHeader}
            removeDuplicates={removeDuplicates}
            setRemoveDuplicates={setRemoveDuplicates}
            removeEmptyRows={removeEmptyRows}
            setRemoveEmptyRows={setRemoveEmptyRows}
          />
          <ExcelView parsedData={parsedData} />
        </>
        
      )}
      {option === "jsons" && <JsonView parsedData={parsedData} />}
      {option === "arrays" && <ArrayView parsedData={parsedData} />}
      {option === "xml" && <XmlView parsedData={parsedData} />}
      {option === "toon" && <ToonView parsedData={parsedData} />}
    </>
  );
}

export default App;
