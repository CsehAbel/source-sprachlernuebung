import { Button } from "react-bootstrap";
import React from "react";

const Tags = ({ tags }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",

        overflow: "auto",
        //whiteSpace: "nowrap",
        textOverflow: "ellipsis",
      }}
    >
      {tags.join(",  ")}
    </div>
  );
};

export default Tags;
