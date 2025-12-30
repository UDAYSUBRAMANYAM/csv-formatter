export const convertToJSON = (parsedData, pretty = true) => {
  if (!parsedData || !parsedData.rows) return "";

  return pretty
    ? JSON.stringify(parsedData.rows, null, 2)
    : JSON.stringify(parsedData.rows);
};
