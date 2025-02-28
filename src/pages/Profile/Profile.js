import React, { useState, useEffect, useRef, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";

import KEY from "../../utils/key";
import { setAuthInfo, setLoginStatus } from "../../modules/auth/auth.action";
import {
  showMenu,
  setLastActiveItem,
  setLeftMenuMode,
} from "../../modules/menu/menu.action";
// import { getSubscriptionHistory } from "../../redux/action/subscriptionAction";
import "./index.scss";
import CONSTANTS from "../../utils/constant";
import Popup from "../../components/Popup";
import { FocusableButton } from "../../components/button";

const Profile = (props) => {
  const dispatch = useDispatch();
  const { email, name, mobile } = useSelector((state) => state.auth);
  const { menuRef } = useSelector((state) => state.menu);
  const menu = useSelector((state) => state.menu);
  const btnRef = useRef();
  const [showPopup, setShowPopup] = useState(false);
  useEffect(() => {

    // dispatch(
    //   getSubscriptionHistory({
    //     userId: id,
    //     jwtToken,
    //   })
    // );
    btnRef?.current?.focus();
  }, []);

  const clickHandler = (e) => {
    try {
      e.preventDefault();
      e.stopPropagation();
    } catch (e) {}
    setShowPopup(true);
  };

  const keyDownHandler = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const key = e.keyCode;
    const { id } = e.target.dataset;
    switch (key) {
      case KEY.LEFT:
        if (menuRef?.current) {
          menuRef.current.focus();
          dispatch(setLastActiveItem({ item: id }));
          // dispatch(setLeftMenuMode({ mode: "fullmenu" }));
          // dispatch(setItemRef(btnRef));
        }
        break;
      case KEY.ENTER:
        clickHandler(e);
        break;
      case KEY.BACK:
        if (menuRef?.current) {
          // dispatch(setLeftMenuMode({ mode: "fullmenu" }));
          // dispatch(setItemRef(btnRef));
          menuRef.current.focus();
          return;
        }
        break;
    }
  };

  const focusHandler = (e) => {
    e.stopPropagation();
    const { id } = e.target.dataset;
    dispatch(setLastActiveItem({ item: id }));
  };

  const logoutPopupCallback = (type) => {
    switch (type) {
      case "done":
        localStorage.removeItem("show_tv_login_data");
        localStorage.removeItem("isLogin");
        dispatch(setAuthInfo(null));
        break;
      case "cancel":
      case "back":
        setShowPopup(false);
        if (btnRef?.current) {
          btnRef.current.focus();
        }
        break;
    }
  };

  return (
    <>
      <div className="profile-container">
        <div className="page-content">
          <div className="content-wrapper">
            <h3 className="title">Account Details</h3>
            {name ? (
              <div className="info-wrapper">
                <p className="key">Name</p>
                <p className="value">{name}</p>
              </div>
            ) : null}

            {email ? (
              <div className="info-wrapper">
                <p className="key">Email ID</p>
                <p className="value">{email}</p>
              </div>
            ) : null}

            {mobile ? (
              <div className="info-wrapper">
                <p className="key">Phone No.</p>
                <p className="value">{mobile}</p>
              </div>
            ) : null}
            <div className="info-wrapper">
              <p className="key">App Version:</p>
              <p className="value">1.0.0</p>
            </div>
            <FocusableButton
              className="login-btn"
              focusKey={"LogoutBtn"}
              onClick={clickHandler}
            >Logout</FocusableButton>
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
