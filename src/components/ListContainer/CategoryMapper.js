import React, { Fragment } from "react";
import List from "../List/List";

const CategoryMapper = ({ categorie, ...props }) => {
  return (
    <Fragment>
      <List {...props} />
    </Fragment>
  );
};

export default CategoryMapper;
