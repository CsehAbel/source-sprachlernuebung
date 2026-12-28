import './App.css';
import React, { useState } from 'react';
import { Nav } from 'react-bootstrap';
import TabContainer from './questionAnswer/section/TabContainer';
import * as foreignText from './questionAnswer/sectionData';
import Example from './chat/Example'

const App = () => {
    const [activeKey, setActiveKey] = useState('tab1');

    const handleSelect = (selectedKey) => {
        setActiveKey(selectedKey);
    };

    return (
        <>
            <Nav variant="tabs" activeKey={activeKey} onSelect={handleSelect}>
                <Nav.Item>
                    <Nav.Link eventKey="tab1">Tab 1</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab2">Tab 2</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab11">Tab 3</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab12">Tab 4</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab13">Tab 5</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab14">Tab 6</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab3">Tab 1</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab4">Tab 2</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab5">Tab 3</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab6">Tab 4</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab7">Tab 5</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab8">Tab 6</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey="tab10">Tab 1</Nav.Link>
                </Nav.Item>
            </Nav>

            {activeKey === 'tab1' && <TabContainer sections={foreignText.horrorderfruehen1} />}
            {activeKey === 'tab2' && <TabContainer sections={foreignText.horrorderfruehen2} />}
            {activeKey === 'tab3' && <TabContainer sections={foreignText.thelongcontext1} />}
            {activeKey === 'tab4' && <TabContainer sections={foreignText.thelongcontext2} />}
            {activeKey === 'tab5' && <TabContainer sections={foreignText.thelongcontext3} />}
            {activeKey === 'tab6' && <TabContainer sections={foreignText.thelongcontext4} />}
            {activeKey === 'tab7' && <TabContainer sections={foreignText.thelongcontext5} />}
            {activeKey === 'tab8' && <TabContainer sections={foreignText.thelongcontext6} />}
            {activeKey === 'tab10' && <Example/>}
            {activeKey === 'tab11' && <TabContainer sections={foreignText.horrorderfruehen3} />}
            {activeKey === 'tab12' && <TabContainer sections={foreignText.horrorderfruehen4} />}
            {activeKey === 'tab13' && <TabContainer sections={foreignText.horrorderfruehen5} />}
            {activeKey === 'tab14' && <TabContainer sections={foreignText.horrorderfruehen6} />}
        </>
    );
};

export default App;
