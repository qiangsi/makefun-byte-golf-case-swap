import fs from "node:fs";

const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync(`/input/${file}`, "latin1");
fs.writeFileSync(
  `/output/${file.replace(/\.in$/, ".out")}`,
  text.replace(/[a-z]/gi, (letter) =>
    String.fromCharCode(letter.charCodeAt(0) ^ 32),
  ),
  "latin1",
);
