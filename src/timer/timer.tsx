import React, { useEffect, useState } from "react";

export default function Timerp() {
  const [time, setTime] = useState<number>();
  const [start, setStart] = useState<number>();
  console.log("hello");

  useEffect(() => {
    const s = localStorage.get("time");

    if (s) {
      const sTime = new Date(s).getTime();
      setStart(sTime);
    }
  }, []);


  function startTimer() {
    const newStart = new Date();
    localStorage.setItem("time", newStart.getTime().toString());
    setStart(newStart.getTime());
  };

  useEffect(() => {
    if (start) {
      const interval = setInterval(() => {
        const now = new Date().getTime();
        const distance = start - now;
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        // setTime(days + " days " + hours + " hours " + minutes + " minutes " + seconds + " seconds");
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [start])


  function parseTimeLeft(timeLeft: number) {
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    return `${minutes} : ${seconds}`;
    return `${days} days ${hours} hours ${minutes} minutes ${seconds} seconds`;
  }

  return (<>time left {parseTimeLeft(time ? time : 0)}</>)

}