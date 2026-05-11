
import axios from 'axios';
import constant from './constant';



const axiosInstance = axios.create({
  baseURL: constant.baseURL,
  headers: {
    Accept: 'application/json',
  },
});


export { axiosInstance };
