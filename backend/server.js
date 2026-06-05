import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import Activity from "./models/Activity.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

app.get("/api/activities", async (req, res) => {
  try {
    const activities = await Activity.find();
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/api/activities", async (req, res) => {
  try {
    const activity = new Activity(req.body);
    await activity.save();

    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Activity дэлгэрэнгүй (нэг activity татах)
app.get("/api/activities/:id", async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) return res.status(404).json({ message: "Not found" });
    res.json(activity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Activity-д нэгдэх / гарах
app.post("/api/activities/:id/join", async (req, res) => {
  try {
    const { member, action } = req.body; // action: "join" | "leave"
    const activity = await Activity.findById(req.params.id);
    if (!activity) return res.status(404).json({ message: "Not found" });

    if (action === "join") {
      activity.members.push(member);
      activity.participants += 1;
    } else {
      activity.members = activity.members.filter((m) => m.name !== member.name);
      activity.participants = Math.max(0, activity.participants - 1);
    }

    await activity.save();
    res.json(activity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Comment нэмэх
app.post("/api/activities/:id/comments", async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) return res.status(404).json({ message: "Not found" });

    activity.comments.push(req.body);
    await activity.save();
    res.status(201).json(activity.comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});
