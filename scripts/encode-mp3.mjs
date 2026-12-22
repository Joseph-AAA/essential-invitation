/**
 * Turns a 16-bit mono WAV (from scripts/compose-music.py) into a small MP3 for phones.
 *   node scripts/encode-mp3.mjs in.wav public/music/name.mp3 [kbps=96]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { Mp3Encoder } from "@breezystack/lamejs";

const [input, output, kbps = "96"] = process.argv.slice(2);
if (!input || !output) throw new Error("usage: node scripts/encode-mp3.mjs in.wav out.mp3 [kbps]");

const buf = readFileSync(input);
// find the "fmt " and "data" chunks
let pos = 12;
let rate = 44100;
let channels = 1;
let samples;
while (pos < buf.length) {
  const id = buf.toString("ascii", pos, pos + 4);
  const size = buf.readUInt32LE(pos + 4);
  if (id === "fmt ") {
    channels = buf.readUInt16LE(pos + 10);
    rate = buf.readUInt32LE(pos + 12);
    if (buf.readUInt16LE(pos + 22) !== 16) throw new Error("WAV must be 16-bit");
  } else if (id === "data") {
    samples = new Int16Array(buf.buffer.slice(buf.byteOffset + pos + 8, buf.byteOffset + pos + 8 + size));
  }
  pos += 8 + size + (size % 2);
}
if (!samples) throw new Error("no audio data in " + input);
if (channels !== 1) throw new Error("WAV must be mono");

const enc = new Mp3Encoder(1, rate, Number(kbps));
const parts = [];
for (let i = 0; i < samples.length; i += 1152) {
  const chunk = enc.encodeBuffer(samples.subarray(i, i + 1152));
  if (chunk.length) parts.push(Buffer.from(chunk));
}
parts.push(Buffer.from(enc.flush()));
const mp3 = Buffer.concat(parts);
writeFileSync(output, mp3);
console.log(`${output}: ${(mp3.length / 1024).toFixed(0)} KB, ${(samples.length / rate).toFixed(1)} s`);
