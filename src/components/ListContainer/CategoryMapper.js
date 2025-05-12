import React, { Fragment } from "react";
import List from "../List/List";
import usePageData from "../../helpers/pageApi";
import { appConfig } from "../../utils/appConfig";

const CategoryMapper = ({ categorie, listData, ...props }) => {
  let url = `${appConfig.baseURL}video-list?subcategory_ids=${listData.id}`;
  if (categorie === "live-archive") {
    url = `${appConfig.baseURL}subcategory-list?category_slug=body-fx-live-archive`;
  }
  if (categorie === "program-list") {
    url = `${appConfig.baseURL}v1/program-list `;
  }
  if (categorie === "recent-view-list") {
    url = `${appConfig.baseURL}get-user-video-progress-list?page=1&per_page=10 `;
  }

  const { pageData, loading, error } = usePageData(url);
  if (categorie === "program-list") console.log(pageData);
  console.log(pageData);
  let viewMoreNeeded = false;
  if (pageData?.pagination && pageData.pagination.totalPages > 1) {
    viewMoreNeeded = true;
    pageData.data.push({ title:"view more",url,isViewMorePage:true})
  }
  return (
    <Fragment>
      {pageData && <List listData={pageData?.data} {...props} />}
    </Fragment>
  );
};

export default CategoryMapper;
