import React from 'react'

const UploadImage = (props) => {

  const showImageHandler=(e)=>{
    const file=e.target.files[0];
    if(file){
      props.UploadImageHandler(file);
    }
  } 

  return (
    <div className='bg-slate-800 shadow-slate-300 shadow-lg/30 p-10 rounded-2xl '>
        <label htmlFor="imageuploaded" className=' mb-7 mt-7 overflow-hidden bg-gray-200 flex border-2 border-dashed  justify-center  rounded-2xl hover:border-blue-900 '>
            <input type="file" className='hidden' name="img" id="imageuploaded" onChange={showImageHandler} />
            <p className='bg-blue-100 text-nowrap px-7 hover:text-gray-500  py-5 flex items-center justify-center'>Click or Drag to add File</p>
        </label>
    </div>
  )
}

export default UploadImage