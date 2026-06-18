import { NextResponse } from "next/server";
import Image from "@/models/image.model";
import connectDB from "@/lib/db";
import cloudinary from "@/lib/cloudinary";

export const POST = async (req) => {
  try {
    await connectDB();

    const body = await req.json();
    const { images } = body;

    if (!images || images.length === 0) {
      return NextResponse.json(
        { message: "No images found" },
        { status: 400 }
      );
    }

    const uploadPromises = images.map(async (image) => {
      const result = await cloudinary.uploader.upload(image, {
        folder: "images",
      });

      return result.secure_url;
    });

    const uploadedImages = await Promise.all(uploadPromises);

    const newImage = await Image.create({
      images: uploadedImages,
    });

    return NextResponse.json(
      {
        success: true,
        images: newImage.images,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
};