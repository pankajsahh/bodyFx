import React, { memo, useEffect, useState } from "react";
import "./index.scss";
import { useDispatch, useSelector } from "react-redux";
import { TextBox } from "../../components/textBox";
import Loader from "../../components/Loader";
import searchIcon from "../../assets/image/navIcons/search.svg";
import dropDown from "../../assets/image/dropdown.svg";
import { DropDown } from "../../components/dropDown";
import Keyboard from "../../components/keyboard";
import axios from "axios";
import CONSTANTS from "../../utils/constant";
import { noMenuRoute } from "../../App";
import { showMenu } from "../../modules/menu/menu.action";
import { getlocaliseText } from "../../utils/localisation";
import useAllCategories from "./AllCatList";
import { getLanguage } from "../../utils/util";
import { appConfig, getBaseURL } from "../../utils/appConfig";
import CatItemList from "./CatItemList/CatItemList";
let searchTimeout = null;
let url = "";
const Search = (props) => {
  const { api_token } = useSelector((state) => state.auth);
  let [searchTitle, setSearchTitle] = useState("");
  let [searchTag, setSearchTag] = useState("");
  let [searchDescription, setSearchDescription] = useState("");
  let [selectedEdit, setSelectedEdit] = useState("searchTitle");
  let [searchResults, setSearchResults] = useState([]);
  let [loader, setLoader] = useState(false);
  const dispatch = useDispatch();
  const handleKeyPressForDescription = (key) => {
    let finalKey = key;
    if (key === "SPACE") {
      finalKey = " ";
    } else if (key === "BACKSPACE") {
      setSearchDescription((desc) => desc.slice(0, -1));
      return;
    }
    setSearchDescription((desc) => {
      let text = desc + finalKey;
      if (text.length >= 3) {
        featchCurrChange(searchTag, text, searchTitle);
      }
      return text;
    });
  };

  const featchCurrChange = async (sTag, sDesc, sTitle) => {
    setLoader(true);
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
    searchTimeout = setTimeout(async () => {
      const movieResults = await FindMovieResults(sTag, sDesc, sTitle);
      // const seriesResults = await FindSeriesResults(sTag, sDesc, sTitle);
      setSearchResults(movieResults);
      setLoader(false);
    }, 1000);
  };

  const handleKeyPressForTitle = (key) => {
    let finalKey = key;
    if (key === "SPACE") {
      finalKey = " ";
    } else if (key === "BACKSPACE") {
      setSearchTitle((title) => title.slice(0, -1));
      return;
    }
    setSearchTitle((title) => {
      let text = title + finalKey;
      if (text.length >= 3) {
        featchCurrChange(searchTag, searchDescription, text);
      }
      return text;
    });
  };
  const onKeyBoardKeyPress = (key) => {
    if (selectedEdit === "searchDescription") {
      handleKeyPressForDescription(key);
    } else {
      handleKeyPressForTitle(key);
    }
    console.log(key, "keypressed");
  };

  const FindMovieResults = async (sTag, sDesc, sTitle) => {
    try {
      const encodedQuery = encodeURIComponent(sTitle);
      url = `${getBaseURL()}video-list?title=${encodedQuery}&order=desc&orderby=video_created_at&page=0&per_page=30`;
      const response = axios.get(url, {
        headers: { Authorization: `Bearer ${api_token}` },
      });
      console.log(response, "response");
      return response;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const focustOnOneInputClearALL = (selectedItem) => {
    setSelectedEdit(selectedItem);
  };
  const onTagChange = (label) => {
    setSearchTag(label.label);
    featchCurrChange(label.label, searchDescription, searchTitle);
  };
  useEffect(() => {
    if (noMenuRoute.includes(location.pathname)) {
      dispatch(showMenu({ showMenu: false }));
    } else {
      dispatch(showMenu({ showMenu: true }));
    }
    return () => {
      url = "";
    };
  }, []);
  console.log(searchResults, "searchResults");
  return (
    <div className="search-page">
      <div className="PageTitle">
        <div className={`search-section `}>
          <div className="SearchByTitleContainer">
            <TextBox
              focusKey={"SearchByTitle"}
              className="SearchByTitle"
              placeholder={getlocaliseText(
                "SearchPageBytitelText",
                "Search by Title"
              )}
              isFocused={true}
              value={searchTitle}
              onClick={() => {
                focustOnOneInputClearALL("searchTitle");
              }}
              onChange={setSearchTitle}
              isSearchPage={true}
              type="text"
            />
            <img className="searchIcon" src={searchIcon} alt="searchIcon" />
          </div>
        </div>
      </div>
      <div className="MainSerch">
        <div className="keyBoardContainer">
          <Keyboard focusablekey="KEYBOARD" onKeyPress={onKeyBoardKeyPress} />
        </div>
        <div className="SerchContainer">
          <div className="Results">
            {searchResults?.data?.data.length > 0 && (
              <CatItemList
                listUrl={url} // Replace with the actual URL if needed
                isFocused={true} // Adjust logic as needed
                GridHeight={"590px"} // Adjust logic as needed
                pageData={searchResults.data.data}
              />
            )}
            {loader ? <Loader /> : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Search);
