import React, { FC, createContext, useState, useRef, useEffect } from 'react';
import blobToArray  from './util'

interface WordDetail {
  word: string;
  start: number;
  end: number;
}

interface TranscriptionResponseSuccess {
  text: string;
  word_count: number;
  words: WordDetail[];
  vtt: string;
}

interface TranscriptionResponse {
  // Define the shape of your transcription response
  transcript?: TranscriptionResponseSuccess;
  error?: string;
}

interface TranscriptionContextType {
  onStartRecordAudio: () => void;
  onStopRecordAudio: () => void;
  onSendAudio: () => void;
  onClearAudio: () => void;
  recording: boolean;
  loading: boolean;
  transcriptionResponse: TranscriptionResponse | null;
  audioURL: string | null;
}

//export const TranscriptionContext = createContext<TranscriptionContextType  | null>(null);
const TranscriptionContext = createContext<TranscriptionContextType | undefined>(undefined);

interface TranscriptionProviderProps {
    children: React.ReactNode;
  }

const TranscriptionProvider: FC<TranscriptionProviderProps> = ({ children }) => {
    
    const [transcriptionResponse, setTranscriptionResponse] = useState<TranscriptionResponse | null>(null);
    const [audioChunks, setAudioChunks] = useState<BlobPart[]>([]);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const [recording, setRecording] = useState(false);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false); // New state for loading spinner


    useEffect(() => {
      // Only create a new blob URL when recording is stopped and there are audio chunks
      if (audioChunks.length > 0 && mediaRecorderRef.current?.state === 'inactive') {
          const blob = new Blob(audioChunks, { type: 'audio/wav' });
          const url = URL.createObjectURL(blob);
          setAudioUrl(url);

          // Clean up the blob URL when it's no longer needed
          return () => {
              URL.revokeObjectURL(url);
          };
      }
    }, [audioChunks, mediaRecorderRef.current?.state]); 


    // These functions need to match the TranscriptionContextType
    const onStartRecordAudio = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            setAudioChunks((currentChunks) => [...currentChunks, event.data]);
          }
        };
        mediaRecorder.start();
      } catch (error) {
        console.error('Error accessing microphone:', error);
      }
      setRecording(true);
    };

    const onStopRecordAudio = () => {
      // Stop the MediaRecorder
      mediaRecorderRef.current?.stop();
      // Stop the MediaStream tracks
      const stream = mediaRecorderRef.current?.stream;
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      setRecording(false);
    };

    const onClearAudio = () => {
      setAudioChunks([]);
      setAudioUrl(null);
      setTranscriptionResponse(null);
    };

    const onSendAudio = async () => {
      setLoading(true); // Show loading spinner
      const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
      await blobToArray(audioBlob).then(byteArray => {
        // Now you can use this byteArray to send in a POST request or other operations
        const transcriptionEndpoint = 'https://speech-recognition-winter-bush-c044.abel-7910.workers.dev/';
        fetch(transcriptionEndpoint, {
          method: 'POST',
          body: byteArray.buffer,
          mode: 'cors',
          headers: {
            'Content-Type': 'application/octet-stream',
          },
        })
        .then((response) => response.json())
        .then((data) => {
          setTranscriptionResponse({transcript: data});
          setLoading(false); // Hide loading spinner
        })
        .catch((error) => {
          console.error('Error during transcription:', error);
          setTranscriptionResponse({ error: 'Failed to transcribe audio.' });
          setLoading(false); // Hide loading spinner
        });
      }).catch(error => {
          console.error(error);
      });
      
    };

    return (
      <TranscriptionContext.Provider
        value={{
          onStartRecordAudio,
          onStopRecordAudio,
          onSendAudio,
          onClearAudio,
          recording,
          loading,
          transcriptionResponse,
          audioURL: audioUrl,
        }}
      >
        {children}
      </TranscriptionContext.Provider>
    );
};

export { TranscriptionProvider, TranscriptionContext, TranscriptionResponse, TranscriptionContextType };
