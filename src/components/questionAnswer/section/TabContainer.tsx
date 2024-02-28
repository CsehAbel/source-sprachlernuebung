import React from "react";
import Section from "./Section";
import { SentenceObject, VocabularyItem, PosTag } from "../types.ts"
import { useState } from "react";

const TabContainer = ({ id, sections }) => {
  //switch what is displayed inside the Card inside Section, switch from targetLanguage to keywords and back
  const [hintSwitch, setHintSwitch] = useState(true);
  
  function isVocabularyItem(obj: any): obj is VocabularyItem {
    return obj && typeof obj.s === 'string' && typeof obj.t === 'string' && typeof obj.pos === 'string';
  }

  function isSentenceObject(obj: any): obj is SentenceObject {
    return obj 
        && typeof obj.s === 'string' 
        && typeof obj.t === 'string' 
        && Array.isArray(obj.vocabulary) 
        && obj.vocabulary.every(isVocabularyItem)
        && Array.isArray(obj.tags)
        && obj.tags.every(tag => typeof tag === 'string');
  }

  return (
    <div id="content-container">
      {sections.map((section, index) => {
        if (isSentenceObject(section)) {
          return (
            <Section
              key={`${id}-${index}`}
              id={`${id}-${index}`}
              germanText={section.s}
              thaiText={section.t}
              vocabulary={section.vocabulary}
              tags={section.tags}
              hintSwitch={hintSwitch}
              setHintSwitch={setHintSwitch}
            />
          );
        } else {
          throw TypeError(`${section.s}Section doesn't conform to the interface in type.ts`)
        }
        
      })}
    </div>
  );
};

export default TabContainer;
