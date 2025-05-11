import { useState, useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setAuthInfo, setToken } from "../modules/auth/auth.action";
import { useLocation, useNavigate } from "react-router-dom";
import { noMenuRoute } from "../App";
import { showMenu } from "../modules/menu/menu.action";
import { appConfig } from "../utils/appConfig";
const usePageData = (url) => {
  
  const [pageData, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { api_token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const fetchData = async (Atuhtoken) => {
    if (!url || typeof url !== "string") {
      setData(null);
      setLoading(false);
    return ;
  }
    try {
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${Atuhtoken}`,
        },
      });
      setData(response.data);
    } catch (err) {
      if (err?.response?.status === 401||err?.response==undefined) {
        console.log("Token expired, refreshing...");
        // if(!Atuhtoken){
          localStorage.removeItem(appConfig.siteName+"loginData");
          dispatch(setAuthInfo(null));
          navigate("/auth");
          return;
        // }
       
      } else {
        setError(err);
        console.error("Error fetching home data:", err);
      }
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    if (noMenuRoute.includes(location.pathname)) {
      dispatch(showMenu({ showMenu: false }));
    }else{
      dispatch(showMenu({ showMenu: true }));
    }
    fetchData(api_token);
  }, [url]);

  return { pageData, loading, error };
};

export default usePageData;
