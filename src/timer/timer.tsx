import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Container } from './timer.style';
import { HebrewCalendar, HDate, Location, Event, CalOptions } from '@hebcal/core';

export function whichDayOofHanukka(date: Date) {
  const hDate = new HDate(date);
  const evetns = HebrewCalendar.getHolidaysOnDate(hDate, true);

  const event = evetns?.filter((event: Event) => {
    if (event.desc.startsWith('Chanukah')) {
      return event.desc;
    }
  });
  return Array.isArray(event) && event?.length > 0 ? event[0].desc?.split(' ')[1] : 0;
}

const halfHour = 1000 * 60 * 30;

export default function Timerp() {
  const [time, setTime] = useState<number>();
  const [start, setStart] = useState<number>();
  const [isOn, setIsOn] = useState(false);
  const [interval, setIntervalID] = useState<NodeJS.Timeout>();

  useEffect(() => {
    const rawTime = localStorage.getItem('time');
    const candleOfDayRaw = localStorage.getItem('candleOfDay');

    if (rawTime && candleOfDayRaw) {
      const startTime = new Date(Number(rawTime));

      const today = new Date();
      const candleOfDay = candleOfDayRaw ? parseInt(candleOfDayRaw) : whichDayOofHanukka(today);
      // console.log('candleOfDay', candleOfDay,  today.getTime(), startTime.getTime());
      if (
        today.getTime() - startTime.getTime() <= 2 * halfHour &&
        candleOfDay == whichDayOofHanukka(today)
      ) {
        console.log('here2');
        setStart(startTime.getTime());
        setIsOn(true);
      } else {
        localStorage.removeItem('time');
        localStorage.removeItem('candleOfDay');
      }
    }
  }, []);

  function startTimer() {
    const newStart = new Date(new Date().getTime() + 2 * halfHour);
    localStorage.setItem('time', newStart.getTime().toString());
    localStorage.setItem('candleOfDay', whichDayOofHanukka(newStart).toString());
    setStart(newStart.getTime());
    setIsOn(true);
  }

  useEffect(() => {
    if (isOn) {
      let count = start ? (new Date().getTime() - start) / 1000 : 0;

      const intervalId = setInterval(() => {
        count++;

        setTime(count);

        if (count >= 30 * 60) {
          clearInterval(intervalId);
        }
      }, 1000);
      setIntervalID(intervalId);
    } else {
      clearInterval(interval);
    }
  }, [isOn]);

  function parseTimeLeft(timeLeft: number) {
    const totalTime = 30 * 60;
    timeLeft = totalTime - timeLeft;
    const minutes = Math.floor((timeLeft % (60 * 60)) / 60);
    const seconds = Math.floor(timeLeft % 60);

    return `${('0' + minutes).slice(-2)} : ${('0' + seconds).slice(-2)}`;
  }

  function stopTimer() {
    setIsOn(false);
    localStorage.removeItem('time');
    localStorage.removeItem('candleOfDay');
    setTime(0);
  }
  return (
    <Clickable onClick={startTimer} onDoubleClick={stopTimer}>
      <Container>{parseTimeLeft(time ? time : 0)}</Container>
    </Clickable>
  );
}

function Clickable({
  onClick,
  onDoubleClick,
  children,
}: {
  onClick: Function;
  onDoubleClick: Function;
  children: React.ReactNode;
}) {
  const [clickTimeout, setClickTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleClick = useCallback(() => {
    if (clickTimeout) clearTimeout(clickTimeout);

    const timeout = setTimeout(() => {
      onClick();
    }, 200);

    setClickTimeout(timeout);
  }, [clickTimeout, onClick]);

  const handleDoubleClick = useCallback(() => {
    if (clickTimeout) {
      clearTimeout(clickTimeout);
      setClickTimeout(null);
    }

    onDoubleClick();
  }, [clickTimeout, onDoubleClick]);
  const additionalProps = { onClick: handleClick, onDoubleClick: handleDoubleClick };

  return (
    <>{React.isValidElement(children) ? React.cloneElement(children, additionalProps) : children}</>
  );
}
