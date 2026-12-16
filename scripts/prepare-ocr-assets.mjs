// Only the public WASM binary moves to our own asset domain. The worker,
// document processing and inference all stay in the browser.
import { createHash } from 'node:crypto';
import { mkdir, copyFile, cp, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const root=process.cwd(),dest=join(root,'public/ocr-line-detection');
const ort=join(root,'node_modules/onnxruntime-web'),pdf=join(root,'node_modules/pdfjs-dist');
await mkdir(join(dest,'vendor'),{recursive:true});
for(const name of ['ort.wasm.min.js','ort-wasm-simd-threaded.mjs','ort-wasm-simd-threaded.wasm'])await copyFile(join(ort,'dist',name),join(dest,'vendor',name));
// Use the matching minified builds without changing the browser's module URLs.
for(const name of ['pdf','pdf.worker'])await copyFile(join(pdf,'build',`${name}.min.mjs`),join(dest,'vendor',`${name}.mjs`));
for(const name of ['cmaps','standard_fonts','wasm','iccs'])await cp(join(pdf,name),join(dest,'vendor',name),{recursive:true});
await copyFile(join(pdf,'LICENSE'),join(dest,'vendor/PDFJS-LICENSE.txt'));
await cp(join(root,'src/modules/ocr-line-detection/runtime'),join(dest,'runtime'),{recursive:true});
if (process.env.NEXT_R2 === 'true') {
  const name = 'ort-wasm-simd-threaded.wasm';
  const digest = createHash('sha256').update(await readFile(join(dest,'vendor',name))).digest('hex');
  const wasm = 'https://assets-aigrounds.tsilva.eu/site-assets/' + digest +
    '/ocr-line-detection/vendor/' + name + '?v=' + digest;
  const worker = join(dest,'runtime/inference-worker.js');
  const source = await readFile(worker, 'utf8');
  const marker = "new URL('/ocr-line-detection/vendor/',self.location.href).href";
  if (source.split(marker).length !== 2) throw Error('Unexpected OCR worker asset configuration');
  await writeFile(worker, source.replace(marker, "{wasm:" + JSON.stringify(wasm) +
    ",mjs:new URL('/ocr-line-detection/vendor/ort-wasm-simd-threaded.mjs',self.location.href).href}"));
}
const {version:onnxruntimeWeb}=JSON.parse(await readFile(join(ort,'package.json'),'utf8'));
const {version:pdfjs}=JSON.parse(await readFile(join(pdf,'package.json'),'utf8'));
await writeFile(join(dest,'vendor/versions.json'),JSON.stringify({onnxruntimeWeb,pdfjs})+'\n');
console.log('Prepared self-hosted OCR browser runtime.');
