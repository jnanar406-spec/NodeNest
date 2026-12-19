
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { ObjectId } from "mongodb";
import connectDB from "@/lib/db";

export const runtime = "nodejs";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid file ID." },
        { status: 400 }
      );
    }

    const db = mongoose.connection.db;

    const bucket = new mongoose.mongo.GridFSBucket(db, {
      bucketName: "noteFiles",
    });

    const fileId = new ObjectId(id);
    const files = await bucket.find({ _id: fileId }).toArray();

    if (!files.length) {
      return NextResponse.json(
        { success: false, message: "File not found." },
        { status: 404 }
      );
    }

    const fileInfo = files[0];
    const downloadStream = bucket.openDownloadStream(fileId);
    const chunks = [];

    await new Promise((resolve, reject) => {
      downloadStream.on("data", (chunk) => chunks.push(chunk));
      downloadStream.on("end", resolve);
      downloadStream.on("error", reject);
    });

    const fileBuffer = Buffer.concat(chunks);

    const extension = fileInfo.filename
      .split(".")
      .pop()
      .toLowerCase();

    const mimeTypes = {
      pdf: "application/pdf",
      ppt: "application/vnd.ms-powerpoint",
      pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      doc: "application/msword",
      docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    };

    const contentType =
      mimeTypes[extension] ||
      fileInfo.contentType ||
      "application/octet-stream";

    return new Response(fileBuffer, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `inline; filename="${encodeURIComponent(fileInfo.filename)}"`,
        "Content-Length": String(fileBuffer.length),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("File retrieval error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to retrieve file." },
      { status: 500 }
    );
  }
}
