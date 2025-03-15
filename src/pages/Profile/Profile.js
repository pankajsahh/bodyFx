import React, { useState, useEffect, useRef, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAuthInfo } from "../../modules/auth/auth.action";
import "./index.scss";
import CONSTANTS from "../../utils/constant";
import Popup from "../../components/Popup";
import { FocusableButton } from "../../components/button";
import { getlocaliseText } from "../../utils/localisation";
import { DropDown } from "../../components/dropDown";
import { TextBox } from "../../components/textBox/index";
import {
  getLanguage,
  getParentalLock,
  getParentalLockNumber,
  setLanguage,
  setParentalLock,
  setParentalLockNumber,
} from "../../utils/util";
import {
  FocusContext,
  setFocus,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { appConfig } from "../../utils/appConfig";

 export const InputBoxOTP = ({
  otpInputtedValue,
  setotpInputtedValue,
  OTPBoxDigits,
}) => {
  const { ref, focusKey, focused, focusSelf } = useFocusable({
    onEnterPress: () => {
      focusSelf();
      inputRef.current.focus();
    },
    onFocus: () => {
      inputRef.current.focus();
    },
  });
  let inputRef = useRef(null);

  const handleChange = (e) => {
    const value = e.target.value.slice(0, OTPBoxDigits);
    setotpInputtedValue(value);
  };

  const isFocused = (index) => {
    if (focused) {
      if (otpInputtedValue.length === 0 && index === 0) return true;
      if (otpInputtedValue.length === 1 && index === 1) return true;
      if (otpInputtedValue.length === 2 && index === 2) return true;
      if (otpInputtedValue.length >= 3 && index === 3) return true;
    }

    return false;
  };
  return (
    <FocusContext.Provider value={focusKey}>
      <div
        ref={ref}
        onClick={() => {
          focusSelf();
          inputRef.current.focus();
        }}
        className="inputContainer"
      >
        <div className="otpBoxParent">
          {Array.from({ length: OTPBoxDigits }).map((_, index) => (
            <div
              key={index}
              id={`otpBox${index}`}
              className={`otpBox ${isFocused(index) ? "focused" : ""}`}
              onClick={() => {
                focusSelf();
                inputRef.current.focus();
              }}
            >
              {otpInputtedValue[index]}
            </div>
          ))}
        </div>
        <input
          ref={inputRef}
          style={{ opacity: 0 }}
          className="BoxInput"
          placeholder={""}
          value={otpInputtedValue}
          onChange={handleChange}
          type="number"
        />
      </div>
    </FocusContext.Provider>
  );
};


const Profile = (props) => {
  const dispatch = useDispatch();
  const [showPopup, setShowPopup] = useState(false);
 const { menuWidth } = useSelector((state) => state.menu);
  const clickHandler = (e) => {
    try {
      e.preventDefault();
      e.stopPropagation();
    } catch (e) {}
    setShowPopup(true);
  };

  const logoutPopupCallback = (type) => {
    console.log(type,"type");
    switch (type) {
      case "done":
        localStorage.removeItem(appConfig.siteName+"loginData");
        dispatch(setAuthInfo(null));
        break;
      case "cancel":
      case "back":
        setShowPopup(false);
        break;
    }
  };

  return (
    <>
      <div  style={{ width: `${1280 - Number(menuWidth)}px` }} className="profile-container">
        <div className="page-content">
          <div className="SubMenuContainer">
            <FocusableButton
              className="login-btn"
              focusKey={"LogoutBtn"}
              onClick={clickHandler}
              isFocused={true}
            >
              {getlocaliseText("settingsPageLOGOUT", "Logout")}
            </FocusableButton>
          </div>
          <div className="SelectedMenuViewer">
            {/* {selectedMenu == "parentalLock" && <ParentalLock />}
            {selectedMenu == "language" && <LanguageSetter />} */}
          </div>
        </div>
      </div>
      {showPopup ? (
        <Popup
          message={CONSTANTS.MESSAGE.LOGOUT_MESSAGE}
          cancelBtn={CONSTANTS.MESSAGE.NO}
          okBtn={CONSTANTS.MESSAGE.OK}
          keyDownHandler={logoutPopupCallback}
        />
      ) : null}
    </>
  );
};

export default Profile;
