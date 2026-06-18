import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    images: [String],
  },
  { timestamps: true }
);

export default mongoose.models.Image ||
  mongoose.model("Image", imageSchema);