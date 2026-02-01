// import express from "express";
import dgram from "node:dgram";
import { parse } from "./parser.js";


//Express Server
// const app = express();

// app.get("/", (req, res) => {
    
// })

// app.listen(3000);

//UDP Server
const UDPServer = dgram.createSocket("udp4");

UDPServer.on("listening", () => {
    const address = UDPServer.address();
    console.log(`Listening on ${address.address}:${address.port}`);
})

UDPServer.on("message", (msg, rinfo) => {
    const { isRaceOn } = parse(msg);
    console.log(isRaceOn);
    // console.log(`Server got: ${msg.toString("binary")} from ${rinfo.address}:${rinfo.port}`)
})

UDPServer.bind(3000, "localhost");