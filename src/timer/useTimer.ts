import { useCallback, useEffect, useMemo, useState } from 'react';
import { HALF_HOUR, TimerStatus, whichDayOfHanuka } from './timer.helpers';

const LOCAL_STORAGE_TIME_KEY = 'time';
const LOCAL_STORAGE_CANDLE_DAY_KEY = 'candleOfDay';
interface TimerHook {
    time: number | undefined;
    status: TimerStatus;
    startTimer: () => void;
    stopTimer: () => void;
    initializeTimer: () => void;
}
export default function useTimer(): TimerHook {
    /** The time remaining for the timer */
    const [time, setTime] = useState<number | undefined>();    /** The time when the timer started */
    const [startTime, setStartTime] = useState<number | undefined>();
    /** The candle day when the timer started */
    const [startCandleDay, setStartCandleDay] = useState<number | undefined>();

    // const hanukaDay = useMemo(() => whichDayOfHanuka(new Date()), [(new Date()).getDate()]);


    /**
     * Starts the timer by recording the current time and the corresponding Hanuka day in local storage and state.
     */
    const startTimer = () => {
        const hanukaDay = whichDayOfHanuka(new Date());
        const startTimeDate = new Date();
        const startTimeNumber = startTimeDate.getTime();
        localStorage.setItem(LOCAL_STORAGE_TIME_KEY, startTimeNumber.toString());
        localStorage.setItem(LOCAL_STORAGE_CANDLE_DAY_KEY, hanukaDay.toString());
        setStartTime(startTimeNumber);
        setStartCandleDay(hanukaDay);
    };

    /** Stops the timer by clearing the start time and start candle day from local storage and state. */
    const stopTimer = () => {
        localStorage.removeItem(LOCAL_STORAGE_TIME_KEY);
        localStorage.removeItem(LOCAL_STORAGE_CANDLE_DAY_KEY);
        setStartTime(undefined);
        setStartCandleDay(undefined);
    };

    /** Initializes the timer by stopping any existing timer and starting a new one. */
    const initializeTimer = () => {
        stopTimer();
        startTimer();
    }

    /** Calculates the current status of the timer based on the start time and start candle day. */
    const calculateStatus = useCallback((startTime: number | undefined, startCandleDay: number | undefined): TimerStatus => {
        const hanukaDay = whichDayOfHanuka(new Date());

        /** if the current day is not the same as the start candle day, the timer is off */
        if (hanukaDay !== startCandleDay) return TimerStatus.OFF;
        /** if there is no start time, the timer is off */
        else if (!startTime) return TimerStatus.OFF;
        else if (hanukaDay === startCandleDay && startTime)
            /** if the timer has started and the current time is past the half-hour mark, the timer is over */
            if (Date.now() >= startTime + HALF_HOUR) return TimerStatus.OVER;
            /** if the timer has started and the current time is before the half-hour mark, the timer is on */
            else return TimerStatus.ON;
        else return TimerStatus.OFF;
    }, []);

    /** Calculates the elapsed time since the timer started, capped at half an hour. */
    const calculateTime = (startTime: number | undefined): number => {
        if (!startTime) return 0;
        const start = startTime;
        const now = Date.now();
        const end = startTime + HALF_HOUR;
        const elapsed = now - startTime;
        const remaining = end - now;
        console.log({ start, now, end, elapsed: elapsed / 60000, remaining: remaining / 60000 });

        return remaining < 0 ? 0 : remaining;
        const response = elapsed > HALF_HOUR ? HALF_HOUR : elapsed;
        // console.log({startTime, elapsed, now: Date.now(), response});
        return response;
        // return elapsed > HALF_HOUR ? HALF_HOUR : elapsed;
    };


    const updateTime = useCallback(() => {
        setTime(calculateTime(startTime));
    }, [startTime]);



    const status: TimerStatus = useMemo(() => calculateStatus(startTime, startCandleDay) || TimerStatus.OFF, [startTime, startCandleDay, time, calculateStatus]);

    /** Initializes the timer by checking local storage for existing start time and candle day */
    const initializeTimerHook = useCallback(() => {
        const storedTime = localStorage.getItem(LOCAL_STORAGE_TIME_KEY);
        const storedCandleDay = localStorage.getItem(LOCAL_STORAGE_CANDLE_DAY_KEY);
        if (!(storedTime && storedCandleDay)) {
            localStorage.removeItem(LOCAL_STORAGE_TIME_KEY);
            localStorage.removeItem(LOCAL_STORAGE_CANDLE_DAY_KEY);
            setStartTime(undefined);
            setStartCandleDay(undefined);
        } else if (calculateStatus(Number(storedTime), Number(storedCandleDay)) !== TimerStatus.OFF) {
            setStartTime(Number(storedTime));
            setStartCandleDay(Number(storedCandleDay));
        }
    }, [calculateStatus]);

    useEffect(() => {
        initializeTimerHook();
    }, [initializeTimerHook]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (status === TimerStatus.ON)
            interval = setInterval(() => setTime(calculateTime(startTime)), 1000);
        return () => clearInterval(interval);
    }, [startTime, status, updateTime]);

    return {
        time,
        status,
        startTimer,
        stopTimer,
        initializeTimer
    };
}