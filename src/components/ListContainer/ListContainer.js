import React, { Fragment, useCallback, useEffect } from "react";
import "./index.scss";
import List from "../List/index";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { oldESscrollTo } from "../../utils/util";
import MonthGoal from "../monthGoal/monthGoal";

import CategoryMapper from "./CategoryMapper";
const ListContainer = (props) => {
  const { ref, focusKey, focusSelf } = useFocusable({
    trackChildren: true,
    saveLastFocusedChild: true,
  });
  const { listData, isFocused } = props;
  // const homeCatagories = listData["home_screen_category"]
  console.log(listData["home_screen_category"][0].slug, "homeCatagories");

  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, []);

  const onRowFocus = useCallback(
    ({ y, height }, trayIndex) => {
      oldESscrollTo(ref.current, 0, y);
    },
    [ref]
  );

  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className="list-container">
        {/*  slider */}
        <Fragment>
          <List
            trayName={""}
            trayClassName={"slider"}
            listData={listData["slider"]}
            focusHandler={onRowFocus}
            isFocused={true}
            trayindex={0}
            trayItemType={"slider"}
          />
        </Fragment>
        {/* challange graph */}
        <MonthGoal
          trayindex={1}
          focusHandler={onRowFocus}
          GoalData={listData["challenge_graph"]}
        />
        {/* ? personal challenge */}
        <Fragment>
          <List
            trayName={"Personal Challenge"}
            trayClassName={"personal_challenge"}
            listData={
              listData["personal_challenge"]
                ? listData["personal_challenge"]
                : [{}]
            }
            focusHandler={onRowFocus}
            isFocused={true}
            trayindex={0}
            trayItemType={"personal_challenge"}
          />
        </Fragment>
        {/* ? catagories trays */}
        {listData["home_screen_category"] &&
          listData["home_screen_category"].map((item, index) => {
            return (
              <Fragment key={item.title}>
                <CategoryMapper
                  categorie={item.slug}
                  trayName={item.title}
                  trayClassName={"catagoriesTray"}
                  listData={item}
                  focusHandler={onRowFocus}
                  isFocused={true}
                  trayindex={0}
                  trayItemType={"catagoriesTray"}
                />
              </Fragment>
            );
          })}
      </div>
    </FocusContext.Provider>
  );
};

export default ListContainer;
