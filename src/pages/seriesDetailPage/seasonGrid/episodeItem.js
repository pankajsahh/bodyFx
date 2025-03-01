import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import React, { memo, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const EpisodeBox = ({ item, itemIndex, focusHandler, isFocused }) => {
  const { ref, focusKey, focused, focusSelf } = useFocusable({
    onFocus: (props) => {
      focusHandler(props);
    },
    onEnterPress: () => {
      clickHandler();
    },
  });
  let watchTime = item?.watch_time;
  let watchDuration = item?.duration;
  let watchPercentage = isNaN(watchTime) || isNaN(watchDuration) || watchDuration === 0 ? 0 : (watchTime / watchDuration);
  watchPercentage = Math.min(Math.max(watchPercentage, 0), 1);
  const navigate = useNavigate();
  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);
  const clickHandler = () => {
    navigate("/player", {
      state: {
        playerType:"series",
        playerData:item,
        resumeFrom:watchTime,
      },
    });
  };

  return (
    <FocusContext.Provider value={focusKey}>
      <div
        ref={ref}
        onClick={clickHandler}
        className={`episodeBox ${focused ? " focused " : ""} `}
      >
        {itemIndex + 1}
        <div style={{width:((82)*watchPercentage)+"px"}} className="resumeTimeLine"></div>
      </div>
    </FocusContext.Provider>
  );
};

export default memo(EpisodeBox);
