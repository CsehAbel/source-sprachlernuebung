import React from 'react';
import { useState } from 'react';
import CollapseButton from './CollapseButton';
import './CollapseButton.css'
import { Card } from 'react-bootstrap';
import './Section.css'
import ComparisonResult from './ComparisonResult'

function Section ({ id,germanText, thaiText, vocabulary }) {
    const [userInput, setUserInput] = React.useState('');
    const [showResult, setShowResult] = useState(false);

    const handleInputChange = (event) => {
        setUserInput(event.target.value);
        // Reset showResult if the input changes
        setShowResult(false);
    };

    const compareTexts = () => {
        // Set showResult to true to display the comparison result
        setShowResult(true);
    };

    return (
      <Card>
        <p className="germanText">{germanText}</p>
        <p className="foreignText">{thaiText}</p>
        <hr />
        <div className="cardVocabulary">
          {vocabulary.map((vocab, index) => (
            // Der Key wird angepasst, um über verschiedene Sections hinwegeindeutig zu sein.
            // Die Verwendung von `${id}-${index}` stellt sicher, dass jeder Key
            // in der Liste einzigartig ist, selbst wenn dieselben Indexwerte in verschiedenen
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
          <ComparisonResult userInput={userInput} germanText={germanText} />
        )}
      </Card>
    );
};

export default Section;
