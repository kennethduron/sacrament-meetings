import bcrypt from "bcryptjs";

const chunks = [];
for await (const chunk of process.stdin) {
  chunks.push(chunk);
}

const encoded = Buffer.concat(chunks).toString("utf8").trim();
const password = Buffer.from(encoded, "base64").toString("utf8");
process.stdout.write(await bcrypt.hash(password, 12));
