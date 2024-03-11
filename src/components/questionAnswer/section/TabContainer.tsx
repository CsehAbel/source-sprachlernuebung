import React from "react";
import Section from "./Section";
import { SentenceObject, VocabularyItem} from "../types"
import { useState } from "react";

interface TabContainerProps {
  id: number;
  sections: SentenceObject[];
}


const TabContainer = ({ id, sections } : TabContainerProps) => {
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
        && obj.tags.every((tag: any) => typeof tag === 'string');
  }

  return (
    <div id="content-container">
      {sections.map((section:SentenceObject, index) => {
        if (isSentenceObject(section)) {
          return (
            <Section
              key={`${id}-${index}`}
              id={`${id}-${index}`}
              s={section.s}
              t={section.t}
              vocabulary={section.vocabulary}
              tags={section.tags}
              hintSwitch={hintSwitch}
              setHintSwitch={setHintSwitch}
            />
          );
        } else {
          throw TypeError(`${JSON.stringify(section)}Section doesn't conform to the SentenceObject interface in type.ts`)
        }
        
      })}
    </div>
  );
};

export default TabContainer;
