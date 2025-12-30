const NavOptions = ({setOption }) => {
  return (
    <nav className="nav-options">
      <button onClick={() => setOption("arrays")}>Arrays</button>
      <button onClick={() => setOption("jsons")}>JSONs</button>
      <button onClick={() => setOption("excelsheet")}>ExcelSheet</button>
      <button onClick={() => setOption("xml")}>XML</button>
      <button onClick={() => setOption("toon")}>Toon</button>
    </nav>
  );
};

export default NavOptions;
