import React, { Fragment, memo, useCallback, useEffect, useRef } from "react";
import "./index.scss";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { oldESscrollTo } from "../../utils/util";
import { RecentListItem, NEWItems } from "../ListItem/recentListItem";
import BannerListItem from "../ListItem/ListItem";
import { SliderItem } from "../ListItem/Slider";
import { PersonalChallage } from "../ListItem/personalChallange";
import { LiveArchive } from "../ListItem/LiveArchive";

const List = (props) => {
  const {
    isFocused,
    listData,
    trayName,
    focusHandler,
    trayItemType,
    trayClassName,
  } = props;

  const { ref, focusKey, focusSelf } = useFocusable({
    focusable: listData && listData.length > 0,
    trackChildren: true,
    saveLastFocusedChild: true,
    onFocus: (props) => {
      focusHandler(props);
    },
  });

  let scrollingRef = useRef();
  let ScrollValue = 0;
  const onRowFocus = useCallback(
    ({ x }, props) => {
      if (scrollingRef && scrollingRef?.current) {
        try {
          if (trayItemType == "slider") {
            ScrollValue = 100;
          } else {
            ScrollValue = 0;
          }
          oldESscrollTo(scrollingRef.current, x - ScrollValue, 0);
        } catch (e) {
          console.log("Error in scrolling", e);
        }
        // }
      }
    },
    [scrollingRef]
  );
  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);

  const renderListItem = (trayItemType, item, index) => {
    switch (trayItemType) {
      case "newItems":
        return (
          <Fragment key={index + item?.title}>
            <NEWItems
              itemIndex={index}
              listData={item}
              focusHandler={onRowFocus}
              isFocused={isFocused && index == 0 ? true : false}
            />
          </Fragment>
        );
      case "slider":
        return (
          <Fragment key={index + item?.title}>
            <SliderItem
              itemIndex={index}
              listData={item}
              focusHandler={onRowFocus}
              isFocused={isFocused && index == 0 ? true : false}
            />
          </Fragment>
        );
      case "personal_challenge":
        return (
          <Fragment key={index + item?.title}>
            <PersonalChallage
              itemIndex={index}
              listData={item}
              focusHandler={onRowFocus}
              isFocused={isFocused && index == 0 ? true : false}
            />
          </Fragment>
        );
      case "live-archive":
        return (
          <LiveArchive
            key={index + item?.title}
            itemIndex={index}
            listData={item}
            imgUrl={
              item.subcategory_tv_app_image
                ? item.subcategory_tv_app_image
                : item.thumbnail_large
            }
            focusHandler={onRowFocus}
            isFocused={isFocused && index == 0 ? true : false}
          />
        );
      case "program-list":
        return (
          <LiveArchive
            key={index + item?.title}
            itemIndex={index}
            listData={item}
            imgUrl={
              item.program_image
            }
            focusHandler={onRowFocus}
            isFocused={isFocused && index == 0 ? true : false}
          />
        );
      default:
        return (
          <Fragment key={index + item?.title}>
            <RecentListItem
              itemIndex={index}
              listData={item}
              focusHandler={onRowFocus}
              isFocused={isFocused && index == 0 ? true : false}
            />
          </Fragment>
        );
    }
  };

  return (
    <FocusContext.Provider value={focusKey}>
      <div style={{ marginRight: "2px" }} className={`trayModule`} ref={ref}>
        {trayName && trayItemType != "slider" && trayName != "banner" && (
          <div className="tray-title">{trayName}</div>
        )}
        <div ref={scrollingRef} className={`list-wrapper ${trayClassName}`}>
          {listData?.length &&
            listData?.map((item, index) => {
              return renderListItem(trayItemType, item, index);
            })}
        </div>
      </div>
    </FocusContext.Provider>
  );
};

export default memo(List);
