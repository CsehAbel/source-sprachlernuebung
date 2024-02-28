import React from "react";

interface TagsProps{
  tags: string[];
}

const Tags = ({ tags } : TagsProps) => {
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
