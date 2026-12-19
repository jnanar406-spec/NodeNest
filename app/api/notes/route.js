
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Note from "@/models/Note";

export async function GET() {
  try {
    await connectDB();

    const notes = await Note.find().sort({ createdAt: -1 });

    return NextResponse.json(
      { success: true, notes },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch notes error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch notes." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      title,
      subject,
      semester,
      section,
      description,
      fileName,
      fileUrl,
      uploadedBy,
    } = body;

    if (!title || !subject || !semester || !section) {
      return NextResponse.json(
        {
          success: false,
          message: "Title, subject, semester and section are required.",
        },
        { status: 400 }
      );
    }

    const note = await Note.create({
      title,
      subject,
      semester,
      section,
      description,
      fileName,
      fileUrl,
      uploadedBy,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Note saved successfully.",
        note,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create note error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to save note." },
      { status: 500 }
    );
  }
}
