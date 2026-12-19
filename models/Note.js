
import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    semester: {
      type: String,
      required: true,
    },
    section: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    fileName: {
      type: String,
      default: "",
    },
    fileUrl: {
      type: String,
      default: "",
    },
    fileId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },
    uploadedBy: {
      type: String,
      default: "Student",
    },
  },
  {
    timestamps: true,
  }
);

const Note =
  mongoose.models.Note || mongoose.model("Note", noteSchema);

export default Note;
