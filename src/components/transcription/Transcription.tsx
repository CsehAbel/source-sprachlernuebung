
import React, { FC, useEffect, useState } from 'react';
import { TranscriptionContextType } from './TranscriptionProvider';


const Transcription: FC<TranscriptionContextType> = ({ onStartRecordAudio,onStopRecordAudio,onSendAudio,onClearAudio, transcriptionResponse, audioURL}) => {

  return (
    <div>
      <button onClick={onStartRecordAudio}>Start Record Audio</button>
      <button onClick={onStopRecordAudio}>Stop Record Audio</button>
      <button onClick={onClearAudio}>Clear Recorded Audio</button>
      <button onClick={onSendAudio}>Send Audio</button>
      {transcriptionResponse!== null && (
        <div>
          {/* Render the response */}
          {transcriptionResponse.transcript?.text}
        </div>
      )}
      {audioURL && (
                <audio controls src={audioURL}>
                    Your browser does not support the audio element.
                </audio>
            )}
    </div>
  );
};

export {Transcription};