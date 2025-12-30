import { useEffect } from "react";

const InputPreview = ({ file, content, setContent }) => {
  useEffect(() => {
    if (!file) return;

    setContent("");
    const reader = new FileReader();
    reader.onload = (e) => {
      setContent(e.target.result);
    };
    reader.readAsText(file);
  }, [file, setContent]);

  return (
    <div className="input-view">
      <pre className="input-preview">
        {content.slice(0, 450)}
      </pre>
    </div>
  );
};

export default InputPreview;