import React, { Fragment, useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./index.scss";
import KEY from "../../utils/key";
import { setAuthInfo } from "../../modules/auth/auth.action";
import { showMenu, setSelectedMenu } from "../../modules/menu/menu.action";
import logo from "../../assets/image/BrandLogo.svg";
import { TextBox } from "../../components/textBox";
import {
  useFocusable,
  FocusContext,
  setFocus,
} from "@noriginmedia/norigin-spatial-navigation";
import { FocusableButton } from "../../components/button";
import { getApi } from "../../utils/api";
import { uuid } from "../../utils/util";
import CONSTANTS from "../../utils/constant";
import Popup from "../../components/Popup";
const Login = (props) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const menu = useSelector((state) => state.menu);
  const { ref, focusKey, focusSelf } = useFocusable({
    trackChildren: true,
  });
  useEffect(() => {
    focusSelf();
    if (menu.showMenu) {
      dispatch(showMenu({ showMenu: false }));
    }
  }, [menu.showMenu]);

  const onkeydownOnthisPage = (e) => {
    switch (e.keyCode) {
      case KEY.ENTER:
        // setFocus("submitBtn");
        break;
      case KEY.BACK:
        if (token) {
          dispatch(showMenu({ showMenu: true }));
          navigate(-1);
        }
        break;
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", onkeydownOnthisPage);
    return () => {
      document.removeEventListener("keydown", onkeydownOnthisPage);
    };
  }, []);

  return (
    <div className="login-container" ref={ref}>
      <div className="TagLineDiv">
        <div className="title">Start watching Body FX Home Fỳ ness</div>
        <div className="sub-title">
          Try Body FX Home Fitness free for 7 do per month. Create an account or
          log, or subscribe from $18.99 to get started
        </div>
      </div>
      <FocusContext.Provider value={focusKey}>
        <div
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          className="input-wrapper"
        >
          <FocusableButton
            className="AuthBtn"
            focusKey={"Login"}
            onClick={() => {}}
          >
            Login
          </FocusableButton>
          <FocusableButton
            className="AuthBtn"
            focusKey={"Register"}
            onClick={() => {}}
          >
            Register
          </FocusableButton>
        </div>
      </FocusContext.Provider>
    </div>
  );
};

export default Login;
