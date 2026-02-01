import type { RemoteInfo } from "node:dgram"
import { throttle } from "throttle-debounce"
import { parse } from "./parser.js";
import type { Lap } from "./types.js";
import { formatLapTime } from "./format.js";

const PACKET_RATE_LIMIT_MS = 100;
const DEFAULT_LAST_LAP = 0;

export const handleUDPPacket = (msg: Buffer, rinfo: RemoteInfo) => {
    handleUDPPacketThrottle(msg, rinfo);
}

let prevLastLap : number = DEFAULT_LAST_LAP;
const prevLaps: Lap[] = [];

const _handleUDPPacket = (msg: Buffer, rinfo: RemoteInfo) => {
    const dashData = parse(msg);
    
    if(dashData.isRaceOn) {
        
        if(prevLastLap !== dashData.lastLap) {
            prevLaps.push({ 
                lapTime: formatLapTime(dashData.lastLap),
                lapNumber: dashData.lapNumber
            });
        }

        prevLastLap = dashData.lastLap;

        console.clear();
        console.log(`Best Lap: ${formatLapTime(dashData.bestLap)}`);
        console.log(`Last Lap: ${formatLapTime(dashData.lastLap)}`);
        console.log();
        console.log(`===== Lap History =====`);
        console.log();

        if(prevLaps.length === 0) {
            console.log("No laps completed yet");
        } else {
            for(const lap of prevLaps) {
                console.log(`Lap ${lap.lapNumber}: ${lap.lapTime}`);
            }
        }
    }
}

const handleUDPPacketThrottle = throttle(PACKET_RATE_LIMIT_MS, _handleUDPPacket)
