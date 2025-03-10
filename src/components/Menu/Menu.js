import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./index.scss";

import { setPagedata } from "../../modules/page/page.actions";
import {
  setSelectedMenu,
  setLastActiveListItem,
  setMenuMode,
  setMenuWidth,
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
function MenuItems({ menuClick,showMenu, isFocused, item }) {
  const { ref, focusSelf, focused } = useFocusable({
    onEnterPress: () => {
      menuClick(item.type_id);
    },
  });
  console.log(showMenu)
  const location = useLocation();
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
        className={`menu-item ${focused ? "active" : ""}`}
        ref={ref}
        style={{visibility: showMenu}}
        tabIndex={0}
        onClick={() => menuClick(item.type_id)}
      >
        {/* <div
          style={focused ? { background: "#DA513D" } : {}}
          className="LogoCover"
        >
          <img src={findIcons(item.type_id)} alt={item.type_id} />
        </div> */}
        <span className="title">{item.name}</span>
      </li>
    </>
  );
}

function Menu() {
  const dispatch = useDispatch();
  const [showMenu, setShowMenu] = useState(false);
  const { ref, focusKey } = useFocusable({
    focusKey: "MENU",
    onFocus: () => {
      setShowMenu(true);
      dispatch(setMenuWidth({menuWidth:"250"}))
    },
    onBlur: () => {
      setShowMenu(false);
      dispatch(setMenuWidth({menuWidth:"10"}))
    },
  });
  const { menuWidth, mode, isKeyboardOpen, menuData, selectedMenu } = useSelector(
    (state) => state.menu
  );
  const navigate = useNavigate();
  const location = useLocation();
  const clickHandler = (menu) => {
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

  const isActive = (item) => {
    if (selectedMenu == item?.type_id) {
      return true;
    }
    return false;
  };
  
  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} style={{width: menuWidth+"px"}} className={`menu-container ${showMenu?"show":"hide"}`}>
        <div className="logo">
          <img height={(151*menuWidth)/1000} width={`${(Number(menuWidth)-15)}px`} src={BFXLogo} alt="" />
        </div>
        <ul
          className="menu-list"
          style={{  top: isKeyboardOpen ? "200px" : "0px" }}
        >
          {menuData?.length &&
            menuData.map((item, index) => {
              return (
                <MenuItems
                  showMenu={showMenu?"visible":"hidden"}
                  key={item.type_id}
                  item={item}
                  isFocused={location.pathname == `/${item.type_id}`}
                  isActive={isActive}
                  menuClick={clickHandler}
                />
              );
            })}
        </ul>
        <div  className="menuFooter">
          <MenuItems
            showMenu={showMenu?"visible":"hidden"}
            key={"auth"}
            item={{
              id: 6,
              name: "Settings",
              icon: "profileIcon",
              type_id: "auth",
            }}
            isFocused={location.pathname == `/${"auth"}`}
            isActive={isActive}
            menuClick={clickHandler}
          />
        </div>
      </div>
    </FocusContext.Provider>
  );
}

export default Menu;
