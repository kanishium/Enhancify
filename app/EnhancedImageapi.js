import axios from "axios";
import { resolve } from "styled-jsx/css";

const API_KEY = "wx5xgpmjc0mn5rdkg";
const BASE_URL = "https://techhk.aoscdn.com";

export const EnhancedImageAPI = async (file) => {
  //code to call api
  try {
    const taskID=await uploadImage(file);
    // console.log("image uplaoded Taskid",taskID);
                   
    // --------------> pooling required here .(it is the process of calling an api continuosly till we get the data)
    
    
    const enhancedImage=await PoolForFetching(taskID);
    // console.log("image fetched",enhancedImage);

    return enhancedImage;
  } catch (error) {
    console.log("error enhancing image", error.message);
  }
};

const uploadImage = async (file) => {
  //code to upload image on api
  //"/api/tasks/visual/scale"
    const formData=new FormData();
    formData.append("image_file",file);

    const {data}= await axios.post(`${BASE_URL}/api/tasks/visual/scale`,formData,{
        headers :{
            "Content-Type":"multipart/form-data",
            "X-API-KEY":API_KEY,
        }
    });
    // console.log(data);
    if(!data?.data?.task_id){
        throw new Error("failed to upload image");
    }
    return data.data.task_id;
};

const fetchimage = async (taskid) => {
  //code to fetch enhced image
  //api/tasks/visual/scale/{task_id}
  const {data}= await axios.get(`${BASE_URL}/api/tasks/visual/scale/${taskid}`,{
        headers :{
            "X-API-KEY":API_KEY,
        }
    });
    if(!data?.data){
        throw new Error("image not enhanced");

    }
    return data.data;

    // return data.data.image;

};

const PoolForFetching=async(taskid,retries=0)=>{

    const result = await fetchimage(taskid);

    //POOLING

    if(result.state===4){
        console.log("Processing.....",retries);

        if(retries<=2000){
            throw new Error("Max retries");
        }
        //wait 2 seconds
        await new Promise((resolve)=>setTimeout(resolve,2000))
    
        return PoolForFetching(taskid,retries+1)
    }

    // console.log("Enhanced image URL",result);
    return result;


}