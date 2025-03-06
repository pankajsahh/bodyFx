import { appConfig } from "../../utils/appConfig";

let authInfo = localStorage.getItem(appConfig.siteName+"loginData");
// let isLogin = localStorage.getItem("isLogin") || false;
// console.log("authInfo=== ", authInfo);
// isLogin = isLogin === "true" || isLogin === true;
authInfo = authInfo ? JSON.parse(authInfo) : {};
const initialState = {
  ...authInfo
};
const derivedState = {
  token:  "",
  status: false,
  email:  "",
  image:  "",
  phone:  "",
  name:  "",
  id:  "",
  user_name:  "",
  expired_at:  "",
};

// eslint-disable-next-line import/no-anonymous-default-export
export default (state = initialState, action) => {
  const type = action && action.type;
  switch (type) {
    case "SET_TOKEN":
      return { ...state, ...action.data };
    case "SET_AUTH_INFO":
      if (action.data!==null) {
        return { ...state, ...action.data };
      } else {
        return { ...derivedState };
      }
    case "SET_LOGIN_STATUS":
      return { ...state, ...action.data };
    default:
      return state;
  }
};
