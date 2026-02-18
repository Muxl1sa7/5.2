const fs = require("fs");
const path = require("path");

const read_file = (fileName) => {
  const filePath = path.join(__dirname, "..", "module", fileName);

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]));
  }

  const data = fs.readFileSync(filePath, "utf-8");

  try {
    return JSON.parse(data || "[]");
  } catch (error) {
    return [];
  }
};

const write_file = (fileName, data) => {
  const filePath = path.join(__dirname, "..", "module", fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

module.exports = {
  read_file,
  write_file,
};
