import React, { use } from "react";
import "./index.scss";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { useSelector } from "react-redux";

const MonthGoal = ({ GoalData, focusHandler, trayindex }) => {
  console.log(GoalData, "goaldata");
  const auth = useSelector((state) => state.auth);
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
        <div className="title">Hello {auth?.username}</div>
        <div className="subtitle">Goals This Month</div>
        <div className="boxes">
          <div className="box">
            <div className="number">
              {GoalData?.workout_completed}/{GoalData?.workout_total}
            </div>
            <div className="box-title">Workouts</div>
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
             {GoalData?.weekly_checkins}/ {GoalData?.weekly_checkins_total}
            </div>
            <div className="box-title">Measurements</div>
          </div>
        </div>
      </div>
    </FocusContext.Provider>
  );
};

export default MonthGoal;
