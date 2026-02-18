const { v4 } = require("uuid");
const { read_file, write_file } = require("../api/file-system");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "username, email, password are required",
      });
    }

    const users = read_file("register.json");

    const foundedEmail = users.find((u) => u.email === email);
    if (foundedEmail) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const foundedUsername = users.find((u) => u.username === username);
    if (foundedUsername) {
      return res.status(400).json({
        message: "Username already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 8);

   
    const isFirstUser = users.length === 0;

    const newUser = {
      id: v4(),
      username,
      email,
      password: hashPassword,
      role: isFirstUser ? "superadmin" : "user",
    };

    users.push(newUser);
    write_file("register.json", users);

    res.status(201).json({
      message: "Registered",
      role: newUser.role,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "email and password are required",
      });
    }

    const users = read_file("register.json");

    const foundedUser = users.find((u) => u.email === email);

    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isCorrect = await bcrypt.compare(password, foundedUser.password);

    if (!isCorrect) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const payload = {
      id: foundedUser.id,
      email: foundedUser.email,
      username: foundedUser.username,
      role: foundedUser.role,
    };

    const token = jwt.sign(payload, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    res.status(200).json({
      message: "Success",
      token,
      user: {
        id: foundedUser.id,
        username: foundedUser.username,
        email: foundedUser.email,
        role: foundedUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  register,
  login,
};
