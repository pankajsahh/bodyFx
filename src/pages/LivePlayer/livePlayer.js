import React, { useCallback, useEffect, useRef, useState } from "react";
import "./index.scss";
import Player from "../Player/Player";
import { useDispatch, useSelector } from "react-redux";
import KEY from "../../utils/key";
import { useNavigate } from "react-router-dom";
import { showMenu } from "../../modules/menu/menu.action";
import Remote from "../../assets/image/remotecontroll.svg";
import { setFocus, useFocusable } from "@noriginmedia/norigin-spatial-navigation";
import axios from "axios";
import CONSTANTS from "../../utils/constant";
const LivePlayer = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const inactivityTimerRef = useRef(null);
  const handleInactivity = () => {
    dispatch(showMenu({ showMenu: false }));
  };
  const turnOnMenu = () => {
    dispatch((dispatch, getState) => {
      const { menu } = getState();
      if (!menu.showMenu) {
        dispatch(showMenu({ showMenu: true }));
      }
    });
  };
  const visibilityChange = (event) => {
    const key = event?.keyCode;
    switch (key) {
      case KEY.BACK:
        navigate(-1);
        break;
      default:
        turnOnMenu();
        clearTimeout(inactivityTimerRef.current);
        inactivityTimerRef.current = setTimeout(handleInactivity, 6000);
    }
  };
  useEffect(() => {
    visibilityChange();
    document.addEventListener("keydown", visibilityChange);
    return () => {
      document.removeEventListener("keydown", visibilityChange);
      clearTimeout(inactivityTimerRef.current);
    };
  }, []);
  return (
    <div className="LivePlayerPage">
      <Player isLivePlayer={true} />
      <FavoriteLiveButton />
    </div>
  );
};

const FavoriteLiveButton = () => {
  const menu = useSelector((state) => state.menu);
  const auth = useSelector((state) => state.auth);
  const [likedChannel, setLikedChannel] = useState(false);
  const { ref, focused } = useFocusable({
    focusKey: "LIVEFAVROUTEBTN",
    focusable: menu.showMenu ? true : false,
    onEnterPress: () => {
      ChannelFav();
    },
    onArrowPress: (props) => {
      if (props == "left") {
        setFocus("MENU");
        return false;
      } else {
        return true;
      }
    },
  });
  let FavouriteId = useRef();
  const FindThisLiveIsFav = async (data) => {
    try {
      const response = await axios.get(`${CONSTANTS.BASE_URL}/favorites/live`, {
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
      });
      const favoriteChannels = response.data;
      let FoundChannel = favoriteChannels.data.find(item=>{return item.channel.name==menu?.selectedLiveData?.name})
      console.log(FoundChannel,"res ",response)
      if(FoundChannel){
        FavouriteId.current = FoundChannel.id;
        setLikedChannel(true)
      }else{
        setLikedChannel(false)
      }
      // return favoriteChannels.some((channel) => channel.id === data.id);
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  useEffect(()=>{
    FindThisLiveIsFav();
  },[menu?.selectedLiveData?.name])

  const ChannelFav = async () => {
    if (!likedChannel) {
      try {
        const response = await axios.post(
          `${CONSTANTS.BASE_URL}/favorites/live`,
          { channel: menu.selectedLiveData },
          {
            headers: {
              Authorization: `Bearer ${auth.token}`,
            },
          }
        );
        if (response.data.status) {
          setLikedChannel(true);
        }
      } catch (error) {
        console.error(error);
      }
    } else {
      try {
        let config = {
          method: "DELETE",
          maxBodyLength: Infinity,
          url: `${CONSTANTS.BASE_URL}/favorites/live?id=${FavouriteId.current}`,
          headers: {
            Authorization: `Bearer ${auth.token}`,
          },
        };
        const response = await axios.request(config);
        if (response.data.status) {
          setLikedChannel(false);
        }
        console.log(response.data.status);
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div ref={ref}>
      {menu.showMenu && (
        <div
          className={`FavoriteButton ${focused ? "focused" : ""} ${
            likedChannel ? "liked" : ""
          }`}
        >
          <img width={30} height={30} src={Remote} alt="remote" />
           {likedChannel?"You Liked this Channel":  "Click here to add to favorite"}
        </div>
      )}
    </div>
  );
};

export default LivePlayer;
