
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { ObjectId } from "mongodb";
import connectDB from "@/lib/db";
import Note from "@/models/Note";

export async function PUT(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid note ID." },
        { status: 400 }
      );
    }

    const body = await request.json();

    const { title, subject, semester, section, description } = body;

    if (!title || !subject || !semester || !section) {
      return NextResponse.json(
        {
          success: false,
          message: "Title, subject, semester and section are required.",
        },
        { status: 400 }
      );
    }

    const note = await Note.findByIdAndUpdate(
      id,
      {
        title: title.trim(),
        subject: subject.trim(),
        semester,
        section,
        description: description || "",
      },
      { new: true, runValidators: true }
    );

    if (!note) {
      return NextResponse.json(
        { success: false, message: "Note not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Note updated successfully.",
        note,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update note error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update note." },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid note ID." },
        { status: 400 }
      );
    }

    const note = await Note.findById(id);

    if (!note) {
      return NextResponse.json(
        { success: false, message: "Note not found." },
        { status: 404 }
      );
    }

    if (note.fileId) {
      const bucket = new mongoose.mongo.GridFSBucket(
        mongoose.connection.db,
        { bucketName: "noteFiles" }
      );

      try {
        await bucket.delete(new ObjectId(note.fileId));
      } catch (fileError) {
        console.error("File deletion error:", fileError);
      }
    }

    await Note.findByIdAndDelete(id);

    return NextResponse.json(
      { success: true, message: "Note deleted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete note error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete note." },
      { status: 500 }
    );
  }
}
