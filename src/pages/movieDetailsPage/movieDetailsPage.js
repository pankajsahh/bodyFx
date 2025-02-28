import React, { Fragment, useCallback, useEffect, useState } from "react";
import "./index.scss";
import Loader from "../../components/Loader";
import CONSTANTS from "../../utils/constant";
import placeholder from "../../assets/image/placeholder.svg";
import loveIcon from "../../assets/image/navIcons/love.svg";
import usePageData from "../../helpers/pageApi";
import List from "../../components/List";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { formatTimeHHMM, oldESscrollTo } from "../../utils/util";
import { FocusableButton } from "../../components/button";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";

const MovieDetailsPage = () => {
  const { ref, focusKey } = useFocusable({
    focusable: false,
    trackChildren: true,
    saveLastFocusedChild: true,
  });
  let location = useLocation();
  const { token } = useSelector((state) => state.auth);
  const { pageData, loading, error } = usePageData(
    `${CONSTANTS.BASE_URL}/movie/id/${location?.state?.id}`
  );
  
  const youMayLike = usePageData(
    `${CONSTANTS.BASE_URL}/movie/recommended`
  );
console.log(youMayLike,"uyo");
  const [islikedSeries, setLikedSeries] = useState(false);
  const navigate = useNavigate();
  let watchPercentage =
    isNaN(1000) || isNaN(pageData?.duration) || pageData?.duration === 0
      ? 0
      : 1000 / pageData?.duration;
  watchPercentage = Math.min(Math.max(watchPercentage, 0), 1);
  let listData = Array.from({ length: 10 }, (_, index) => ({
    id: index + 1,
    code_id: 8847 + index,
    video_id: 222 + index,
    seconds: 232,
    done: 0,
    created_at: "2025-01-04T17:01:41.000000Z",
    updated_at: "2025-01-04T17:01:41.000000Z",
    movie: {
      id: 222 + index,
      user_id: 1,
      video_category_id: 0,
      title: `Dolphin Tale 2 (2014) - Part ${index + 1}`,
      type: "file",
      access: "guest",
      details:
        "<p>The team of people who saved Winter's life reassemble in the wake of her surrogate mother's passing in order to find her a companion so she can remain at the Clearwater Marine Hospital.</p>",
      description:
        "The team of people who saved Winter's life reassemble in the wake of her surrogate mother's passing in order to find her a companion so she can remain at the Clearwater Marine Hospital.",
      active: true,
      featured: false,
      duration: 6420,
      views: 756,
      image:
        "April2018/MV5BMjE4NDE3OTE4OF5BMl5BanBnXkFtZTgwOTM0MjA1MjE@._V1_SY1000_CR0,0,1312,1000_AL_.jpg",
      poster_image:
        "April2018/MV5BMjA5NzE4ODQwMV5BMl5BanBnXkFtZTgwMTc4OTA5MTE@._V1_SY1000_CR0,0,675,1000_AL_.jpg",
      embed_code: "",
      mp4_url:
        "http://watch.showtv.ps:80/vod/_definst_/smil:Dolphin_Tale_2_2014.mp4/Dolphin_Tale_2_2014.mp4.smil/playlist.m3u8",
      paltel_url: "",
      webm_url: "",
      ogg_url: "",
      trailer_url: "https://www.youtube.com/watch?v=j-Ao2SNJsWM",
      rating: "6.4",
      content_rating: "PG",
      created_at: "2018-04-03T07:06:09.000000Z",
      updated_at: "2018-06-09T16:01:42.000000Z",
    },
  }));
  const onRowFocus = useCallback(
    ({ y, height }, trayIndex) => {
      oldESscrollTo(ref.current, 0, y);
    },
    [ref]
  );

  const likedSeries = async () => {
    if (!islikedSeries) {
      try {
        const response = await axios.post(
          `${CONSTANTS.BASE_URL}/favorites/movie`,
          { video_id: location?.state?.id },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (response.data.status) {
          setLikedSeries(true);
        }
      } catch (error) {
        console.error(error);
      }
    } else {
      try {
        let config = {
          method: "DELETE",
          maxBodyLength: Infinity,
          url: `${CONSTANTS.BASE_URL}/favorites/movie?video_id=${location?.state?.id}`,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const response = await axios.request(config);
        if (response.data.status) {
          setLikedSeries(false);
        }
        console.log(response.data.status);
      } catch (error) {
        console.error(error);
      }
    }
  };
  useEffect(() => {
    if (pageData?.is_favorite) {
      setLikedSeries(true);
    }else{
      setLikedSeries(false);
    }
  }, [pageData]);
  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className="movie-details-page">
        <div className="movie-details-container">
          <div className="imageCover">
            <img
              width={248}
              height={360}
              src={pageData?.imagePath || placeholder}
              onError={(e) => {
                e.target.onerror = null; // prevents looping
                e.target.src = placeholder;
              }}
              alt="..."
            />
            <div
              style={{ width: 248 * watchPercentage + "px" }}
              className="resumeTimeLine"
            ></div>
          </div>
          <div className="Information">
            <div className="basicInfo">
              <div style={{ height: "72px" }} className="title">
                {pageData?.title}
                <div className="subtitle">
                  {" "}
                  {formatTimeHHMM(pageData?.duration)} | {pageData?.category} |{" "}
                  {pageData?.contentRating}
                </div>
              </div>

              <div className="description">{pageData?.description}</div>
              <div className="buttonsContainer">
                <FocusableButton
                  isFocused={true}
                  className={`watchNowBtn`}
                  focusKey={"watchNow"}
                  onClick={() => {
                    // set player data
                    navigate("/player", {
                      state: {
                        playerType: "movie",
                        playerData: pageData,
                      },
                    });
                  }}
                >
                  Watch Now &nbsp;{" "}
                  {
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-play"
                      viewBox="0 0 16 16"
                    >
                      <path d="M10.804 8 5 4.633v6.734zm.792-.696a.802.802 0 0 1 0 1.392l-6.363 3.692C4.713 12.69 4 12.345 4 11.692V4.308c0-.653.713-.998 1.233-.696z" />
                    </svg>
                  }{" "}
                </FocusableButton>
                <FocusableButton
                  isFocused={false}
                  className={`LikeBtn ${islikedSeries ? "Liked" : ""}`}
                  focusKey={"LikeBtn"}
                  onClick={likedSeries}
                >
                  <img src={loveIcon} alt="loveIcon" />
                </FocusableButton>
              </div>
            </div>
            <div className="imdbInfo">
              <div style={{ height: "72px" }} className="imdbRating">
                {" "}
                <span className="imdblogo">IMDb</span> {pageData?.rating}
              </div>
              <div className="translatedDescription">
                {/* {pageData?.description} */}
              </div>
              <div style={{ height: "71px" }} className=""></div>
            </div>
          </div>
        </div>
        <div className="you-may-like-container">
          <List
            trayClassName="you-may-like-list"
            trayName={"You may also like"}
            listData={listData}
            focusHandler={onRowFocus}
            isFocused={false}
            trayItemType="YouMayLike"
          />
        </div>

        {loading && <Loader />}
      </div>
    </FocusContext.Provider>
  );
};

export default MovieDetailsPage;
