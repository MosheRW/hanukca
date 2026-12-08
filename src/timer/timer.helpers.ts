import { Event, HDate, HebrewCalendar } from '@hebcal/core';

export const SECOND = 1000;
export const MINUTE = SECOND * 60;
export const HALF_HOUR = MINUTE * 0.5;
export const HOUR = MINUTE * 60;


/**
 * 
 * @param date 
 * @returns number of candles we will light on that evening
 * @bug will 8th day return 8 instead of 0
 */
export function whichDayOfHanuka(date: Date): number {
    const hDate = new HDate(date);
    const evetns = HebrewCalendar.getHolidaysOnDate(hDate, true);

    const event = evetns?.filter((event: Event) => {
        if (event.desc.startsWith('Chanukah')) {
            return event.desc;
        }
    });

    return Array.isArray(event) && event?.length > 0 && (event[0].chanukahDay) ? event[0]?.chanukahDay : 0;
}


export enum TimerStatus {
    OFF,
    ON,
    OVER
}
