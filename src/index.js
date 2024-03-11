import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "./components/App.css"; //durch das Importieren wird es auch angewendet
import reportWebVitals from "./reportWebVitals";
import "bootstrap/dist/css/bootstrap.min.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Root from "./components/router-components/Root";
import TabContainer from "./components/questionAnswer/section/TabContainer.tsx";
import { sectionsBewerbungsgespraech } from "./components/questionAnswer/b_sectionData";
import {
  sectionsZertifikatserneuerung,
  sectionsZertifikatAnwendungsfall,
} from "./components/questionAnswer/z_sectionData";
import {
  sectionT_1,
  sectionT_2,
  sectionT_3,
} from "./components/questionAnswer/t_sectionData";
import { sectionsLinux } from "./components/questionAnswer/linux_sectionData";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    // Gibt es einen Weg, die Kinderobjekte innerhalb des elements zu packen, oder muss man hier die ganze Hierarchie angeben?
    // Es gibt noch ein Beispiel, was ineinander schachtelte Route-Objekte anzeigt, aber die Objekte dann sollten die grundlegenden Eigenschaften path, element, loader, action, lazy definieren und dann jedes element-Eigenschaft von dieser Routes, can contain a functional component that has a return method that renders HTML. Aber diese Route-Objekte können nicht in einer separaten Datei geschrieben werden. Und auch ist wichtig zu betonen, dass die element-Eigenschaften über keine Route-Kinder verfügen können. Die Kinderelemente müssen immer innerhalb eines Route-Objektes angegeben werden.
    children: [
      {
        path: "contact",
        element: <TabContainer id="1" sections={sectionsBewerbungsgespraech} />,
      },
      {
        path: "dashboard",
        element: (
          <TabContainer id="2" sections={sectionsZertifikatserneuerung} />
        ),
        //define loader, in the element use useLoadedData() to access the return value
        //loader:
        //define action,lazy
      },
      {
        path: "Z10e9A9f3",
        element: (
          <TabContainer id="3" sections={sectionsZertifikatAnwendungsfall} />
        ),
        //define loader, in the element use useLoadedData() to access the return value
        //loader:
        //define action,lazy
      },
      {
        path: "sectionT_1",
        element: <TabContainer id="4" sections={sectionT_1} />,
        //define loader, in the element use useLoadedData() to access the return value
        //loader:
        //define action,lazy
      },
      {
        path: "sectionT_2",
        element: <TabContainer id="5" sections={sectionT_2} />,
        //define loader, in the element use useLoadedData() to access the return value
        //loader:
        //define action,lazy
      },
      {
        path: "sectionT_3",
        element: <TabContainer id="6" sections={sectionT_3} />,
        //define loader, in the element use useLoadedData() to access the return value
        //loader:
        //define action,lazy
      },
      {
        path: "sectionLinux",
        element: <TabContainer id="7" sections={sectionsLinux} />,
        //define loader, in the element use useLoadedData() to access the return value
        //loader:
        //define action,lazy
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
