import React, { useEffect, useRef, useState } from "react";
import { bindActionCreators, compose } from "redux";
import { connect, useDispatch } from "react-redux";

import "./index.scss";
import KEY from "../../utils/key";
import { activeElement } from "../../utils/util";
import {
  showMenu,
  setLastActiveItem,
  setKeyboardOpen,
} from "../../modules/menu/menu.action";
import { setSearchQuery } from "../../modules/search/search.actions";
import ListContainer from "../../components/ListContainer";
import CONSTANTS from "../../utils/constant";
import Popup from "../../components/Popup";
import { exit, platform } from "../../utils/generic";
import { postApi } from "../../utils/api";

const Search = (props) => {
  const {
    menu,
    history,
    showMenu,
    setKeyboardOpen,
    setSearchQuery,
    search,
    auth,
  } = props;
  const dispatch = useDispatch();
  const inputWrapperRef = useRef();
  const inputRef = useRef();
  const listItemRef = useRef();
  const [query, setQuery] = useState(search?.query || "");
  const [loader, setLoader] = useState(false);
  const [listData, setListData] = useState(null);
  const [exitPopup, setExitPopup] = useState(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  useEffect(() => {
    if (inputWrapperRef && inputWrapperRef.current) {
      inputWrapperRef.current.focus();
    }
    if (platform() === "webos") {
      document.addEventListener("keyboardStateChange", keyBoardStateChange);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [query]);

  const keyBoardStateChange = (event) => {
    if (event.detail && !event.detail.visibility) {
      if (inputWrapperRef && inputWrapperRef.current) {
        inputWrapperRef.current.focus();
      }
    }
  };

  const onChangeHandler = (e) => {
    e.stopPropagation();
    setQuery(e.target.value);
  };

  const loadData = async () => {
    if (query && query.length > 2) {
      setLoader(true);
      let pageUrl = `${CONSTANTS.BASE_URL}search_video`;
      let response = postApi(pageUrl, {
        name: query,
      });
      response = await response;
      if (response) {
        let arr = [];
        if (response["result"].length) {
          arr.push({
            title: "Result",
            data: response["result"],
          });
        }
        if (response["tvshow"].length) {
          arr.push({
            title: "Tvshow",
            data: response["tvshow"],
          });
        }
        if (response["video"].length) {
          arr.push({
            title: "Video",
            data: response["video"],
          });
        }
        setListData(arr);
        setLoader(false);
      } else {
        setLoader(false);
      }
    } else {
      setListData([]);
      setLoader(false);
    }
  };

  const onSearchKeyDownHandler = (e) => {
    e.stopPropagation();
    let key = e.keyCode;
    let name = e.target.getAttribute("name");
    switch (key) {
      case KEY.DOWN:
        if (name === "search-wrapper") {
          downHandler(e);
        } else if (name === "search") {
          inputWrapperRef?.current?.focus();
        }
        break;
      case KEY.UP:
        if (name === "search") {
          inputWrapperRef?.current?.focus();
        }
        break;
      case KEY.LEFT:
        if (menu?.menuRef?.current) {
          menu.menuRef.current.focus();
          props.setLastActiveItem({ item: "search-wrapper" });
        }
        break;
      case KEY.ENTER:
      case KEY.DONE:
        enterHandling(e);
        break;
      case KEY.BACK:
      case KEY.KEY_BACK:
        if (name === "search") {
          inputWrapperRef?.current?.focus();
        } else {
          // getSearchQuery("");
          window.history.back();
        }
        break;
    }
  };

  const enterHandling = (e) => {
    e.stopPropagation();
    let name = e.target.getAttribute("name");
    switch (name) {
      case "search-wrapper":
        inputRef?.current?.focus();
        break;
      case "search":
        // if (query && query.length > 2) {
        inputWrapperRef?.current?.focus();
        // }
        break;
    }
  };

  const onSearchClickHandler = (e) => {
    e.stopPropagation();
    let name = e.target.getAttribute("name");
    switch (name) {
      case "search-wrapper":
        inputRef?.current?.focus();
        break;
      case "search":
        break;
    }
  };

  // const onSearchFocusHandler = (e) => {
  //   e.stopPropagation();
  // };

  const keydownHandler = (e, data, index, row) => {
    e.stopPropagation();
    let key = e.keyCode;
    switch (key) {
      case KEY.ENTER:
        clickHandler(e, data, index, row);
        break;
      case KEY.UP:
        upHandler(e);
        break;
      case KEY.DOWN:
        downHandler(e);
        break;
      case KEY.LEFT:
        leftHandler(e, index);
        break;
      case KEY.RIGHT:
        rightHandler(e);
        break;
      case KEY.BACK:
        // getSearchQuery("");
        window.history.back();
        break;
    }
  };

  const clickHandler = (e, data) => {
    e.stopPropagation();
    setSearchQuery(query);
    history.push(`/details/${data.type_id}/${data.id}/${data.video_type}`);
  };

  const focusHandler = (e, data, index, row) => {
    e.stopPropagation();

    // let scrollclass = e.target.getAttribute("scrollclass");
    // activeElement = `row-${row}-${index}`;
    // scrollH(parseInt(index, 10), getVW(320), scrollclass, 4);
    // scrollVWithoutAnimation(row, getVW(244), ".list-wrapper", 0);
  };

  const upHandler = (e) => {
    let row = e.target.dataset.row;
    if (row == 0) {
      inputWrapperRef?.current?.focus();
    } else {
      const prevRow = `row-${parseInt(row, 10) - 1}`;
      if (document.querySelector(`ul[row="${prevRow}"] .active`)) {
        document.querySelector(`ul[row="${prevRow}"] .active`).focus();
      } else if (document.querySelector(`#${prevRow}-0`)) {
        document.querySelector(`#${prevRow}-0`).focus();
      }
    }
  };
  const downHandler = (e) => {
    let row = e.target.dataset.row;
    row = row || -1;
    const nextRow = `row-${parseInt(row, 10) + 1}`;
    if (document.querySelector(`ul[row="${nextRow}"] .active`)) {
      document.querySelector(`ul[row="${nextRow}"] .active`).focus();
    } else if (document.querySelector(`#${nextRow}-0`)) {
      document.querySelector(`#${nextRow}-0`).focus();
    }
  };

  const leftHandler = (e, index) => {
    if (index == 0 && menu?.menuRef?.current) {
      menu.menuRef.current.focus();
      props.setLastActiveItem({ item: e.target.id });
      return;
    }
    if (e.target.previousSibling) {
      e.target.previousSibling.focus();
      let scrollclass = e.target.getAttribute("scrollclass");
      activeElement(e.target.previousSibling, scrollclass);
    }
  };

  const rightHandler = (e) => {
    if (e.target.nextSibling) {
      e.target.nextSibling.focus();
      let scrollclass = e.target.getAttribute("scrollclass");
      activeElement(e.target.nextSibling, scrollclass);
    }
  };

  const popupCallback = (type) => {
    switch (type) {
      case "done":
        exit();
        break;
      case "cancel":
        setExitPopup(false);
        break;
    }
  };

  const inputFocusHandler = (e) => {
    e.stopPropagation();
    if (platform() === "tizen") {
      setTimeout(() => {
        setKeyboardOpen({ open: true });
        setIsKeyboardOpen(true);
      }, 800);
    }
  };

  const inputBlurHandler = (e) => {
    e.stopPropagation();
    if (platform() === "tizen") {
      setKeyboardOpen({ open: false });
      setIsKeyboardOpen(false);
    }
  };

  return (
    <div className="search-page">
      <div className={`search-section ${menu?.mode}`}>
        <div
          className="search-wrapper"
          name="search-wrapper"
          id="search-wrapper"
          tabIndex={0}
          onKeyDown={onSearchKeyDownHandler}
          onClick={onSearchClickHandler}
          // onFocus={onSearchFocusHandler}
          ref={inputWrapperRef}
        >
          <input
            ref={inputRef}
            name="search"
            id="search"
            type="text"
            placeholder="Search"
            value={query}
            onChange={onChangeHandler}
            onFocus={inputFocusHandler}
            onBlur={inputBlurHandler}
          />
        </div>
      </div>
      {listData && listData.length > 0 ? (
        <div
          className="list-section"
          style={{ top: isKeyboardOpen ? "26%" : "15%" }}
        >
          <ListContainer
            keydownHandler={keydownHandler}
            clickHandler={clickHandler}
            focusHandler={focusHandler}
            listData={listData}
            removeBtn={false}
            fref={listItemRef}
            mode={menu?.mode}
          />
        </div>
      ) : null}
      {listData && listData.length == 0 && !loader && query ? (
        <div
          className="error-message"
          tabIndex={0}
          ref={listItemRef}
          onKeyDown={keydownHandler}
          onClick={clickHandler}
        >
          {" "}
          No search results found!!
        </div>
      ) : null}
      {exitPopup ? (
        <Popup
          message={CONSTANTS.MESSAGE.EXIT_MESSAGE}
          cancelBtn={CONSTANTS.MESSAGE.NO}
          okBtn={CONSTANTS.MESSAGE.YES}
          keyDownHandler={popupCallback}
        />
      ) : null}
      {/* {loader ? <Loader /> : null} */}
    </div>
  );
};

const mapStateToProps = (state) => ({
  auth: state.auth,
  menu: state.menu,
  search: state.search,
});

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      showMenu,
      setLastActiveItem,
      setKeyboardOpen,
      setSearchQuery,
    },
    dispatch
  );
};

export default compose(connect(mapStateToProps, mapDispatchToProps))(Search);
