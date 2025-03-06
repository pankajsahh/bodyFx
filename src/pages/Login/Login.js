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
  return (
    <div className="logInForm">
      <TextBox
        focusKey={"Email"}
        className="Email"
        placeholder={"Email"}
        isFocused={true}
        value={Email}
        onChange={setEmail}
        type="text"
      />
       <TextBox
        focusKey={"Password"}
        className="Password"
        placeholder={"Password"}
        isFocused={true}
        value={Password}
        onChange={setPassword}
        type="text"
      />
    </div>
  );
};

const RegisterForm = (props) => {
  return <div className="logInForm"></div>;
};

export default Login;
