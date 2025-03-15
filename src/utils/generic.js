import { appConfig } from "./appConfig";

export const exit = () => {
  if(appConfig.device === 'lgTv'){
    window.close();
  }else if(appConfig.device === 'samsungTv'){
    tizen.application.getCurrentApplication().exit();
  }
 
};

export const getNetworkStatus = () => {
  return window.navigator.onLine;
};

export const getDeviceLanguage = () => {
  if(appConfig.device === 'lgTv'){
  return new Promise((resolve, reject) => {
    webOS.service.request("luna://com.webos.settingsservice", {
      method: "getSystemSettings",
      parameters: {
        keys: ["localeInfo"],
      },
      onSuccess: function (inResponse) {
        resolve(
          inResponse?.settings?.localeInfo?.locales["UI"]?.slice(0, 2) || "en"
        );
      },
      onFailure: function (inError) {
        resolve("en");
      },
    });
  });
}else if(appConfig.device === 'samsungTv'){
  return new Promise((resolve, reject) => {
    if (tizen) {
      tizen.systeminfo.getPropertyValue(
        "LOCALE",
        function (locale) {
          var lang = locale.language;
          resolve(lang.slice(0, 2) || "en");
        },
        function (error) {
          resolve("en");
        }
      );
    } else {
      resolve("en");
    }
  });
}
};

export const getDevicePlatformVersion = () => {
  return new Promise((fulfill, reject) => {
    try {
      window.webOS.deviceInfo((device) => {
        fulfill(device.sdkVersion);
      });
    } catch (err) {
      fulfill("3.5");
    }
  });
};


export const platform = () => {
  if(appConfig.device === 'lgTv'){
    return "webos";
  }if(appConfig.device === 'samsungTv'){
    return "tizen";
  }
};

