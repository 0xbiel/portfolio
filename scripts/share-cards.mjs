// Renders the link preview images: node scripts/share-cards.mjs
// 1200x630 is for WhatsApp, iMessage, LinkedIn, Discord and Slack; 1200x600 is for X.
// Some apps crop to a centred square, so everything that matters stays in the middle 600px.
import { execFile } from "node:child_process";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = resolve(import.meta.dirname, "..");
const run = promisify(execFile);
const dataUrl = async (path, type) =>
  `data:${type};base64,${(await readFile(join(root, path))).toString("base64")}`;

// Uses the site's own shader, so the cards always match the hero
const grain = await readFile(join(root, "src/components/Grain.tsx"), "utf8");
const [, vertex] = grain.match(/const VERTEX = `([\s\S]*?)`;/);
const [, fragment] = grain.match(/const FRAGMENT = `([\s\S]*?)`;/);

const page = (body, css) => `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&display=block">
<style>
  :root { color-scheme: dark; }
  * { margin: 0; box-sizing: border-box; }
  body { position: relative; width: 100vw; height: 100vh; overflow: hidden; background: #0a0a0a; color: #f4f4f5; font-family: Geist; text-align: center; }
  ${css}
</style>${body}`;

const home = page(
  `<h1>0xbiel<span>.</span></h1>
  <canvas></canvas>
  <p>I build software around things I’m curious about.</p>
  <script>
    const canvas = document.querySelector("canvas");
    // Chunkier grain than the site, so it survives being shrunk into a chat
    canvas.width = canvas.clientWidth / 2;
    canvas.height = canvas.clientHeight / 2;
    const gl = canvas.getContext("webgl", { antialias: false, preserveDrawingBuffer: true });
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, ${JSON.stringify(vertex)}], [gl.FRAGMENT_SHADER, ${JSON.stringify(fragment)}]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const set = (name, ...values) => gl["uniform" + values.length + "f"](gl.getUniformLocation(program, name), ...values);
    set("u_size", canvas.width, canvas.height);
    set("u_dark", 1);
    set("u_time", -2);
    set("u_intro", 1);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  </script>`,
  `h1 { position: absolute; inset: 52px 0 auto; font-size: 168px; font-weight: 500; line-height: 1; letter-spacing: -0.045em; }
  h1 span { color: #a564e3; }
  canvas { position: absolute; inset: 190px 0 auto; width: 100%; height: 350px; image-rendering: pixelated; }
  p { position: absolute; inset: auto 0 44px; font-size: 27px; letter-spacing: -0.012em; }`
);

const armgt = page(
  `<img class="shot" src="${await dataUrl("public/images/armgt.jpg", "image/jpeg")}">
  <div class="shade"></div>
  <img class="logo" src="${await dataUrl("public/images/armgt.svg", "image/svg+xml")}">
  <p>Gran Turismo 7, running natively<br>on Apple Silicon</p>`,
  `.shot { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .shade { position: absolute; inset: 0; background: linear-gradient(#0a0a0a00 20%, #0a0a0af2 82%); }
  .logo { position: absolute; left: 50%; bottom: 152px; width: 330px; translate: -50%; }
  p { position: absolute; inset: auto 0 44px; font-size: 34px; line-height: 1.25; letter-spacing: -0.02em; }`
);

const dir = await mkdtemp(join(tmpdir(), "share-cards-"));
await Promise.all(
  [
    ["src/app/opengraph-image.jpg", home, 630],
    ["src/app/twitter-image.jpg", home, 600],
    ["src/app/armgt/opengraph-image.jpg", armgt, 630],
    ["src/app/armgt/twitter-image.jpg", armgt, 600],
  ].map(async ([path, html, height], index) => {
    const source = join(dir, `${index}.html`);
    const shot = join(dir, `${index}.png`);
    await writeFile(source, html);
    await run(CHROME, [
      "--headless=new",
      "--hide-scrollbars",
      "--virtual-time-budget=5000",
      `--user-data-dir=${join(dir, `profile-${index}`)}`,
      `--window-size=1200,${height}`,
      `--screenshot=${shot}`,
      pathToFileURL(source).href,
    ]);
    // WhatsApp can drop previews of heavy images, so stay well under 300 KB
    const { size } = await sharp(shot).jpeg({ quality: 80, mozjpeg: true }).toFile(join(root, path));
    console.log(path, `${Math.round(size / 1024)} KB`);
  })
);
