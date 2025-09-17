

import Chat from "../models/chat.js";

// API controller for controlling chat
// when we want to create new chat its just new empty chat at the starting after we can add our ai responce in which using id of it
export const createChat = async (req, res) => {
  try {
    // Extract user id from the request object (set earlier by auth middleware)
    // thise run after middleware that means req.user has all info of user from that we extract _id
    const userId = req.user._id;

    const chatData = {
      userId,
      messages: [],
      name: "New Chat",
      userName: req.user.name,
    };
    await Chat.create(chatData);
    res.json({ success: true, message: "Chat created" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


// API Controller for getting all chats
export const getChats = async (req, res) => {
  try {
    const userId = req.user._id;
    const chats = await Chat.find({ userId }).sort({ updated: -1 });// Sort them by "updated" field in descending order (latest first)

    res.json({ success: true, chats });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


//API controller for deleting a chat
export const deleteChat = async (req, res) => {
  try {
    const userId = req.user._id;
    const {chatId}= req.body;

    // Delete the chat that matches both chatId and belongs to the user
    await Chat.deleteOne({_id:chatId, userId})

    res.json({ success: true, message:"Chat deleted" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

