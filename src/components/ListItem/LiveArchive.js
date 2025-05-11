import React, { memo, useEffect } from "react";
import "./index.scss";
import placeholder from "../../assets/image/placeholder.png";
import viewmore from "../../assets/image/viewmore.png";
import { useFocusable } from "@noriginmedia/norigin-spatial-navigation";
import { useNavigate } from "react-router-dom";
export const LiveArchive = memo(({  listData, focusHandler, isFocused, itemIndex,imgUrl }) => {
 
  let cardWidth = 400;
  let cardHeight = (9*cardWidth)/16;
   if(listData?.trayItemType=='level'){
    console.log(listData,"listData");
    cardHeight = (3*cardWidth)/8;
  }
  const navigate = useNavigate();
  const { ref, focused, focusSelf } = useFocusable({
    onFocus: (props) => {
      focusHandler(props);
    },
    onEnterPress: () => {
      clickHandler();
    },
  });
  const clickHandler = () => {
    navigate(`/detailsPage`, {
      state: {
         videoData:listData,
      },
    });
  };
  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);
  if(listData?.title=="view more"){
    imgUrl = viewmore;
  }
  return (
    <div
      ref={ref}
      className={`list-item recent `}
      onClick={clickHandler}
      style={{ marginLeft: itemIndex !== 0 ? "10px" : "0px" }}
    >
      <img
      className={`${focused ? "focused" : ""}`}
        width={cardWidth}
        height={cardHeight}
        src={imgUrl || placeholder}
        onError={({ currentTarget }) => {
          currentTarget.onerror = null; // prevents looping
          currentTarget.src = placeholder;
        }}
        loading="lazy"
        alt="..."
      />
     {listData?.title&& <div className="title">{listData.title}</div>}
      {/* <div
        style={{ width: cardWidth * watchPercentage + "px" }}
        className="watchedLine"
      ></div> */}
    </div>
  );
});
