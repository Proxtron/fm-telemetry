interface DashDataFormat {
    isRaceOn: boolean
}
export const parse = (msg: Buffer): DashDataFormat => {
    const isRaceOnRaw = msg.readInt32LE();

    if(isRaceOnRaw !== 0 && isRaceOnRaw !== 1) {
        throw new Error(`Invalid isRaceOn value: ${isRaceOnRaw}. Expected 0 or 1`);
    }

    const isRaceOn = isRaceOnRaw === 0 ? false : true;

    return  {
        isRaceOn
    }
}