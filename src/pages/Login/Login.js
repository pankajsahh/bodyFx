import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./index.scss";
import KEY from "../../utils/key";
import { showMenu, setSelectedMenu } from "../../modules/menu/menu.action";
import {
  useFocusable,
  FocusContext,
} from "@noriginmedia/norigin-spatial-navigation";
import { FocusableButton } from "../../components/button";
import splashIcon from "../../assets/bodyFx/splash/splash_hd.png";
import { TextBox } from "../../components/textBox";
import { appConfig, getBaseURL } from "../../utils/appConfig";
import axios from "axios";
import Popup from "../../components/Popup";
import { setAuthInfo } from "../../modules/auth/auth.action";

const Login = (props) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const menu = useSelector((state) => state.menu);
  const [selectedForm, setSelectedForm] = useState("");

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
        setSelectedForm("");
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
    <div
      className="login-container"
      style={{
        backgroundImage: `url(${splashIcon})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
      ref={ref}
    >
      <div className="TagLineDiv">
        <div className="title">Start watching Body FX Home Fitness</div>
        <div className="sub-title">
          Try Body FX Home Fitness free for 7 days per month. Create an account or
          log, or subscribe from $18.99 to get started  
        </div>
      </div>
      <FocusContext.Provider value={focusKey}>
        <div
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          className="input-wrapper"
        >
          {selectedForm === "Register" && <RegisterForm />}
          {selectedForm === "Login" && <LoginForm />}

          {selectedForm == "" && (
            <>
              <FocusableButton
                className="AuthBtn"
                focusKey={"Login"}
                onClick={() => setSelectedForm("Login")}
              >
                Login
              </FocusableButton>
              <FocusableButton
                className="AuthBtn"
                focusKey={"Register"}
                onClick={() => setSelectedForm("Register")}
              >
                Register
              </FocusableButton>
            </>
          )}
        </div>
      </FocusContext.Provider>
    </div>
  );
};

const LoginForm = (props) => {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handelLogin = async () => {
    if (Email === "" || Password === "") {
      setErrorMessage("Email and Password are required");
      return;
    } else if (Password.length < 6) {
      setErrorMessage("Password must be at least 6 characters");
      return;
    } else if (!Email.includes("@")) {
      setErrorMessage("Invalid email address");
      return;
    }
    const baseURL = getBaseURL();
    const loginURL = `${baseURL}login`;

    try {
      const response = await axios.post(loginURL, {
        email: Email,
        password: Password,
      });

      if (response.status === 200) {
        const data = { ...response.data.data };
        // Handle successful registration
        console.log("lgoin successful", data.data);
        localStorage.setItem(appConfig.siteName+"loginData", JSON.stringify(data));
        dispatch(setAuthInfo(data));
        navigate("/home");
      } else {
        // Handle login error
        console.error("Login failed");
      }
    } catch (error) {
      // Handle network or other errors
      console.error("An error occurred during login", error);
    }
  };
  const handleForgotPassword = async () => {
    if (Email === "") {
      setErrorMessage("Email required");
      return;
    } else if (!Email.includes("@")) {
      setErrorMessage("Invalid email address");
      return;
    }
    const baseURL = getBaseURL();
    const resetPasswordURL = `${baseURL}reset-password`;

    try {
      const response = await axios.post(resetPasswordURL, {
        email: Email,
      });

      if (response.status === 200) {
        const data = response.data;
        // Handle successful password reset request
        console.log("Password reset request successful", data.message);
        setErrorMessage(data.message);
      } else {
        // Handle password reset request error
        console.error("Password reset request failed");
        setErrorMessage("password reset request failed");
      }
    } catch (error) {
      // Handle network or other errors
      console.error("An error occurred during password reset request", error);
      setErrorMessage("password reset request failed, user not found");
    }
  };
  const errorPopUp = (type) => {
    console.log(type, "type");
    switch (type) {
      case "done":
        setErrorMessage("");
        break;
      default:
        setErrorMessage("");
        break;
    }
  };
  return (
    <>
      <TextBox
        focusKey={"Email"}
        className="Email"
        placeholder={"Email"}
        isFocused={true}
        isKeyboardOnLoading={true}
        value={Email}
        onChange={setEmail}
        type="email"
      />
      <TextBox
        focusKey={"Password"}
        className="Password"
        placeholder={"Password"}
        isFocused={false}
        value={Password}
        onChange={setPassword}
        type="text"
      />
      <div className="btnList">
        <FocusableButton
          className="AuthBtn"
          focusKey={"Login"}
          onClick={handelLogin}
        >
          Login
        </FocusableButton>
        <FocusableButton
          className="AuthBtn"
          focusKey={"fogotPassword"}
          onClick={handleForgotPassword}
        >
          Forgot Password
        </FocusableButton>
      </div>
      {errorMessage ? (
        <Popup
          message={errorMessage}
          okBtn={"ok"}
          keyDownHandler={errorPopUp}
        />
      ) : null}
    </>
  );
};

const RegisterForm = (props) => {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleRegister = async () => {
    if (Email === "" || Password === "") {
      setErrorMessage("Email and Password are required");
      return;
    } else if (Password.length < 6) {
      setErrorMessage("Password must be at least 6 characters");
      return;
    } else if (!Email.includes("@")) {
      setErrorMessage("Invalid email address");
      return;
    }
    const baseURL = getBaseURL();
    const registerURL = `${baseURL}register`;

    try {
      const response = await axios.post(registerURL, {
        email: Email,
        password: Password,
      });

      if (response.status === 200) {
        const data = { ...response.data.data };
        // Handle successful registration
        console.log("Registration successful", data.data);
        localStorage.setItem(appConfig.siteName+"loginData", JSON.stringify(data));
        dispatch(setAuthInfo(data));
        navigate("/home");
      } else {
        // Handle registration error
        console.error("Registration failed");
      }
    } catch (error) {
      // Handle network or other errors
      console.error("An error occurred during registration", error);
    }
  };
  const errorPopUp = (type) => {
    switch (type) {
      case "ok":
        setErrorMessage("");
        break;
      default:
        break;
    }
  };
  return (
    <>
      <TextBox
        focusKey={"Email"}
        className="Email"
        placeholder={"Email"}
        isFocused={true}
        isKeyboardOnLoading={true}
        value={Email}
        onChange={setEmail}
        type="email"
      />
      <TextBox
        focusKey={"Password"}
        className="Password"
        placeholder={"Password"}
        isFocused={false}
        value={Password}
        onChange={setPassword}
        type="text"
      />
      <div className="btnList">
        <FocusableButton
          className="AuthBtn"
          focusKey={"Register"}
          onClick={handleRegister}
        >
          Register
        </FocusableButton>
      </div>
      {errorMessage ? (
        <Popup
          message={errorMessage}
          okBtn={"okay"}
          keyDownHandler={errorPopUp}
        />
      ) : null}
    </>
  );
};

export default Login;
