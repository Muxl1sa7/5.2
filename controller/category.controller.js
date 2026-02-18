const { v4 } = require("uuid");
const { read_file, write_file } = require("../api/file-system");

// GET ALL
const getAllCategories = (req, res) => {
  try {
    const categories = read_file("categories.json");
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD 
const addCategory = (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "name is required",
      });
    }

    const categories = read_file("categories.json");

    const founded = categories.find(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    );

    if (founded) {
      return res.status(400).json({
        message: "Category already exists",
      });
    }

    const newCategory = {
      id: v4(),
      name,
      createdAt: new Date().toISOString(),
    };

    categories.push(newCategory);
    write_file("categories.json", categories);

    res.status(201).json({
      message: "Category added",
      category: newCategory,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllCategories,
  addCategory,
};


let images = []; 
exports.getAllImages = (req, res) => {
  res.json(images); 
};
