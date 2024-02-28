import React, { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import CollapseButton from "./CollapseButton"
import "./CollapseButton.css";
import { Card } from "react-bootstrap";
import "./Section.css";
import ComparisonResult from "./ComparisonResult"
import Tags from "./Tags";
import {SentenceObject } from "../types";

// Definition des Interfaces für die Props der Section-Komponente
interface SectionProps extends SentenceObject {
  id: string; // Angenommen, id ist vom Typ string
  hintSwitch: boolean;
  setHintSwitch: Dispatch<SetStateAction<boolean>>;
}

interface HintProps {
  hintSwitch: boolean;
  t: string;
  tags: string[];
}

function Section({ id, s, t, vocabulary, tags, hintSwitch, setHintSwitch } : SectionProps) {
  const [userInput, setUserInput] = React.useState("");
  const [showResult, setShowResult] = useState(false);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(event.target.value);
    // Reset showResult if the input changes
    setShowResult(false);
  };

  const compareTexts = () => {
    // Set showResult to true to display the comparison result
    setShowResult(true);
  };

  function Hint({ hintSwitch, t, tags } : HintProps) {
    if (hintSwitch) {
      return <p className="foreignText">{t}</p>;
    } else {
      return <Tags tags={tags} />;
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <Card style={{ flexGrow: 1 }}>
        <div className="hint">
          <button onClick={() => setHintSwitch(!hintSwitch)}>⇆</button>
          <Hint hintSwitch={hintSwitch} t={t} tags={tags} />
        </div>
        <hr />
        <div></div>
        <div className="cardVocabulary">
          {vocabulary.map((vocab, index) => (
            // Der Key wird angepasst, um über verschiedene Sections hinwegeindeutig zu sein.
            // Die Verwendung von `${id}-${index}` stellt sicher, dass jeder Key
            // in der Liste einzigartig ist,selbst wenn dieselben Indexwerte in verschiedenen
            // Sections verwendet werden.Dies ist wichtig für die korrekte Verwaltung
            // des Zustands und Verhalten der Liste durch React.
            <CollapseButton
              key={`${id}-${index}`}
              vocab={vocab}
              index={`${id}-${index}`}
            />
          ))}
        </div>
        <input
          type="text"
          value={userInput}
          onChange={handleInputChange}
          className="form-control"
          placeholder="Trage hier deine Antwort ein"
        />
        <button onClick={compareTexts}>Vergleichen</button>
        {showResult && (
          <ComparisonResult userInput={userInput} germanText={s} />
        )}
      </Card>
    </div>
  );
}

export default Section;
