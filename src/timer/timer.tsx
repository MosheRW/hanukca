import { Clickable } from './clickable';
import { HALF_HOUR, HOUR, MINUTE, SECOND, TimerStatus } from './timer.helpers';
import { Container } from './timer.style';
import useTimer from './useTimer';

export default function TimerComponent() {

  const { time, status, startTimer, stopTimer, initializeTimer } = useTimer();

  function parseTimeLeft(timeLeft: number, status: TimerStatus) {
    const minutes = Math.floor((timeLeft % HOUR) / MINUTE);
    const seconds = Math.floor((timeLeft % MINUTE) / SECOND);

    switch (status) {
      case TimerStatus.OFF:
        return 'להתחיל';
      case TimerStatus.ON:
        return `${('0' + minutes).slice(-2)} : ${('0' + seconds).slice(-2)}`;
      case TimerStatus.OVER:
        return 'הסתיים';
    }
  }

  return (
    <Clickable onClick={startTimer} onDoubleClick={stopTimer}>
      <Container>{parseTimeLeft(time || 0, status)}</Container>
    </Clickable>
  );
}
