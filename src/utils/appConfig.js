// import CONSTANTS from "./constant"

export function getBaseURL(){ 
    // if(CONSTANTS.ENV = "PROD")
        return "https://bodyfx.myclickdigital.com/api/"
    // else if (CONSTANTS.ENV = "DEV")
        // return "https://bfxdev.bodyfx.com/api/"
    // else if (CONSTANTS.ENV = "STAGE")
        // return "https://admin.bodyfx.com/"
  }

export const appConfig = {
    siteName: "bodyfx",
    env: "PROD",
    baseURL: getBaseURL(),
    device:'lgTv',
    appVersion:'1.0.0'
}