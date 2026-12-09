// The Funniest Thing Your Phone Would Say
// make.fun bounty entry: a program that writes one line to /output/entry.txt.
//
// The line itself is the entry, so the program holds it as a fixed string
// and writes it out byte for byte on every run. Nothing is random, nothing
// is read from the network, and two runs produce identical output.
//
// The voice is the phone's: exhausted, overworked, and finally saying out
// loud what it has watched all day — the owner checking the mirror in the
// camera instead of charging the thing that keeps them alive.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm on 2% battery, you haven't touched me in six hours, and the first thing you do is open the camera to see if you look tired. You do. I told you twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
