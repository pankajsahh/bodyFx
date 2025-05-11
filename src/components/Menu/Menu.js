import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./index.scss";

import { setPagedata } from "../../modules/page/page.actions";
import {
  setSelectedMenu,
  setLastActiveListItem,
  setMenuMode,
} from "../../modules/menu/menu.action";
import homeIcon from "../../assets/image/navIcons/home.svg";
import liveIcon from "../../assets/image/navIcons/live.svg";
import loveIcon from "../../assets/image/navIcons/love.svg";
import movieIcon from "../../assets/image/navIcons/movie.svg";
import Series from "../../assets/image/navIcons/tve.svg";
import profileIcon from "../../assets/image/navIcons/settings.svg";
import searchIcon from "../../assets/image/navIcons/search.svg";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { useLocation, useNavigate } from "react-router-dom";
import BFXLogo from '../../assets/bodyFx/logo.png';
function MenuItems({ menuClick,showMenu,itemIndex, isFocused, item }) {
  const { ref, focusSelf, focused } = useFocusable({
    onEnterPress: () => {
      menuClick(item.type_id);
    },
  });
  console.log(showMenu)
  const findIcons = (menuName) => {
    switch (menuName) {
      case "home":
        return homeIcon;
      case "live":
        return liveIcon;
      case "movies":
        return movieIcon;
      case "series":
        return Series;
      case "favorites":
        return loveIcon;
      case "search":
        return searchIcon;
      case "auth":
        return profileIcon;
      case "settings":
        return settingIcon;
      default:
        return null;
    }
  };
  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);
  return (
    <>
      <li
        role="none"
        key={item.type_id}
        style={itemIndex == 0 ? { marginTop: "100px" } : {}}
        className={`menu-item ${focused ? "active" : ""}`}
        ref={ref}
        tabIndex={0}
        onClick={() => menuClick(item.type_id)}
      >
       {/* <div className="LogoCover">
          <img
            width={48}
            height={48}
            style={
              focused
                ? {
                    padding: "7px",
                    borderRadius: "10px",
                  }
                : { padding: "7px", color: "white" }
            }
            src={findIcons(item.type_id)}
            alt={item.type_id}
          />
        </div> */}
        <span className={`title ${focused ? "active" : ""}`}>{item.name}</span>
      </li>
    </>
  );
}


function Menu() {
  const dispatch = useDispatch();
  const [settingsTab, setSettingsTab] = useState(false);
  const { ref, focusKey } = useFocusable({
    focusKey: "MENU",
    onFocus: () => {
      dispatch(setMenuMode({ mode: "large" }));
    },
    onBlur: () => {
      if(!settingsTab){
        dispatch(setMenuMode({ mode: "small" }));
      }
    },
  });
  const { mode, isKeyboardOpen, menuData, selectedMenu } = useSelector(
    (state) => state.menu
  );

  const navigate = useNavigate();
  const location = useLocation();
  const clickHandler = (menu) => {
    if (menu == "settings") {
      setSettingsTab(true);
      return;
    }
    if (location.pathname != `/${menu}`) {
      dispatch(setSelectedMenu({ selectedMenu: menu }));
      dispatch(setLastActiveListItem({ item: "" }));
      dispatch(setPagedata([]));
      navigate(`/${menu}`, {
        state: {
          PageType: menu,
        },
      });
    }
  };
  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className={`menu-container small `}>
        <ul
          className={`menu-list ${mode}`}
          style={{ top: isKeyboardOpen ? "200px" : "0px" }}
        >
          <div className="BrandLogo">
            {mode == "large" && (
              <img width={164} height={34} src={BFXLogo} alt="BrandLogo" />
            )}
          </div>
          {mode == "large" && 
            menuData?.length &&
            menuData.map((item, index) => {
              return (
                <MenuItems
                  itemIndex={index}
                  key={item.type_id}
                  item={item}
                  isFocused={location.pathname == `/${item.type_id}` || index == 0}
                  menuClick={clickHandler}
                />
              );
            })}
       
        </ul>
        {mode == "large" && <div  className="menuFooter">
          <MenuItems
            key={"auth"}
            item={{
              id: 6,
              name: "Settings",
              icon: "profileIcon",
              type_id: "auth",
            }}
            isFocused={location.pathname == `/${"auth"}`}
            menuClick={clickHandler}
          />
        </div>}
      </div>
    </FocusContext.Provider>
  );
}

export default Menu;
