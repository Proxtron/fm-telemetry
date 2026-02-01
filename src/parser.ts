import type { DashData } from "./types.js";

export const parse = (msg: Buffer): DashData => {
    let offset = 0;
    const isRaceOn = msg.readInt32LE(offset); offset += 4;
    const timestampMS = msg.readUint32LE(offset); offset += 280;
    const bestLap = msg.readFloatLE(offset); offset += 4;
    const lastLap = msg.readFloatLE(offset); offset += 4;
    const currentLap = msg.readFloatLE(offset); offset += 4;
    const currentRaceTime = msg.readFloatLE(offset); offset += 4;
    const lapNumber = msg.readUInt16LE(offset); offset += 2;
    const racePosition = msg.readUInt8(offset); offset += 25;
    const trackOrdinal = msg.readInt32LE(offset);

    if(isRaceOn !== 0 && isRaceOn !== 1) {
        throw new Error(`Invalid isRaceOn value: ${isRaceOn}. Expected 0 or 1`);
    }

    return  {
        isRaceOn: isRaceOn === 1,
        timestampMS,
        bestLap,
        lastLap,
        currentLap,
        currentRaceTime,
        lapNumber,
        racePosition,
        trackOrdinal
    }
}