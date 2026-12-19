
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { Readable } from "node:stream";
import connectDB from "@/lib/db";
import Note from "@/models/Note";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [
  "pdf",
  "ppt",
  "pptx",
  "doc",
  "docx",
];

export async function POST(request) {
  let uploadedFileId = null;

  try {
    await connectDB();

    const formData = await request.formData();

    const title = formData.get("title");
    const subject = formData.get("subject");
    const semester = formData.get("semester");
    const section = formData.get("section");
    const description = formData.get("description") || "";
    const uploadedBy = formData.get("uploadedBy") || "Student";
    const file = formData.get("file");

    if (
      !title ||
      !subject ||
      !semester ||
      !section ||
      !file ||
      typeof file.arrayBuffer !== "function"
    ) {
      return NextResponse.json(
        { success: false, message: "Please provide all required fields and a file." },
        { status: 400 }
      );
    }

    const extension = file.name.split(".").pop().toLowerCase();

    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      return NextResponse.json(
        {
          success: false,
          message: "Only PDF, PPT, PPTX, DOC and DOCX files are allowed.",
        },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "File must be smaller than 10 MB and cannot be empty.",
        },
        { status: 400 }
      );
    }

    const db = mongoose.connection.db;
    const bucket = new mongoose.mongo.GridFSBucket(db, {
      bucketName: "noteFiles",
    });

    const buffer = Buffer.from(await file.arrayBuffer());

    const uploadStream = bucket.openUploadStream(file.name, {
      contentType: file.type || "application/octet-stream",
      metadata: {
        originalName: file.name,
      },
    });

    await new Promise((resolve, reject) => {
      uploadStream.on("finish", resolve);
      uploadStream.on("error", reject);
      Readable.from(buffer).pipe(uploadStream);
    });

    uploadedFileId = uploadStream.id;

    const note = await Note.create({
      title,
      subject,
      semester,
      section,
      description,
      fileName: file.name,
      fileId: uploadedFileId,
      fileUrl: `/api/files/${uploadedFileId}`,
      uploadedBy,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Note and file uploaded successfully.",
        note,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("File upload error:", error);

    if (uploadedFileId && mongoose.connection.db) {
      try {
        const bucket = new mongoose.mongo.GridFSBucket(
          mongoose.connection.db,
          { bucketName: "noteFiles" }
        );

        await bucket.delete(uploadedFileId);
      } catch (deleteError) {
        console.error("File cleanup error:", deleteError);
      }
    }

    return NextResponse.json(
      { success: false, message: "Failed to upload the note and file." },
      { status: 500 }
    );
  }
}
