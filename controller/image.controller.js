const { v4 } = require("uuid");
const { read_file, write_file } = require("../api/file-system");
const path = require("path");
const fs = require("fs");

// GET ALL images
const getAllImages = (req, res) => {
  try {
    const images = read_file("images.json");
    res.status(200).json(images);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ONE image
const getOneImage = (req, res) => {
  try {
    const { id } = req.params;
    const images = read_file("images.json");

    const founded = images.find((img) => img.id === id);

    if (!founded) {
      return res.status(404).json({
        message: "Image not found",
      });
    }

    res.status(200).json(founded);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET images by category
const getImagesByCategory = (req, res) => {
  try {
    const { category_id } = req.params;
    const images = read_file("images.json");

    const filtered = images.filter((img) => img.category_id === category_id);

    res.status(200).json(filtered);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD image (superadmin)
const addImage = (req, res) => {
  try {
    const { name, category_id } = req.body;

    if (!name || !category_id) {
      return res.status(400).json({
        message: "name and category_id are required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "image file is required (field name: image)",
      });
    }

    const categories = read_file("categories.json");
    const foundedCategory = categories.find((c) => c.id === category_id);

    if (!foundedCategory) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    const images = read_file("images.json");

    const newImage = {
      id: v4(),
      name,
      category_id,
      category_name: foundedCategory.name,
      image_url: `/upload/image/${req.file.filename}`,
      createdAt: new Date().toISOString(),
      added_by: req.user.id,
      added_by_username: req.user.username,
    };

    images.push(newImage);
    write_file("images.json", images);

    res.status(201).json({
      message: "Image added",
      image: newImage,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE image (superadmin)
const updateImage = (req, res) => {
  try {
    const { id } = req.params;
    const { name, category_id } = req.body;

    const images = read_file("images.json");
    const founded = images.find((img) => img.id === id);

    if (!founded) {
      return res.status(404).json({
        message: "Image not found",
      });
    }

    if (category_id) {
      const categories = read_file("categories.json");
      const foundedCategory = categories.find((c) => c.id === category_id);

      if (!foundedCategory) {
        return res.status(404).json({
          message: "Category not found",
        });
      }

      founded.category_id = foundedCategory.id;
      founded.category_name = foundedCategory.name;
    }

    if (name) founded.name = name;

    write_file("images.json", images);

    res.status(200).json({
      message: "Image updated",
      image: founded,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE image (superadmin)
const deleteImage = (req, res) => {
  try {
    const { id } = req.params;

    const images = read_file("images.json");
    const founded = images.find((img) => img.id === id);

    if (!founded) {
      return res.status(404).json({
        message: "Image not found",
      });
    }

    // faylni ham o'chirish
    const filePath = path.join(
      __dirname,
      "..",
      founded.image_url.replace("/", "")
    );

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    const newImages = images.filter((img) => img.id !== id);
    write_file("images.json", newImages);

    res.status(200).json({
      message: "Image deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllImages,
  getOneImage,
  getImagesByCategory,
  addImage,
  updateImage,
  deleteImage,
};
