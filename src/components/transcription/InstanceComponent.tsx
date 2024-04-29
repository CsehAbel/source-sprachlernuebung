import React from "react";
import { TranscriptionContext,TranscriptionResponse } from "./TranscriptionProvider";
import { Transcription } from "./Transcription";
import { TranscriptionContextType } from "./TranscriptionProvider";

const InstanceComponent = () => {
    const { onStartRecordAudio,onStopRecordAudio,onSendAudio,onClearAudio,transcriptionResponse,audioURL} : TranscriptionContextType =
      React.useContext(TranscriptionContext)!;
  
    return (
      <Transcription
        onStartRecordAudio={onStartRecordAudio}
        onStopRecordAudio={onStopRecordAudio}
        onSendAudio={onSendAudio}
        onClearAudio={onClearAudio}
        transcriptionResponse={transcriptionResponse}
        audioURL={audioURL}
      />
    );
  };

  export default InstanceComponent;