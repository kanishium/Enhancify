import React from "react";

const Imagepreview = (props) => {
  // console.log(props.uploadImage);
  return (
    <div className="flex gap-15 mb-10 items-center justify-center " id="preview">
      <div className=" w-full flex flex-col items-center justify-center  ">
        <div className="bg-gray-500 shadow-sm shadow-black flex items-center justify-center h-90 mt-2 w-full rounded-xl">
          {props.uploadImage ? (
            <img className="w-full h-auto" src={props.uploadImage} alt="" />
          ) : (
            <p className="text-xl font-light">uploaded image</p>
          )}
        </div>
      </div>
      <div className=" w-full flex flex-col items-center justify-center  ">
        <div className="bg-gray-500 shadow-sm shadow-black flex items-center justify-center h-90 mt-2 w-full rounded-xl">
          {props.enhancedImage ?
            (<img className="w-full h-auto" src={props.enhancedImage} alt="" />
          ) : <p className="text-xl font-light">Enhanced image</p>
        }
        </div>
      </div>
    </div>
  );
};

export default Imagepreview;
