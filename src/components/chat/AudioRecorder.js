import React, { useState, useEffect, useRef } from 'react';
import { MessageBox, Input, Button } from 'react-chat-elements';
import 'react-chat-elements/dist/main.css';

function AudioRecorder({handleAudioReceived,remainingTime,setRemainingTime}){
    const mediaRecorder = useRef(null)

    async function startRecording(){
        const stream = await navigator.mediaDevices.getUserMedia({audio: true});
        mediaRecorder.current = new MediaRecorder(stream);
        mediaRecorder.current.ondataavailable = (e) => {
            if(handleAudioReceived){
               handleAudioReceived(e.data) 
            }
            
        };
        // timeslice parameter löst ondataavailable aus in regelmäßigen Abstände
        mediaRecorder.current.start(15000)
        // setTimeout() wurde durch setInterval() ersetzt um auch ´remainingTime´ runter zu zählen
        // setTimeout(()=>{
        //     if(recording){
        //         stopRecording()
        //     }
        // },30000);

        //Timer zum Aktualisieren der verbleibenden Zeit
        let timer = setInterval(()=>{
            if(isRecording()){
                setRemainingTime((prevTime) => {
                    if(prevTime<=1){
                        stopRecording();
                        clearInterval(timer)
                        return 0
                    }
                    return prevTime-1;
                })
            }
        },1000)
    };

    const isRecording = () => {
       return mediaRecorder.current && mediaRecorder.current.state == 'recording'
    }

    const stopRecording = () => {
        mediaRecorder.current.stop();
        setRemainingTime=30;
    };

    return (
        <div>
            {/* another option is: onClick={(e)=>stopRecording(e)} */}
            {(isRecording())?<div><button onClick={stopRecording}>Stop Recording</button></div>:<div><button onClick={startRecording}>Start Recording</button></div>}
        </div>
    );
}

export default AudioRecorder;