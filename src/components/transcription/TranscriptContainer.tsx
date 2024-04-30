import React from "react";
import {TranscriptionProvider} from "./TranscriptionProvider";
import { Transcription } from "./Transcription";

const TranscriptContainer: React.FC = () => {

  //create a list of 5 elements with React.FC's
  const transcriptComponentList : React.ReactElement[] = [];
  for (let i = 0; i < 5; i++) {
    transcriptComponentList.push(<TranscriptionProvider><Transcription></Transcription></TranscriptionProvider>);
  }
  
  return <div>{transcriptComponentList}</div>;
};

export default TranscriptContainer;