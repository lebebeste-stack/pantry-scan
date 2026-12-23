// Rechnet das Bildmodell abseits der Oberfläche.
importScripts('model/ort.wasm.min.js');
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = { mjs: new URL('model/ort-loader.js', location.href).href, wasm: new URL('model/ort-wasm-simd-threaded.wasm', location.href).href };
let session = null;
onmessage = async ({ data: { input, count, size } }) => {
  try {
    session ||= fetch('model/sight-1.onnx').then((r) => { if (!r.ok) throw new Error('Modell fehlt'); return r.arrayBuffer(); })
      .then((b) => ort.InferenceSession.create(new Uint8Array(b), { executionProviders: ['wasm'] }));
    const s = await session, plane = 3 * size * size, vectors = [];
    // Einzeln statt zusammen: braucht weniger Speicher.
    for (let i = 0; i < count; i++) {
      const out = await s.run({ pixel_values: new ort.Tensor('float32', input.slice(i * plane, (i + 1) * plane), [1, 3, size, size]) }, ['pooler_output']);
      vectors.push(Float32Array.from(out.pooler_output.data));
    }
    postMessage({ vectors });
  } catch (e) { session = null; postMessage({ error: String(e) }); }
};
