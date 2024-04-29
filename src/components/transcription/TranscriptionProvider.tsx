import React, { FC, createContext, useState, useRef, useEffect } from 'react';
import{ Transcription }from './Transcription';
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

    const [audioUrl, setAudioUrl] = useState<string | null>(null);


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
    };

    const onStopRecordAudio = () => {
      mediaRecorderRef.current?.stop();
    };

    const onClearAudio = () => {
      setAudioChunks([]);
    };

    const onSendAudio = () => {
      const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
      blobToArray(audioBlob).then(byteArray => {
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
        })
        .catch((error) => {
          console.error('Error during transcription:', error);
          setTranscriptionResponse({ error: 'Failed to transcribe audio.' });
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
          transcriptionResponse,
          audioURL: audioUrl,
        }}
      >
        {children}
      </TranscriptionContext.Provider>
    );
};

export { TranscriptionProvider, TranscriptionContext, TranscriptionResponse, TranscriptionContextType };
