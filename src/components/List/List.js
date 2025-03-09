import React, { Fragment, memo, useCallback, useEffect, useRef } from "react";
import "./index.scss";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { oldESscrollTo } from "../../utils/util";
import {
  RecentListItem,
  FavLiveListItem,
  FavMovieListItem,
  FavSeriesListItem,
  NEWItems,
} from "../ListItem/recentListItem";
import BannerListItem from "../ListItem/ListItem";
import { SliderItem } from "../ListItem/Slider";
import { PersonalChallage } from "../ListItem/personalChallange";

const List = (props) => {
  const {
    isFocused,
    listData,
    trayName,
    focusHandler,
    trayindex = 0,
    trayItemType,
    trayClassName,
  } = props;

  const { ref, focusKey, focusSelf } = useFocusable({
    focusable: listData && listData.length > 0,
    trackChildren: true,
    saveLastFocusedChild: true,
    onFocus: (props) => {
      focusHandler(props, trayindex);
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

  const customiseCssCW = (trayItemType) => {
    let TrayCss = {};
    if (trayindex > 0) {
      TrayCss.paddingBottom = "20px";
      TrayCss.marginRight = "2px";
    }
    return TrayCss;
  };

  return (
    <FocusContext.Provider value={focusKey}>
      <div
        style={customiseCssCW(trayItemType)}
        className={`trayModule`}
        ref={ref}
      >
        {trayName && trayItemType != "slider" && trayName != "banner" && (
          <div className="tray-title">{trayName}</div>
        )}
        <div ref={scrollingRef} className={`list-wrapper ${trayClassName}`}>
          {listData?.length &&
            listData?.map((item, index) => {
              if (trayItemType == "banner") {
                return (
                  <Fragment key={index}>
                    <BannerListItem
                      itemIndex={index}
                      listData={item}
                      focusHandler={onRowFocus}
                      isFocused={isFocused && index == 0 ? true : false}
                    />
                  </Fragment>
                );
              } else if (trayItemType == "FavLive") {
                return (
                  <Fragment key={index}>
                    <FavLiveListItem
                      itemIndex={index}
                      listData={item}
                      focusHandler={onRowFocus}
                      isFocused={isFocused && index == 0 ? true : false}
                    />
                  </Fragment>
                );
              } else if (trayItemType == "FavMovies") {
                return (
                  <Fragment key={index}>
                    <FavMovieListItem
                      itemIndex={index}
                      listData={item}
                      focusHandler={onRowFocus}
                      isFocused={isFocused && index == 0 ? true : false}
                    />
                  </Fragment>
                );
              } else if (trayItemType == "FavSeries") {
                return (
                  <Fragment key={index}>
                    <FavSeriesListItem
                      itemIndex={index}
                      listData={item}
                      focusHandler={onRowFocus}
                      isFocused={isFocused && index == 0 ? true : false}
                    />
                  </Fragment>
                );
              } else if (trayItemType == "newItems") {
                return (
                  <Fragment key={index}>
                    <NEWItems
                      itemIndex={index}
                      listData={item}
                      focusHandler={onRowFocus}
                      isFocused={isFocused && index == 0 ? true : false}
                    />
                  </Fragment>
                );
              } else if (trayItemType == "slider") {
                return (
                  <Fragment key={index}>
                    <SliderItem
                      itemIndex={index}
                      listData={item}
                      focusHandler={onRowFocus}
                      isFocused={isFocused && index == 0 ? true : false}
                    />
                  </Fragment>
                );
              
              } else if (trayItemType == "personal_challenge") {
                return (
                  <Fragment key={index}>
                    <PersonalChallage
                      itemIndex={index}
                      listData={item}
                      focusHandler={onRowFocus}
                      isFocused={isFocused && index == 0 ? true : false}
                    />
                  </Fragment>
                );
              }
              return (
                <Fragment key={index}>
                  <RecentListItem
                    itemIndex={index}
                    listData={item}
                    focusHandler={onRowFocus}
                    isFocused={isFocused && index == 0 ? true : false}
                  />
                </Fragment>
              );
            })}
        </div>
      </div>
    </FocusContext.Provider>
  );
};

export default memo(List);
