import React from 'react';
import Section from './Section';

const TabContainer = ({ id,sections }) => {
    return (
      <div id="content-container">
        {sections.map((section, index) => (
          <Section
            key={`${id}-${index}`}
            id={`${id}-${index}`}
            germanText={section.s}
            thaiText={section.t}
            vocabulary={section.vocabulary}
          />
        ))}
      </div>
    );
};

export default TabContainer;