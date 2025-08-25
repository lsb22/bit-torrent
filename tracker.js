import dgram from "dgram";
import crypto from "crypto";
import { Buffer } from "buffer";

// Steps to get peers list from tracker
// 1) Send connect request to tracker
// 2) Get the connect response and extract the connection id
// 3) Send the announce request(announcing the files you need) using connection id to tracker
// 4) Get the announce response and extract the peers list

const getPeers = (torrent, callback) => {
  // create a socket that uses udp with ipv4 addressing
  const socket = dgram.createSocket("udp4");
  // helps to get different parts of url like, port, protocol, host etc
  const url = new URL(torrent.announce);
  // make connection request
  udpSend(socket, buildConnectionRequest(), url);

  socket.on("message", (response) => {
    if (responseType(response) === "connect") {
      // receive and parse connect response
      const conResponse = parseConnectionResponse(response);
      // build announce request
      const announceReq = buildAnnounceReq(conResponse.connectionId);
      // send announce request
      udpSend(socket, announceReq, url);
    } else if (responseType(response) === "announce") {
      // parse announce response
      const announceResp = parseAnnounceResponse(response);
      // send the list of peers
      callback(announceResp.peers);
    }
  });
};

const udpSend = (socket, message, url, callback = () => {}) => {
  socket.send(message, 0, message.length, url.port, url.host, callback);
};

const responseType = (response) => {
  // returns the response type
  return "";
};

// creates and returns the connection request message
const buildConnectionRequest = () => {
  // connection request (16 bytes) is composed of
  // 1) connectionId --> 0x41727101980 (8 bytes) (offset 0)
  // 2) action --> 0 (represents the action connect) (4 bytes) (offset 8)
  // 3) transactionId --> random integer (4 bytes) (offset 12)

  const buffer = Buffer.alloc(16);

  // writing the connetionId
  // node.js can't create 64 bit, so create 32 bit each
  // 0x --> hexadecimal (easy to handle)
  // each digit in hexadecimal is of 4 bits, so we need 16 digits to represent 64 bits
  // 0x41727101980 has less digits, so padd it with leading zeros --> 0x0000041727101980
  // we split it has 0x00000417 and 0x27101980
  // 0x00000417 can be written as 0x417
  buffer.writeUInt32BE(0x417, 0);
  buffer.writeUInt32BE(0x27101980, 4);

  // writng the action
  buffer.writeUInt32BE(0, 8);

  // write the transactionId (should be random)
  crypto.randomBytes(4).copy(buffer, 12);
  return buffer;
};

// parses the connection response
const parseConnectionResponse = (response) => {
  // connection response (16 bytes) format
  // 1) action -> 0 (4 bytes) (offset 0)
  // 2) transactionId -> randomNumber (4 bytes) (offset 4)
  // 3) connectionId -> (8 bytes) (offset 8)

  return {
    action: response.readUInt32BE(0),
    transactionId: response.readUInt32BE(4),
    connectionId: response.slice(8), // Since I can’t read a 64-bit integer it’s easier to just leave it as a buffer
  };
};

const buildAnnounceReq = (connectionId) => {
  return "";
};

const parseAnnounceResponse = (response) => {
  return "";
};

export default getPeers;
