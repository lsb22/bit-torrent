import dgram from "dgram";

// Steps to get peers list from tracker
// 1) Send connect request to tracker
// 2) Get the connect response and extract the connection id
// 3) Send the announce request(announcing the files you need) using connection id to tracker
// 4) Get the announce response and extract the peers list

const getPeers = (torrent, callback) => {
  const socket = dgram.createSocket("udp4"); // create a socket that uses udp with ipv4 addressing
  const url = new URL(torrent.announce); // helps to get different parts of url like, port, protocol, host etc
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

const buildConnectionRequest = () => {
  return "";
};

const parseConnectionResponse = (response) => {
  return "";
};

const buildAnnounceReq = (connectionId) => {
  return "";
};

const parseAnnounceResponse = (response) => {
  return "";
};

export default getPeers;
