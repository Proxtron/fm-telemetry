// import express from "express";
import dgram from "node:dgram";
import { handleUDPPacket } from "./controller.js";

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

UDPServer.on("message", handleUDPPacket);

const PORT = process.env.PORT || 3000;
UDPServer.bind(3000, "localhost");