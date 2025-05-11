import "./index.scss";
import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { useLocation, useNavigate } from "react-router-dom";
import placeholder from "../../../assets/image/placeholder.svg";
import { oldESscrollTo } from "../../../utils/util";
import usePageData from "../../../helpers/pageApi";
import CONSTANTS from "../../../utils/constant";
import Loader from "../../../components/Loader";
import { useSelector } from "react-redux";
const CatItem = ({ item, focusHandler, isFocused }) => {
  let videoData = item;
  let cardWidth = 280;
  let cardHeight = (9 * cardWidth) / 16;
  let watchedTime = item.seconds;
  let totalTime = videoData?.duration;
  let watchPercentage =
    isNaN(watchedTime) || isNaN(totalTime) || totalTime === 0
      ? 0
      : watchedTime / totalTime;
  watchPercentage = Math.min(Math.max(watchPercentage, 0), 1);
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
    <div
      ref={ref}
      className={`list-item ${focused ? "focused" : ""}`}
      onClick={clickHandler}
    >
      <img
        width={cardWidth}
        height={cardHeight}
        src={item?.video?.[0]?.thumbnail_medium || placeholder}
        onError={({ currentTarget }) => {
          currentTarget.onerror = null; // prevents looping
          currentTarget.src = placeholder;
        }}
        loading="lazy"
        alt="..."
      />
      <div
        style={{ width: cardWidth * watchPercentage + "px" }}
        className="watchedLine"
      ></div>
    </div>
  );
};

const CatItemList = memo(({ pageData,isFocused,GridHeight }) => {
  const { ref, focusKey } = useFocusable();
  const [displayedItems, setDisplayedItems] = useState([]);
  const [itemsToShow, setItemsToShow] = useState(24);
  const scrollinRef = useRef(null);
  console.log("pageData", pageData);
  useEffect(() => {
    if (pageData) {
      setDisplayedItems(pageData.slice(0, itemsToShow));
    }
  }, [pageData, itemsToShow]);

  const onRowFocus = useCallback(
    ({ y }) => {
      oldESscrollTo(scrollinRef.current, 0, y);
      if (y + window.innerHeight >= scrollinRef.current.scrollHeight) {
        setItemsToShow((prev) => prev + 24);
      }
    },
    [scrollinRef]
  );

  return (
    <FocusContext.Provider value={focusKey}>
      <div  ref={ref} className="CatItemListContainer">
        <div ref={scrollinRef} style={{height: GridHeight}} className="CatList">
          {pageData?.length > 0 ? (
            displayedItems?.map((item, index) => (
              <CatItem
                isFocused={isFocused&&index==0? true : false}
                key={index}
                item={item}
                itemIndex={index}
                focusHandler={onRowFocus}
              />
            ))
          ) : (
            <Loader />
          )}
        </div>
      </div>
    </FocusContext.Provider>
  );
});

export default CatItemList;
