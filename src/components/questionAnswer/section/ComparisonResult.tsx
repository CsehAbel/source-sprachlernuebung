import React from "react";
import { compare } from "./compare"

interface ComparisonResultProps{
  userInput: string;
  germanText: string;
}

const ComparisonResult = ({ userInput, germanText }: ComparisonResultProps) => {
  function renderComparison() {
    const matches = compare(germanText, userInput);
    const regex = /(\p{Letter}+|[\s:\.,-]+)/gu;
    const tokens: string[] = germanText.match(regex) || [];
    const color1 = "green";
    const color2 = "red";
    return tokens.map((token, index) => {
      const style = {
        color: matches[index] === 1 ? color1 : color2,
        "text-shadow": "1px 1px green",
      };
      const isWord = /\w+/.test(token);
      const isSep = /[\s:\.,-]+/.test(token);
      if (isWord)
        return (
          <span key={index} style={style}>
            {token}
          </span>)
      else if (isSep) {
        return (
          <span key={index} style={style}>
            {token.trim()}
          </span>)
      }
    }) 
  }

  return (
    <div>
      {renderComparison().map((element, index) => (
        <React.Fragment key={index}>{element} </React.Fragment>
      ))}
    </div>
  );
};

export default ComparisonResult;
