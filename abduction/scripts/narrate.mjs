// Runs on the Mac: synthesizes each narration sentence with Google Cloud Text-to-Speech (Chirp 3 HD) into
// abduction/public/voice/<lang>/<scene>-<i>.mp3 and writes abduction/src/voice.json with each clip's duration.
// Usage: node narrate.mjs <lines.json> <abduction dir> <gcp project>   (needs `gcloud` logged in)
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
const [, , linesPath, dir, project] = process.argv;
const VOICES = { en: { languageCode: "en-GB", name: "en-GB-Chirp3-HD-Charon" }, es: { languageCode: "es-ES", name: "es-ES-Chirp3-HD-Charon" } };
const lines = JSON.parse(readFileSync(linesPath, "utf8"));
const token = execFileSync("gcloud", ["auth", "print-access-token"], { encoding: "utf8" }).trim();
const durations = { en: {}, es: {} };
for (const { lang, scene, i, text } of lines) {
  const folder = `${dir}/public/voice/${lang}`;
  mkdirSync(folder, { recursive: true });
  const file = `${folder}/${scene}-${i}.mp3`;
  if (!existsSync(file)) {
    const res = await fetch("https://texttospeech.googleapis.com/v1/text:synthesize", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "x-goog-user-project": project, "Content-Type": "application/json" },
      // Uncompressed from Google, encoded here: the API's own MP3 is 32 kbps and sounded metallic (2026-11-30).
      body: JSON.stringify({ input: { text }, voice: VOICES[lang], audioConfig: { audioEncoding: "LINEAR16", sampleRateHertz: 24000 } }),
    });
    if (!res.ok) throw new Error(`${lang} ${scene}-${i}: ${res.status} ${await res.text()}`);
    const wav = `${file}.wav`;
    writeFileSync(wav, Buffer.from((await res.json()).audioContent, "base64"));
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", wav, "-ac", "1", "-c:a", "libmp3lame", "-b:a", "96k", file]);
    rmSync(wav);
  }
  const info = execFileSync("afinfo", [file], { encoding: "utf8" });
  const seconds = Number(/estimated duration: ([\d.]+)/.exec(info)[1]);
  (durations[lang][scene] ??= [])[i] = Math.round(seconds * 1000) / 1000;
  console.log(lang, scene, i, seconds.toFixed(2));
}
writeFileSync(`${dir}/src/voice.json`, JSON.stringify({ voices: VOICES, durations }, null, 1) + "\n");
console.log("done");
