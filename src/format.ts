import type { LapTime } from "./types.js";

const getLapTime = (rawLapTimeInSeconds: number): LapTime => {
    const minutes = Math.floor(rawLapTimeInSeconds / 60); 
    const seconds = Math.floor(rawLapTimeInSeconds % 60);
    const milliseconds = Math.round((rawLapTimeInSeconds % 1) * 1000);
    return { minutes, seconds, milliseconds}
}

export const formatLapTime = (rawLapTimeInSeconds: number): string => {
    const lapTime = getLapTime(rawLapTimeInSeconds);
    const minutesFormatted = String(lapTime.minutes).padStart(2, "0");
    const secondsFormatted = String(lapTime.seconds).padStart(2, "0");
    const millisecondsFormatted = String(lapTime.milliseconds).padStart(3, "0");
    return `${minutesFormatted}:${secondsFormatted}.${millisecondsFormatted}`;
}