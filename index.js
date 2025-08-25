import fs from "fs";
import bencode from "bencode";
import getPeers from "./tracker.js";

const torrent = bencode.decode(fs.readFileSync("puppy.torrent"), "utf8"); // decodes the bencoded string to utf8 format

getPeers(torrent, (peers) => {
  console.log(peers);
});
