import Axios from "axios";
import configUrl from "./ConfigUrl.jsx";

const Api = Axios.create({
  baseURL: `${configUrl.protocol}://${configUrl.ip}`,
  timeout: 25000,
});

export default Api;
