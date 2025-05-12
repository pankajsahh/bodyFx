import React, { use, useEffect, useState } from "react";
import axios from "axios";

import "./index.scss";
import { appConfig } from "../../utils/appConfig";
import CatItemList from "../DetailPage/CatItemList/CatItemList";
import { useSelector } from "react-redux";

const MyAccount = () => {
  const [pageData, setPageData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  let url = `${appConfig.baseURL}get-bookmark-list?per_page=12&page=1`;
  const {api_token} = useSelector((state) => state.auth);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(url,{
        headers: {
          Authorization: `Bearer ${api_token}`,
        },
      }); // Replace with your API endpoint
        setPageData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

 

  return (
    pageData && pageData.data && pageData.data.length > 0 && (
      <CatItemList
        listUrl={url} // Replace with the actual URL if needed
        isFocused={true} // Adjust logic as needed
        GridHeight={"660px"} // Adjust logic as needed
        pageData={pageData.data}
      />
    )
  );
};

export default MyAccount;