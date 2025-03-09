import React from "react";
import "./index.scss";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";

const MonthGoal = ({ GoalData, focusHandler, trayindex }) => {
  console.log(GoalData, "goaldata");
  const { ref, focusKey } = useFocusable({
    trackChildren: true,
    saveLastFocusedChild: true,
    onFocus: (props) => {
      focusHandler(props, trayindex);
    },
  });
  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className="month-goal">
        <div className="title">Hello</div>
        <div className="subtitle">Goals This Month</div>
        <div className="boxes">
          <div className="box">
            <div className="number">
              {GoalData?.workout_completed}/{GoalData?.workout_total}
            </div>
            <div className="box-title">Workout</div>
          </div>
          <div className="box">
            <div className="number">
              {GoalData?.nutrition_checkins}/
              {GoalData?.nutrition_checkins_total}
            </div>
            <div className="box-title">Nutrition</div>
          </div>
          <div className="box">
            <div className="number">
              {GoalData?.weekly_checkins_total}/{GoalData?.weekly_checkins}
            </div>
            <div className="box-title">Weekly Checkins</div>
          </div>
        </div>
      </div>
    </FocusContext.Provider>
  );
};

export default MonthGoal;
