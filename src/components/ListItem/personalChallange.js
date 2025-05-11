import React, { memo, useEffect } from "react";
import "./index.scss";
import placeholder from "../../assets/image/placeholder.png";
import { useFocusable } from "@noriginmedia/norigin-spatial-navigation";
import { useNavigate } from "react-router-dom";

export const PersonalChallage = memo(({ listData, focusHandler, isFocused, itemIndex }) => {
  let videoData = listData?.episode || listData?.movie;
  let videoType = listData?.episode
    ? "series"
    : listData?.movie
    ? "movie"
    : null;
  let cardWidth = 300;

  const navigate = useNavigate();
  const { ref, focused, focusSelf } = useFocusable({
    onFocus: (props) => {
        console.log(props,'mod');
      focusHandler(props);
    },
    onEnterPress: () => {
      clickHandler();
    },
  });
  const clickHandler = () => {
    navigate(`/${videoType}Details`, {
      state: {
        id: videoData.id,
        type: videoType,
      },
    });
  };
  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);
  return (
    
    listData?.slider_tv_app_image ?
    <div
      ref={ref}
      className={`list-item  ${focused ? "focused" : ""}`}
      onClick={clickHandler}
      style={{ marginRight:  "10px" }}
    >
      <img
        width={cardWidth}
        height={200}
        src={listData?.slider_tv_app_image || placeholder}
        onError={({ currentTarget }) => {
          currentTarget.onerror = null; // prevents looping
          currentTarget.src = placeholder;
        }}
        loading="lazy"
        alt="..."
      />
    </div>:
    <div
    ref={ref}
    className={`list-item personalChallenge ${focused ? "focused" : ""}`}
    onClick={clickHandler}
    style={{ marginRight:  "10px", width:`${cardWidth}px`,height:`${200}px` }}

  >
   use the body fx mobile app to select a program
  </div>
  );
});