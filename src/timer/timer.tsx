import React from "react";

export default function Timerp()  {
  const [time, setTime] = useState();
  const [start, setStart] = useState();
  console.log("hello");
  
  useEffct(() =>{
   const s = localStorage.get("time");
   if()
   setStart(Date(s));
  },[]);
  
  
  function startTimer(){
    const start = new Date();
    localStorage.setItem("time",start):
  }
  
  
  return (<>timer</>)
    
}