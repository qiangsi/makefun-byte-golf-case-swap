import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync(`/input/${name}`, "latin1");
fs.writeFileSync(
  `/output/${name.replace(/\.in$/, ".out")}`,
  data.replace(/[a-z]/gi, (ch) => String.fromCharCode(ch.charCodeAt(0) ^ 32)),
  "latin1",
);
