import React, { useEffect } from "react";
import { HashRouter, Route, Routes, useNavigate } from "react-router-dom";
import Menu from "./components/Menu/Menu";
import { useSelector } from "react-redux";
import Auth from "./pages/Auth";
import Search from "./pages/Search";
import Home from "./pages/Home";
import Splash from "./pages/Splash/Splash";
import Player from "./pages/hlsPlayer/hlsplayer";
import KEY from "./utils/key";
import { setParentalLock, setParentalLockNumber } from "./utils/util";
import DetailsPage from "./pages/DetailPage/DetailsPage";
import MyAccount from "./pages/MyAccount/MyAccount";

export const noMenuRoute = [
  "/auth",
  "/login",
  "/movieDetails",
  "/seriesDetails",
];

const withBackFunctionality = (Component) => {
  return (props) => {
    const navigate = useNavigate();
    const onkeydownOnthisPage = (e) => {
      let key = e.keyCode;
      if (key == KEY.BACK) {
        navigate(-1);
      }
    };

    useEffect(() => {
      document.addEventListener("keydown", onkeydownOnthisPage);
      setParentalLockNumber("1234");
      setParentalLock('true');
      return () => {
        document.removeEventListener("keydown", onkeydownOnthisPage);
      };
    }, []);

    return <Component {...props} />;
  };
};

const ModuleMapper = ({ moduleName }) => {
  switch (moduleName) {
    case "Auth":
      return <Auth />;
    case "DetailPage":
      return <DetailsPage />;
    case "Search":
      return <Search />;
    case "Home":
      return <Home />;
    case "Splash":
      return <Splash />;
    case "Player":
      return <Player />;
    case "library":
      return <MyAccount />;
    default:
      return null;
  }
};

const ModuleMapperWithBack = withBackFunctionality(ModuleMapper);

export default () => {
  const menu = useSelector((state) => state.menu);
  const splash = useSelector((state) => state.splash);

  return (
    <HashRouter>
      {splash.showSplash ? (
        <Splash />
      ) : (
        <>
          {menu?.showMenu && <Menu />}
          <Routes>
            <Route
              path="/detailsPage"
              element={<ModuleMapperWithBack moduleName="DetailPage" />}
              key="details"
            />
            <Route
              path="/movieDetails"
              element={<ModuleMapperWithBack moduleName="MovieDetailsPage" />}
              key="movie"
            />
              <Route
                path="/home"
                element={<ModuleMapperWithBack moduleName="Home" />}
                key="home"
              />
            <Route
              path="/library"
              element={<ModuleMapperWithBack moduleName="library" />}
              key="library"
            />
            <Route
              path="/player"
              element={<ModuleMapperWithBack moduleName="Player" />}
              key="player"
            />
            <Route
              path="/search"
              element={<ModuleMapperWithBack moduleName="Search" />}
              key="search"
            />
            <Route
              path="/auth"
              element={<ModuleMapperWithBack moduleName="Auth" />}
              key="auth"
            />
            <Route
              path="/login"
              element={<ModuleMapperWithBack moduleName="Auth" />}
              key="root"
            />
            <Route
              path="/"
              element={<ModuleMapperWithBack moduleName="Home" />}
            />
            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </>
      )}
    </HashRouter>
  );
};
