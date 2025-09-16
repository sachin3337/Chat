// text-based AI chat message controller

import axios from "axios";
import openai  from "../configs/openai.js";
import Chat from "../models/chat.js";
import User from "../models/User.js";
import imagekit from "../configs/imagekit.js";

export const textMessageController = async (req, res) => {
  try {
    const userId = req.user._id;

    // Check Credits
    if (req.user.credits < 1) {
      return res.json({
        success: false,
        message: "you don't have enough credits to use this feature",
      });
    }

    const { chatId, prompt } = req.body;
    const chat = await Chat.findOne({ userId, _id: chatId });

    // prompt also store in messages
    chat.messages.push({
      role: "user",
      content: prompt,
      timestamp: Date.now(),
      isImage: false,
    });

    // this function send the request to model with prompt from user model generate multiple responce(choices) we select first one
    const { choices } = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    // first choices store in message with time and say is message not image
    const reply = {
      ...choices[0].message,
      timestamp: Date.now(),
      isImage: false,
    };

    res.json({ success: true, reply }); // before saving then give responce to client

    chat.messages.push(reply)
    await chat.save();

    await User.updateOne({ _id: userId }, { $inc: { credits: -1 } }); // and credits scrore decrease by -1
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Image Generation Message controller
export const imageMessageController = async (req, res) => {
  try {
    const userId = req.user._id;

    // Check Credits
    if (req.user.credits < 2) {
      return res.json({
        success: false,
        message: "you don't have enough credits to use this feature",
      });
    }

    const { prompt, chatId, isPublished } = req.body;

    //find chat
    const chat = await Chat.findOne({ userId, _id: chatId });

    // push user message
    chat.messages.push({
      role: "user",
      content: prompt,
      timestamp: Date.now(),
      isImage: false,
    });

    // prompt = text the user gives (like "a cute cat playing guitar").
    // encodeURIComponent makes the string safe for a URL (spaces → %20, etc).
    // Without encoding, special characters in the prompt could break the URL.
    const encodePrompt = encodeURIComponent(prompt);

    // Construct imagekit Ai generation url
    // You’re building the URL that ImageKit understands for AI image generation.
    //     process.env.IMAGE_KIT_URL_ENDPOINT → your ImageKit base endpoint.
    // ik-genimg-prompt-${encodePrompt} → tells ImageKit to generate an image using the encoded prompt.
    const generatedImageUrl = `${process.env.IMAGE_KIT_URL_ENDPOINT}/
    ik-genimg-prompt-${encodePrompt}/quickgpt/${Date.now()}.png?tr=w-800,h-800`;

    // trigger generation by fetching from ImageKit
    //     You send a GET request to the generated URL.
    // responseType: "arraybuffer" → tells Axios to fetch raw binary data (not text/JSON).
    // At this point, you actually receive the generated image as binary.
    const aiImageResponse = await axios.get(generatedImageUrl, {
      responseType: "arraybuffer",
    });

    // Conver to base64
    //     Buffer.from(aiImageResponse.data, "binary") → converts raw binary data into a Node.js Buffer.
    // .toString("base64") → encodes the buffer into base64 string.
    // Then prepends data:image/png;base64, → so ImageKit knows it’s a PNG image.
    const base64Image = `data:image/png;base64,${Buffer.from(
      aiImageResponse.data,
      "binary"
    ).toString("base64")}`;

    // Upload to Imagekit media
    //     When you initialize imagekit, you’re basically saying:
    // "Hey ImageKit, here are my credentials. From now on, this code belongs to my account. Please store and manage images there."
    // After this setup, any upload, delete, or getFile operation is done inside your ImageKit account’s storage.
    // in simple thise is uploading image into imagekitcloud with our all account info like privete public key there is store for out account eg 3gb in this case
    // we only store url in our mongo atlas not actual image actual store on imagekit cloud they provide to as
    const uploadResponce = await imagekit.upload({
      file: base64Image,
      fileName: `${Date.now()}.png`,
      folder: "quickgpt",
    });

    const reply = {
      role: "assistant",
      content: uploadResponce.url,
      timestamp: Date.now(),
      isImage: true,
      isPublished,
    };

    res.json({ success: true, reply });

    chat.messages.push(reply);
    await chat.save();

    await User.updateOne({ _id: userId }, { $inc: { credits: -2 } }); // and credits scrore decrease by -2
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
