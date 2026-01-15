import { API_PATHS } from "./api";
import axiosInstance from "./axiosInstance";

const uploadImage = async(imageFile) => {

    const formdata = new FormData();
    formdata.append('image', imageFile);

    try {
        const res = await axiosInstance.post(API_PATHS.AUTH.UPLOAD, formdata, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })

        const imageResult = await res.data.data;
        return imageResult;

    } catch (error) {
        console.log("Error in uploading image", error.message);
    }
}

export default uploadImage;