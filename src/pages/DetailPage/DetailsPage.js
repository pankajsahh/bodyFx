import React, { useEffect, useState } from "react";
import "./index.scss";
import Loader from "../../components/Loader";
import placeholder from "../../assets/image/placeholder.png";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { FocusableButton } from "../../components/button";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { noMenuRoute } from "../../App";
import { showMenu } from "../../modules/menu/menu.action";
import { appConfig } from "../../utils/appConfig";
import usePageData from "../../helpers/pageApi";
import CatItemList from "./CatItemList/CatItemList";

const DetailsPage = () => {
  const { ref, focusKey } = useFocusable({
    trackChildren: true,
    saveLastFocusedChild: true,
  });
  const location = useLocation();
  const contentItem = location?.state?.videoData || {};
  const isViewMore = contentItem?.isViewMorePage || false;
  const page = 1; // assuming pageIndex = 1 by default
  let url = "";

  if (isViewMore) {
    url = contentItem?.url;
  } else if (contentItem?.content_id) {
    url = `${appConfig.baseURL}video-detail?id=${contentItem.content_id}`;
  } else if (contentItem?.program_image && contentItem?.is_parent_program) {
    url = `${appConfig.baseURL}v1/program-list?parent_program_id=${
      contentItem.program_id ? contentItem.program_id : contentItem.id
    }&per_page=18&page=${page}`;
  } else if (contentItem?.program_image || contentItem?.program_id) {
    url = `${appConfig.baseURL}v1/program-detail?id=${
      contentItem.program_id ? contentItem.program_id : contentItem.id
    }&days_per_page=4&per_page=18&page=${page}`;
  } else if (contentItem?.category_id) {
    url = `${appConfig.baseURL}video-list?subcategory_ids=${contentItem.id}&order=desc&orderby=video_created_at&page=${page}&per_page=18`;
  } else if (contentItem?.programViewMore && contentItem?.isArchiveDetail) {
    url = `${appConfig.baseURL}subcategory-list?category_slug=body-fx-live-archive&per_page=18&page=${page}`;
  } else if (contentItem?.programViewMore) {
    url = `${appConfig.baseURL}v1/program-list?per_page=18&page=${page}`;
  } else {
    console.log(url, "url not found", contentItem);
  }
  const { pageData, loading, error } = usePageData(url);

  // Fetch video data (metadata) by video ID

  console.log(pageData, "pageData final");
  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className="movie-details-page">
        {loading ? (
          <Loader />
        ) : (
          <>
            {pageData && pageData?.program_data && (
              <ProgramPage pageData={pageData.program_data} />
            )}

            {pageData &&
              pageData?.program_video &&
              pageData?.program_video?.length > 0 && (
                <CatItemList
                  listUrl={url}
                  isFocused={false}
                  GridHeight={"330px"}
                  pageData={pageData?.program_video}
                />
              )}

            {!isViewMore &&
              !contentItem?.is_parent_program &&
              contentItem &&
              !pageData?.program_data && <ProgramPage pageData={contentItem} />}
            {pageData && pageData?.data && pageData?.data?.length > 0 && (
              <CatItemList
                listUrl={url}
                isFocused={true ? true : false}
                GridHeight={
                  isViewMore || contentItem?.is_parent_program
                    ? "660px"
                    : "330px"
                }
                pageData={pageData?.data}
              />
            )}
          </>
        )}
      </div>
    </FocusContext.Provider>
  );
};

const ProgramPage = ({ pageData }) => {
  pageData = pageData?.video?.[0] || pageData;
  const navigate = useNavigate();
  const [bookMarked, setBookmarked] = useState(pageData?.is_bookmark);
  let ContentMetadata = [];
  const userAutherisedToPlay = () => {
    return true; // Add actual logic if needed
  };
  const auth = useSelector((state) => state.auth);
  async function fetchVideoData() {
    let videoId = pageData?.id || pageData?.video_id;
    try {
      // Example endpoint, adapt as needed:
      const response = await axios.get(
        `${appConfig.baseURL}video-detail?id=${videoId}`,
        {
          headers: {
            Authorization: `Bearer ${auth?.api_token}`,
          },
        }
      );
      // The result will have fields such as title, description, etc.
      let data = response.data || response; // Adjust the return path per your API's structure
      navigate("/player", {
        state: {
          playerData: data,
        },
      });
    } catch (error) {
      console.error("Failed to fetch video data:", error);
      return null;
    }
  }
  const likedSeries = async () => {
    let data = new FormData();
    if (pageData?.type == "video") {
      data.append("video_id", pageData?.id);
    } else {
      data.append("program_id", pageData?.id);
    }
    const url =
      pageData?.type == "video"
        ? `${appConfig.baseURL}set-bookmark-video`
        : `${appConfig.baseURL}set-bookmark-program`;

    try {
      const response = await axios.post(url, data, {
        headers: {
          Authorization: `Bearer ${auth.api_token}`,
        },
      });
      if (response.status == 200) {
        setBookmarked(!bookMarked);
      }
    } catch (error) {
      console.error("Watchlist error:", error);
    }
  };
  console.log(pageData, "programData");

  return (
    <div className="movie-details-container">
      <div className="Information">
        <div className="basicInfo">
          <div className="header">
            <div className="title">{pageData?.title}</div>
            <div
              className="description"
              dangerouslySetInnerHTML={{ __html: pageData?.description }}
            ></div>
            <div className="subtitle">
              {ContentMetadata.map((item, index) => (
                <span key={index}>
                  {index !== 0 && " | "}
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="buttonsContainer">
            {pageData.trayItemType != "level" && (
              <>
                <FocusableButton
                  isFocused={true}
                  className="programPageWatchBtn"
                  focusKey="watchNow"
                  onClick={fetchVideoData}
                >
                  {userAutherisedToPlay() ? "Start Watching" : "Subscribe Now"}
                </FocusableButton>

                {(bookMarked == 0 || bookMarked == 1) && (
                  <FocusableButton
                    isFocused={false}
                    className={`programPageLikeBtn ${bookMarked ? "" : ""}`}
                    focusKey="LikeBtn"
                    onClick={likedSeries}
                  >
                    {bookMarked ? " In My List" : "Add to Bookmark"}
                  </FocusableButton>
                )}
              </>
            )}
          </div>
        </div>
        <div className="imdbInfo">
          <div className="Poster">
            <img
            width={450}
            height={253}
              src={
                pageData?.program_image ||
                pageData?.thumbnail_medium ||
                pageData?.subcategory_image ||
                pageData?.subcategory_tv_app_image ||
                placeholder
              }
              alt="imdb"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;
