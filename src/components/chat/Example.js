import React, { useState, useEffect, useRef } from 'react';
import { MessageBox, Input, Button } from 'react-chat-elements';
import 'react-chat-elements/dist/main.css';
import AudioRecorder from './AudioRecorder';

// Simulated data
const daten = {
    "Gespräch": {
        "FragenListe": [
          "Welche Symptome haben Sie?",
          "Wie lange haben Sie diese Symptome schon?",
          "Haben Sie weitere Beschwerden?",
          "Gibt es Vorerkrankungen, die wir kennen sollten?"
        ],
        "AntwortenOptionen": {
          "Welche Symptome haben Sie?": ["Kopfschmerzen", "Schwindel", "Übelkeit"],
          "Wie lange haben Sie diese Symptome schon?": ["Ein paar Tage", "Einige Wochen", "Seit heute Morgen"],
          "Haben Sie weitere Beschwerden?": ["Ja, ich fühle mich müde", "Nein, das ist alles", "Manchmal Übelkeit"],
          "Gibt es Vorerkrankungen, die wir kennen sollten?": ["Ja, Bluthochdruck", "Nein, keine", "Ja, Diabetes Typ 2"]
        }
      }
};

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function Example() {
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [gespraechsverlauf, setGespraechsverlauf] = useState({});
    const messagesEndRef = useRef(null);  // Reference to the end of the messages, used for scrolling to the bottom

    const [remainingTime,setRemainingTime] = useState(30)
    //handleReceived will put it to the queue, send will send the audio from the queue
    const [audioQueue,setAudioQueue] = useState({})

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom();
    }, [messages]); // Triggered every time the 'messages' state changes


    // Fetch patient's response (simulate server call)
    const fetchPatientResponse = async (frage) => {
        // Simulate a server response delay
        const response = await new Promise(resolve => {
            setTimeout(() => resolve(frageStellen(frage)), 500);
        });

        const responseMessage = {
            position: 'left',
            type: 'text',
            text: response,
            date: new Date(),
        };

        setMessages(prevMessages => [...prevMessages, responseMessage]);
    };

    // Handle sending message (doctor's question)
    const onSend = () => {
        // if (inputMessage.trim()) {
        //     const questionMessage = {
        //         position: 'right',
        //         type: 'text',
        //         text: inputMessage,
        //         date: new Date(),
        //     };

        //     setMessages(prevMessages => [...prevMessages, questionMessage]);
        //     fetchPatientResponse(inputMessage);
        //     setInputMessage('');
        //}
            let audioRecordings = audioQueue.map((msg,index)=>{
                const audioMessage = {
                    position: 'right',
                    type: 'audio',
                    data: {uri: URL.createObjectURL(msg)},
                    date: new Date(),
    
                };
                return audioMessage
            })
            
            setMessages(prevMessages => [...prevMessages, ...audioRecordings]);
    };

    // Function to handle question and get a random answer
    const frageStellen = (frage) => {
        let antworten = gespraechsverlauf[frage];

        if (antworten && antworten.length === 0) {
            return "Diese Frage wurde bereits beantwortet.";
        }

        if (!antworten) {
            antworten = daten["Gespräch"]["AntwortenOptionen"][frage]?.slice() || [];
        }

        const gewaehlteAntwort = antworten[getRandomInt(0, antworten.length - 1)];
        antworten = antworten.filter(a => a !== gewaehlteAntwort);

        setGespraechsverlauf(prev => ({ ...prev, [frage]: antworten }));
        return gewaehlteAntwort;
    };

    // ToDo: this will replace frageStellen(frage)
    const handleRecordingReceived = async (audioBlob) => {
        // Fügen Sie die neue Audiodatei zur Queue hinzu
        
        const isSilent = await checkIfAudioIsSilent(audioBlob);
        if (!isSilent) {
            setAudioQueue(prevQueue => [...prevQueue,audioBlob])
        }
    }

    // check later with pydub if the recording is silent, no words are spoken
    // const checkIfAudioIsSilent = (audioBlob) => {
    //     return false;
    // }
    const checkIfAudioIsSilent = async (audioBlob) => {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const buffer = await audioBlob.arrayBuffer();
        const audioBuffer = await audioContext.decodeAudioData(buffer);
    
        let sum = 0;
        const data = audioBuffer.getChannelData(0); // Nehmen Sie nur den ersten Kanal
        for (let i = 0; i < data.length; i++) {
            sum += Math.abs(data[i]);
        }
        const average = sum / data.length;
        const threshold = 0.001; // Schwellenwert für Stille, kann angepasst werden
    
        return average < threshold;
    };

    return (
        <div>
            <div style={{ height: '400px', overflow: 'auto' }}>
                {messages.map((msg, index) => (
                    <MessageBox
                        key={index}
                        position={msg.position}
                        type={msg.type}
                        text={msg.text}
                        date={msg.date}
                    />
                ))}
                <div ref={messagesEndRef} />  {/* Invisible element at the end of messages */}
            </div>
            <Input
                placeholder="Stellen Sie eine Frage..."
                value={inputMessage}
                onChange={e => setInputMessage(e.target.value)}
                rightButtons={[
                    <Button
                        color='white'
                        backgroundColor='black'
                        text='Senden'
                        onClick={onSend}
                    />,
                    <AudioRecorder
                        onAudioRecorded={handleRecordingReceived}
                        remainingTime={remainingTime}
                        setRemainingTime={setRemainingTime}
                    />]
                }
            />
            <div>{remainingTime}</div>
        </div>
    );
}

export default Example;
