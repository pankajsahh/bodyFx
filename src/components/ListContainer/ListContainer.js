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

  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, []);

  const onRowFocus = useCallback(
    ({ y, height }) => {
      oldESscrollTo(ref.current, 0, y);
    },
    [ref]
  );

  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className="list-container">
        {/*  slider */}
          <List
            trayName={""}
            trayClassName={"slider"}
            listData={listData["slider"]}
            focusHandler={onRowFocus}
            isFocused={true}
            trayItemType={"slider"}
          />
        {/* challange graph */}
        <MonthGoal
          focusHandler={onRowFocus}
          GoalData={listData["challenge_graph"]}
        />
        {/* ? personal challenge */}
          <List
            trayName={"Personal Challenge"}
            trayClassName={"personal_challenge"}
            listData={
              listData["personal_challenge"]
                ? listData["personal_challenge"]
                : [{}]
            }
            focusHandler={onRowFocus}
            isFocused={false}
            trayItemType={"personal_challenge"}
          />
        {/* live archive */}

          <CategoryMapper
            categorie={"live-archive"}
            trayName={"Body FX Live Archive"}
            trayClassName={"catagoriesTray"}
            listData={[]}
            focusHandler={onRowFocus}
            isFocused={false}
            trayItemType={"live-archive"}
          />
        {/* program */}

          <CategoryMapper
            categorie={"program-list"}
            trayName={"Programs"}
            trayClassName={"catagoriesTray"}
            listData={[]}
            focusHandler={onRowFocus}
            isFocused={false}
            trayItemType={"program-list"}
          />
        {/* levels */}

          <List
            categorie={"level"}
            trayName={"Levels"}
            trayClassName={"catagoriesTray"}
            listData={listData["level"]}
            focusHandler={onRowFocus}
            isFocused={false}
            trayItemType={"level"}
          />


        {/* ? catagories trays */}
        {listData["home_screen_category"]?.map((item, index) => {
          if (item.slug === "sliders") return <></>;
          return (
            <Fragment key={item.title + index}>
              <CategoryMapper
                categorie={item.slug}
                trayName={item.title}
                trayClassName={"catagoriesTray"}
                listData={item}
                focusHandler={onRowFocus}
                isFocused={false}
                trayItemType={"live-archive"}
              />
            </Fragment>
          );
        })}
      </div>
    </FocusContext.Provider>
  );
};

export default ListContainer;
