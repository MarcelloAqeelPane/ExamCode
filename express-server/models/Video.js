import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    video_id: { type: String, default: "" },
}, { timestamps: true });

export default mongoose.model("Video", videoSchema);