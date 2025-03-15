import React, { useState, useEffect, useRef, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAuthInfo } from "../../modules/auth/auth.action";
import "./index.scss";
import CONSTANTS from "../../utils/constant";
import Popup from "../../components/Popup";
import { FocusableButton } from "../../components/button";
import { appConfig } from "../../utils/appConfig";
import KEY from "../../utils/key";
import { getDeviceId } from "../../utils/util";
import { useLocation, useNavigate } from "react-router-dom";

const Profile = (props) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  let PageTitle = "Settings";
  if (location?.state?.PageTitle) {
    PageTitle = location.state.PageTitle;
  }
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
    console.log(type, "type");
    switch (type) {
      case "done":
        localStorage.removeItem(appConfig.siteName + "loginData");
        dispatch(setAuthInfo(null));
        break;
      case "cancel":
      case "back":
        setShowPopup(false);
        break;
    }
  };
  const onHelpClick = () => {
    navigate(`/auth`, {
      state: {
        PageTitle: "Help",
      },
    });
  };
  const onBackBtn = (event) => {
    if (event.keyCode === KEY.BACK) {
      if (
        PageTitle === "Help" ||
        PageTitle === "Legal" ||
        PageTitle == "ContactSupport" ||
        PageTitle == "Diagnostics"
      ) {
        try {
          event.preventDefault();
        } catch (E) {}
        navigate(`/auth`, {
          state: {
            PageTitle: "Settings",
          },
        });
      }
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", onBackBtn);
    return () => {
      document.removeEventListener("keydown", onBackBtn);
    };
  }, []);

  let appDataLeft = {
    "App Version": appConfig?.appVersion,
    "Device Id": getDeviceId(),
  };
  let appDataRight = {
    Model: appConfig.device == "lgTv" ? "LG" : "Samsung TV",
  };

  return (
    <>
      <div
        style={{ width: `${1280 - Number(menuWidth)}px` }}
        className="profile-container"
      >
        <div className="page-content">
          <div className="SubMenuContainer">
            <div className="PageTitle">
              {(PageTitle == "Help" ||
                PageTitle == "Settings" ||
                PageTitle == "Diagnostics") &&
                PageTitle}
            </div>

            {PageTitle === "Settings" && (
              <>
                <FocusableButton
                  className="login-btn"
                  focusKey={"HelpBtn"}
                  onClick={onHelpClick}
                  isFocused={true}
                >
                  <p>Help</p>
                  <p>{">"}</p>
                </FocusableButton>
                <FocusableButton
                  className="login-btn"
                  focusKey={"LegalBtn"}
                  onClick={() =>
                    navigate(`/auth`, {
                      state: {
                        PageTitle: "Legal",
                      },
                    })
                  }
                  isFocused={false}
                >
                  <p> Legal</p>
                  <p>{">"}</p>
                </FocusableButton>
                <FocusableButton
                  className="login-btn"
                  focusKey={"LogoutBtn"}
                  onClick={clickHandler}
                  isFocused={false}
                >
                  <p>Logout</p>
                  <p>{">"}</p>
                </FocusableButton>
              </>
            )}
            {PageTitle === "Help" && <ProfileHelpPage />}
            {PageTitle === "Legal" && (
              <div className="centerInfo">
                <p>Review our Term of services and privacy policy at : </p>
                <p>https://app.bodyFx.tv/terms</p>
                <p> https://app.bodyFx.tv/privacy</p>
                <FocusableButton
                  className="legalOk"
                  onClick={() =>
                    navigate(`/auth`, {
                      state: {
                        PageTitle: "Settings",
                      },
                    })
                  }
                  isFocused={true}
                >
                  ok
                </FocusableButton>
              </div>
            )}
            {PageTitle === "ContactSupport" && (
              <>
                <div className="centerInfo">
                  <p>
                    To view FAQ or contact support,please visit our help center
                    :{" "}
                  </p>
                  <p>https://app.bodyFx.tv/help</p>

                  <FocusableButton
                    className="legalOk"
                    onClick={() =>
                      navigate(`/auth`, {
                        state: {
                          PageTitle: "Settings",
                        },
                      })
                    }
                    isFocused={true}
                  >
                    ok
                  </FocusableButton>
                </div>
              </>
            )}
            {PageTitle === "Diagnostics" && (
              <>
                <div className="description">
                  Please take Screen shot of this screen and include with any
                  support request
                </div>
                <div className="partInfo">
                  <div className="partone">
                    {Object.entries(appDataLeft).map(([key, value]) => (
                      <div className="item" key={key}>
                        <div className="key">{key}</div>
                        <div className="value">{value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="line"></div>
                  <div className="parttwo">
                    {Object.entries(appDataRight).map(([key, value]) => (
                      <div className="item" key={key}>
                        <div className="key">{key}</div>
                        <div className="value">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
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

const ProfileHelpPage = () => {
  const navigate = useNavigate();
  return (
    <>
      <FocusableButton
        className="login-btn"
        focusKey={"ContactSupportBtn"}
        onClick={() =>
          navigate(`/auth`, {
            state: {
              PageTitle: "ContactSupport",
            },
          })
        }
        isFocused={true}
      >
        <p>Contact Support</p>
        <p>{">"}</p>
      </FocusableButton>
      <FocusableButton
        className="login-btn"
        onClick={() =>
          navigate(`/auth`, {
            state: {
              PageTitle: "Diagnostics",
            },
          })
        }
        isFocused={false}
      >
        <p> Diagnostics</p>
        <p>{">"}</p>
      </FocusableButton>
    </>
  );
};
export default Profile;
