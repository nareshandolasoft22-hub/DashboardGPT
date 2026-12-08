import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "node:fs";
import path from "node:path";

const MODEL = process.env.GEMINI_TTS_MODEL || "gemini-2.5-flash-preview-tts";
const SAMPLE_RATE = 24000; // Gemini TTS returns 24 kHz, 16-bit, mono PCM

function wavFromPcm(pcm) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

const server = new McpServer({ name: "gemini-tts", version: "1.0.0" });

server.registerTool(
  "speak",
  {
    description:
      "Convert text to speech with Gemini TTS and save it as a WAV file. Returns the file path.",
    inputSchema: {
      text: z.string().min(1).describe("Text to speak. A style hint can prefix it, e.g. 'Say cheerfully: ...'"),
      voice: z.string().default("Kore").describe("Prebuilt voice name, e.g. Kore, Puck, Charon, Fenrir, Aoede, Zephyr"),
      output_path: z.string().optional().describe("Where to write the .wav file (default: ./tts-<timestamp>.wav)"),
    },
  },
  async ({ text, voice, output_path }) => {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return { isError: true, content: [{ type: "text", text: "GEMINI_API_KEY is not set." }] };
    }
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
            },
          }),
        }
      );
      const body = await res.json();
      if (!res.ok) throw new Error(body?.error?.message || `HTTP ${res.status}`);
      const b64 = body?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData?.data;
      if (!b64) throw new Error("No audio returned by Gemini.");
      const out = path.resolve(output_path || `tts-${Date.now()}.wav`);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, wavFromPcm(Buffer.from(b64, "base64")));
      return { content: [{ type: "text", text: `Saved audio to ${out}` }] };
    } catch (e) {
      return { isError: true, content: [{ type: "text", text: `TTS failed: ${e.message}` }] };
    }
  }
);

await server.connect(new StdioServerTransport());
