import React from 'react';
import Section from './Section';

const TabContainer = ({ sections }) => {
    return (
        <div id="content-container">
            {sections.map((section, index) => (
                <Section
                    key={index}
                    germanText={section.germanText}
                    foreignLanguageText={section.foreignLanguageText}
                    vocabulary={section.vocabulary}
                />
            ))}
        </div>
    );
};

export default TabContainer;