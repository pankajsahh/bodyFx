import React, { useCallback, useEffect, useRef, useState } from "react";
import "./index.scss";
import {
  FocusContext,
  setFocus,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { oldESscrollTo, generateUUID } from "../../utils/util";
import usePageData from "../../helpers/pageApi";
import CONSTANTS from "../../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { selectedLiveCatagory, selectedLiveChannel, selectedLiveData } from "../../modules/menu/menu.action";
import axios from "axios";

const BoxItem = ({ focusHandeler, submenu, type, isFocused, isSelected,onclick,itemIndex }) => {
  const { ref, focused, focusSelf } = useFocusable({
    onEnterPress: () => {
      onclick(itemIndex);
    },
    onFocus: (layout, props, focusDetails) => {
      focusHandeler(layout, props, focusDetails);
    },
    onArrowPress:(props)=>{
      if(props == 'right' && type=="channel"){
        setFocus("LIVEFAVROUTEBTN");
        return false;
      }else{
        return true
      }
   }
  });
  useEffect(() => {
    // if(isSelected){
    //   ref.current.scrollIntoView({
    //      behavior: "smooth", // Smooth scrolling
    //     block: "start"
    //   })
    // }
    if (isFocused) {
      focusSelf();
    }
  }, []);
  return (
    <div
      ref={ref}
      className={`SubMenuItem ${type} ${isSelected ? "selected" : ""} ${
        focused ? "focused" : ""
      }`}
      onClick={()=>{onclick(itemIndex)}}
    >
      <p>{submenu}</p>
    </div>
  );
};

function ChannelMenu({catagories}) {
  const menu = useSelector((state) => state.menu);
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [channelList, setchannelList] = useState([]);
  const { ref, focusKey } = useFocusable();
  const scrollingRef = useRef();
  const onRowFocus = useCallback(
    ({ y }) => {
      oldESscrollTo(scrollingRef.current, 0, y);
    },
    [scrollingRef]
  );


  const fetchPageData = async () => {
    try {
      const response = await axios.get(`${CONSTANTS.BASE_URL}/live/all?category=${catagories[menu.selectedLiveCatagory]}`, {
        headers: {
          'Authorization': `Bearer ${auth?.token}`
        }
      });
      const list = Object.values(response.data);
      if(menu.selectedLiveData == null && list?.length>0){
        dispatch(selectedLiveData({selectedLiveData:list[0]}));
      }
      setchannelList(list)
    } catch (error) {
      console.error('Error fetching page data:', error);
    }
  };


  useEffect(() => {
    fetchPageData();
  }, [menu.selectedLiveCatagory]);

  const onchannelclick=(itemIndex)=>{
    dispatch(selectedLiveData({selectedLiveData:channelList[itemIndex]}));
    dispatch(selectedLiveChannel({selectedLiveChannel:itemIndex}));
  }

  return (
    <FocusContext.Provider value={focusKey}>
      <div
        style={( channelList.length) > 14 ? { height: "720px" } : {}}
        className="SubMenu channel"
        ref={ref}
      >
        <div
          ref={scrollingRef}
          style={( channelList.length) > 14 ? { height: "720px" } : {}}
          className="listWrapper"
        >
          { channelList?.map((submenu, index) => (
            <BoxItem
              key={`${submenu?.name} ${index}`}
              type={"channel"}
              isSelected={index == menu?.selectedLiveChannel}
              submenu={submenu?.name}
              focusHandeler={onRowFocus}
              onclick={onchannelclick}
              itemIndex={index}
            />
          ))}
        </div>
      </div>
    </FocusContext.Provider>
  );
}
function SubMenu() {
  const { pageData, loading, error } = usePageData(
    `${CONSTANTS.BASE_URL}/live/category/all`
  );
  const dispatch = useDispatch();
   const menu = useSelector((state) => state.menu);
  const { ref, focusKey } = useFocusable();
  const scrollingRef = useRef();
  const onRowFocus = useCallback(
    ({ y }) => {
      oldESscrollTo(scrollingRef.current, 0, y);
    },
    [scrollingRef]
  );
  const onCatagoryClick=(itemIndex)=>{
    console.log(itemIndex,"");
    dispatch(selectedLiveData({selectedLiveData:null}));
    dispatch(selectedLiveCatagory({selectedLiveCatagory:itemIndex}));
    dispatch(selectedLiveChannel({selectedLiveChannel:0}));
  }
  return (
    <>
     <FocusContext.Provider value={focusKey}>
      <div
        style={pageData?.length > 14 ? { height: "720px" } : {}}
        className="SubMenu"
        ref={ref}
      >
        <div
          ref={scrollingRef}
          style={pageData?.length > 14 ? { height: "720px" } : {}}
          className="listWrapper"
        >
          {pageData?.map((submenu, index) => (
            <BoxItem
              key={`${submenu} ${index}`}
              type={"category"}
              isSelected={index == menu.selectedLiveCatagory}
              submenu={submenu}
              focusHandeler={onRowFocus}
              onclick={onCatagoryClick}
              itemIndex={index}
            />
          ))}
        </div>
      </div>
    </FocusContext.Provider>
      {pageData?.length && <ChannelMenu catagories={pageData}  />}
    </>
   
  );
}

export default SubMenu;
