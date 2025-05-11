import "./index.scss";
import React, { memo, use, useCallback, useEffect, useRef, useState } from "react";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { useLocation, useNavigate } from "react-router-dom";
import placeholder from "../../../assets/image/placeholder.png";
import { oldESscrollTo } from "../../../utils/util";
import usePageData from "../../../helpers/pageApi";
import CONSTANTS from "../../../utils/constant";
import Loader from "../../../components/Loader";
import { useSelector } from "react-redux";
import axios from "axios";
const CatItem = ({ item, focusHandler, isFocused }) => {
  let videoData = item.title ? item : item?.video?.[0];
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
    navigate(`/detailsPage`, {
      state: {
        videoData: item,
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
        src={
          videoData?.thumbnail_medium || videoData?.program_image || placeholder
        }
        onError={({ currentTarget }) => {
          currentTarget.onerror = null; // prevents looping
          currentTarget.src = placeholder;
        }}
        loading="lazy"
        alt="..."
      />

      {videoData?.title && (
        <div
          style={{ width: cardWidth - 20 + "px", textAlign: "center" }}
          className="title"
        >
          {videoData?.title}
        </div>
      )}
    </div>
  );
};
let loading = false;
let currentPage = 1;
let totalPages = null;
const CatItemList = memo(
  ({ pageData, isFocused, GridHeight, listUrl }) => {
    const { ref, focusKey } = useFocusable();
    const scrollinRef = useRef(null);
    const [contentData, setPageData] = useState(pageData);
    const { api_token } = useSelector((state) => state.auth);
     const fetchMoreData = async () => {
      loading = true;
      try {
        // Replace this with your actual API call
        const urlObj = new URL(listUrl);
        urlObj.searchParams.set("page",(currentPage+1)); // 👈 Replace 5 with any page number
        const finalUrl = urlObj.toString();
        console.log(finalUrl, "finalUrl",currentPage+1);
        currentPage = currentPage+1;
        const response = await axios.get(finalUrl, {
          headers: {
            Authorization: `Bearer ${api_token}`,
          },
        });
        const newItems = response?.data?.data || [];
        const pagination = response?.data?.pagination || {};
        totalPages =  pagination?.totalPages;
        currentPage = pagination?.currentPage;
        setPageData((prev) => [...prev, ...newItems]);
      } catch (error) {
        console.error("Failed to fetch more data:", error);
      } finally {
        loading = false;
      }
    };
    const onRowFocus = useCallback(
      ({ y }) => {
      oldESscrollTo(scrollinRef.current, 0, y);
      const containerBottom = y + 330;
      const threshold = scrollinRef.current.scrollHeight - 300;
      if (totalPages == null || totalPages > currentPage) {
        if (containerBottom >= threshold  && !loading) {
        fetchMoreData();
        }
      }
      },
      [scrollinRef]
    );
    useEffect(() => {
      return () => {
        currentPage = 1;
        totalPages = null;
        loading = false;
      };
    },[]);
    return (
      <FocusContext.Provider value={focusKey}>
        <div ref={ref} className="CatItemListContainer">
          <div
            ref={scrollinRef}
            style={{ height: GridHeight }}
            className="CatList"
          >
            {contentData?.length > 0 ? (
              contentData?.map((item, index) => (
                <CatItem
                  isFocused={isFocused && index == 0 ? true : false}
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
  }
);

export default CatItemList;
