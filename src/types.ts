export interface DashData {
    isRaceOn: boolean,
    timestampMS: number,
    bestLap: number,
    lastLap: number,
    currentLap: number,
    currentRaceTime: number
    lapNumber: number,
    racePosition: number,
    trackOrdinal: number
}

export interface Lap {
    lapNumber: number,
    lapTime: string
}

export interface LapTime {
    minutes: number,
    seconds: number,
    milliseconds: number
}