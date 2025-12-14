"use client";
import React, { useState } from "react";
import UploadImage from "./components/UploadImage";
import Imagepreview from "./components/Imagepreview";
import { EnhancedImageAPI } from "./EnhancedImageapi";
import Navbar from "./components/Navbar";

const page = () => {
  const [uploadImage, setuploadedImage] = useState(null);
  const [enhancedImage, setenhancedImage] = useState(null);

  const UploadImageHandler = async (file) => {
    setuploadedImage(URL.createObjectURL(file));

    try {
      const enhancedURL = await EnhancedImageAPI(file);
      setenhancedImage(enhancedURL);
    } catch (error) {
      alert("Try again later");
    }
  };

  return (
    <>
      <Navbar />
      <div className=" bg-slate-950 max-w-7xl mx-auto px-6 pt-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-100 leading-tight">
              Welcome to <span className="text-purple-400">Enhancify</span>
            </h1>

            <p className="mt-6 text-gray-300 text-lg leading-relaxed">
              Enhancify is an AI-powered image enhancement platform that helps
              you improve image quality, resolution, and clarity in just one
              click. Upload your image and let AI do the magic.
            </p>

            {/* Image Details */}
            <div className="mt-6 text-gray-400 text-sm space-y-2">
              <p>
                <span className="font-medium text-gray-200">Format:</span> jpg,
                jpeg, bmp, png, webp, tiff, tif, bitmap, raw, rgb, jfif, lzw
              </p>
              <p>
                <span className="font-medium text-gray-200">Resolution:</span>{" "}
                Up to 4096 × 4096
              </p>
              <p>
                <span className="font-medium text-gray-200">File size:</span> Up
                to 20MB
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="relative w-full max-w-md aspect-square rounded-xl overflow-hidden border border-gray-800">
              <img
                src="https://i.pinimg.com/736x/21/53/56/215356633ccb0ffc5316989dd88d30d8.jpg" // place image in public folder
                alt="Image enhancement preview"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        id="main"
        className=" bg-slate-950 max-h-screen flex gap-6 items-center justify-between px-20"
      >
        <UploadImage UploadImageHandler={UploadImageHandler} />
        <div className=" w-full ">
          <Imagepreview
          uploadImage={uploadImage}
          enhancedImage={enhancedImage?.image}
        />
        </div>
      </div>
    </>
  );
};

export default page;
