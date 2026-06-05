import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  user: {
    name: String,
    avatar: String,
  },
  text: String,
  time: { type: Date, default: Date.now },
  replies: [
    {
      user: { name: String, avatar: String },
      text: String,
      time: { type: Date, default: Date.now },
    },
  ],
});

const memberSchema = new mongoose.Schema({
  name: String,
  avatar: String,
  country: String,
});

const activitySchema = new mongoose.Schema({
  title: String,
  category: String,
  location: String,
  date: String,
  time: String,
  participants: { type: Number, default: 0 },
  maxParticipants: Number,
  image: String,
  organizer: {
    name: String,
    avatar: String,
  },
  comments: [commentSchema],
  members: [memberSchema],
});

export default mongoose.model("Activity", activitySchema);
