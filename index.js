import fs from "fs";
import bencode from "bencode";
import dgram from "dgram";
import { Buffer } from "buffer";

const torrent = bencode.decode(fs.readFileSync("puppy.torrent"), "utf8"); // decodes the bencoded string to utf8 format

const url = new URL(torrent.announce); // helps to get different parts of url like, port, protocol, host etc

const socket = dgram.createSocket("udp4"); // create a socket that uses udp with ipv4 addressing

const mesg = Buffer.from("hello", "utf8"); // converts the message "hello" to a buffer object

socket.send(mesg, 0, mesg.length, url.port, url.host, () => {});

socket.on("message", (msg) => {
  console.log(msg);
});

console.log(url.host);
