
import React from 'react';
import { TranscriptionContextType } from './TranscriptionProvider';
//import styles
import './Transcription.css';
import { TranscriptionContext } from './TranscriptionProvider';
import LoadSpinner from './LoadSpinner';


const Transcription: React.FC = () => {
    const context : TranscriptionContextType =
        React.useContext(TranscriptionContext)!;

    return (
        <div className="audio-recorder">
            <div className="controls">
                <button className={`btn-start-record ${context.recording ? 'recording' : ''}`} onClick={context.onStartRecordAudio}>{context.recording ? 'Recording...' : 'Start Record Audio'}</button>
                <button className="btn-stop-record" onClick={context.onStopRecordAudio}>Stop Record Audio</button>
                <button className="btn-clear-record" onClick={context.onClearAudio}>Clear Recorded Audio</button>
                <button className="btn-send-audio" onClick={context.onSendAudio}>Send Audio</button>
            </div>
            {context.audioURL && (
                <audio className='audio-player' controls src={context.audioURL}>
                    Your browser does not support the audio element.
                </audio>
            )}
            {context.loading && (
                <div className="loading-spinner">Loading...</div> // Simple text or add a spinner GIF/CSS animation here
            )}
            {context.transcriptionResponse!== null && (
                <div className='response-container'>
                {/* Render the response */}
                {context.transcriptionResponse.transcript?.text}
                </div>
            )}
        </div>
    );
};

export {Transcription};