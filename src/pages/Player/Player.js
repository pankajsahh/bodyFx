import React, { useEffect, useRef, useState } from "react";
import { connect, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import VideoPlayer from "../../helpers/VideoPlayer";
import Loader from "../../components/Loader";
import Popup from "../../components/Popup";
import Subtitle from "../../components/Subtitle";
import { setFocus } from "@noriginmedia/norigin-spatial-navigation";
let currentTime = 0
const Player = ({ menu, auth }) => {
  const navigate = useNavigate();
  const [state, setState] = useState({
    isLoader: true,
    networkPopup: false,
    networkMessage: "Please check internet connection.",
    isSkipIntroBtn: false,
    tracks: [],
    selectedLanguage: "",
    popupType: "",
    video_url: menu?.selectedLiveData?.url,
    title: menu?.selectedLiveData?.title,
    subtitlesOn: false,
    showPopup: false,
  });

  const playerRef = useRef();
  const player = useRef(null);
  const duration = useRef(0);

  // Cleanup function
  const cleanupPlayer = () => {
    try {
      if (player.current) {
        // First set the reference to null to prevent further operations
        const currentPlayer = player.current;
        player.current = null;
        currentTime = 0;
        // Then attempt cleanup
        currentPlayer.destroy();
      }
    } catch (error) {
      console.warn("Player cleanup warning:", error);
    }
  };
 

  // Initial setup
  useEffect(() => {
    window.addEventListener("offline", offline);
    return () => {
      window.removeEventListener("offline", offline);
      cleanupPlayer();
    };
  }, []);

  // Handle menu changes
  useEffect(() => {
    const newUrl =
    menu?.selectedLiveData?.url;
      // "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" 
    if (!newUrl) return;

    setState((prev) => ({
      ...prev,
      video_url: newUrl,
      title: menu?.selectedLiveData?.title,
      isLoader: true,
      popupType: "",
    }));

    // Ensure cleanup before creating new player
    cleanupPlayer();

    // Create new player instance
    const setupPlayer = () => {
      try {
        player.current = new VideoPlayer({
          url: newUrl,
          banner: "",
          title: menu?.selectedLiveData?.title || "",
          playerCallback: playerCallback,
          currentTime: currentTime,
          userAgent:"Show_TV"
        });

        player.current.init();
      } catch (error) {
        console.error("Player initialization error:", error);
        setState((prev) => ({
          ...prev,
          popupType: "error",
          isLoader: false,
        }));
      }
    };

    // Small delay to ensure proper cleanup
    const timeoutId = setTimeout(setupPlayer, 100);
    return () => clearTimeout(timeoutId);
  }, [menu?.selectedLiveData]);

  const playerCallback = (type, current, duration) => {
    // Ignore callbacks if player is being cleaned up
    if (!player.current) return;

    switch (type) {
      case "LOADED_METADATA":
        handleLoadedMetadata(duration);
        break;
      case "TIME_UPDATE":
        handleTimeUpdate(current, duration);
        break;
      case "ENDED":
        cleanupPlayer();
        navigate("/home");
        break;
      case "ERROR":
        if (current?.code === 4) {
          setState((prev) => ({
            ...prev,
            popupType: "error",
            isLoader: false,
            networkMessage: "Video could not be loaded. Please try again.",
          }));
        }
        break;
      case "WAITING":
        setState((prev) => ({ ...prev, isLoader: true }));
        break;
      case "networkError":
        handleNetworkError();
        break;
    }
  };

  const handleLoadedMetadata = (dur) => {
    if (!player.current) return;

    duration.current = dur;
    setState((prev) => ({ ...prev, isLoader: false }));

    if (player.current && !player.current.isPaused()) {
      player.current.play();
    }
  };

  const handleTimeUpdate = (current, duration) => {
     if (!player.current || !current || !duration) return;

    currentTime = current;
    updateSeekbar(current, duration);

    if (current >= state.skip_intro_time) {
      setState((prev) => ({ ...prev, isSkipIntroBtn: false }));
    }

    if (
      state.skip_intro_time &&
      current > 2 &&
      current < state.skip_intro_time &&
      !state.isSkipIntroBtn
    ) {
      setState((prev) => ({ ...prev, isSkipIntroBtn: true }));
    }

    // if (currentTime >= lastTime.current + 10) {
    //   // lastTime.current = currentTime.current;
    //   // updateWatchTime();
    // }
  };

  const handleNetworkError = () => {
    if (!player.current) return;

    player.current.pause();
    setState((prev) => ({
      ...prev,
      popupType: "network",
    }));
  };

  const updateSeekbar = (current, duration) => {
    if (!player.current) return;

    const percentage = (current / duration) * 100;
    const seekbarProgress = document.querySelector(".seekbar-progress");
    const currentTimeElement = document.querySelector(".current-time");

    if (seekbarProgress) {
      seekbarProgress.style.width = `${percentage}%`;
    }
    if (currentTimeElement) {
      currentTimeElement.textContent = toHHMMSS(current);
    }
  };

  const offline = () => {
    if (
      state.popupType !== "network" &&
      document.visibilityState === "visible"
    ) {
      if (player.current) player.current.pause();
      setState((prev) => ({
        ...prev,
        popupType: "network",
      }));
    }
  };

  const networkPopupKeyDown = (name) => {
    if (name === "done") {
      if (window.navigator.onLine) {
        setState((prev) => ({ ...prev, popupType: "" }));
        setFocus("MENU")
      }
    } else if (name === "back") {
      cleanupPlayer();
      navigate("/home");
    }
  };

  return (
    <div className="player-container" id="player-container">
      <div className="player-wrapper" id="player-wrapper" ref={playerRef}></div>
      <div className="player-title">{state?.title}</div>

      {state.isSkipIntroBtn && (
        <div className="skip-intro" tabIndex={0}>
          Skip Intro
        </div>
      )}

      {state.popupType && (
        <Popup
          keyDownHandler={networkPopupKeyDown}
          message={state.networkMessage}
          okBtn="Retry"
        />
      )}

      {state.isLoader && <Loader />}

      {state.showPopup && (
        <Subtitle
          textTracks={state.tracks}
          selectedLanguage={state.selectedLanguage}
        />
      )}
    </div>
  );
};

const mapStateToProps = (state) => ({
  menu: state.menu,
  auth: state.auth,
});

export default connect(mapStateToProps)(Player);
