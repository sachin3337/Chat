import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { Chat } from "openai/resources/index.mjs";

// generate JWT
const generateTocken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    // when sing it check id with secret token
    expiresIn: "30d",
  });
};

// API to register user
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.json({ success: false, message: "User already exists" });
    }

    const user = await User.create({ name, email, password });

    const token = generateTocken(user._id);
    res.json({ success: true, token }); // if success true show info else not
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// API to login user
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (isMatch) {
        const token = generateTocken(user._id);
        return res.json({ success: true, token });
      }
    }
    return res.json({ success: false, message: "Invalid email or password" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// API to get user data

// When a user logs in or registers, you give them a JWT token.
// Now the question is:
// How does the backend know which user is making a request later?
// Answer: The frontend sends the token with the request → backend checks the token → backend finds the user → backend gives back the user’s data.
// That’s exactly what your getUser is doing

export const getUser = async (req, res) => {
  try {
    const user = req.user;
    return res.json({ sussess: true, user });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// api to get published images
export const getPublishedImages = async (req, res) => {
  try {
    const publishedImagesMessages = await Chat.aggregate([
      { $unwind: "$messages" },
      {
        $match: {
          "messages.isImage": true,
          "messages.isPublished": true,
        },
      },
      {
        $project: {
          // Removes _id field (_id: 0).
          // Renames messages.content → imageUrl.
          // Keeps userName.
          // result { "imageUrl": "img1.png", "userName": "Sachin" }
          _id: 0,
          imageUrl: "$messages.content",
          userName: "$userName",
        },
      },
    ]);

    //     After aggregation, we might get an array like:
    //     [
    //   { "imageUrl": "img1.png", "userName": "Sachin" },
    //   { "imageUrl": "img2.png", "userName": "Onkar" }
    // ]
    // Reverses the order → so newest images appear first.
    res.json({ success: true, images: publishedImagesMessages.reverse() });

    
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
