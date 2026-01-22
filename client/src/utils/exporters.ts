/**
 * Exportadores para formatos 3D (OBJ e GLB)
 * Converte canvas 2D em modelos 3D
 */

// Exportar como OBJ (Wavefront)
export const exportAsOBJ = (
  canvas: HTMLCanvasElement,
  filename: string = "artwork.obj"
) => {
  try {
    const width = canvas.width;
    const height = canvas.height;
    const scale = 0.01; // Escala para tamanho realista

    // Obter dados de pixel
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    // Gerar vértices baseado em luminância
    let vertices = "";
    let faces = "";
    let vertexIndex = 1;

    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x < width; x += 4) {
        const idx = (y * width + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];

        // Calcular luminância
        const luminance = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
        const z = luminance * 10; // Altura baseada em luminância

        const vx = (x - width / 2) * scale;
        const vy = (height / 2 - y) * scale;
        const vz = z * scale;

        vertices += `v ${vx.toFixed(6)} ${vy.toFixed(6)} ${vz.toFixed(6)}\n`;

        // Criar faces (triângulos)
        if (x < width - 4 && y < height - 4) {
          const v1 = vertexIndex;
          const v2 = vertexIndex + 1;
          const v3 = vertexIndex + (Math.floor(width / 4) + 1);
          const v4 = v3 + 1;

          faces += `f ${v1} ${v2} ${v3}\n`;
          faces += `f ${v2} ${v4} ${v3}\n`;
        }

        vertexIndex++;
      }
    }

    // Construir arquivo OBJ
    const objContent = `# Generative Biglis Artwork
# Generated: ${new Date().toISOString()}
# Vertices: ${vertexIndex - 1}

${vertices}
${faces}`;

    // Download
    const blob = new Blob([objContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Erro ao exportar OBJ:", error);
  }
};

// Exportar como GLB (glTF Binary)
export const exportAsGLB = (
  canvas: HTMLCanvasElement,
  filename: string = "artwork.glb"
) => {
  try {
    const width = canvas.width;
    const height = canvas.height;
    const scale = 0.01;

    // Obter dados de pixel
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    // Gerar vértices e índices
    const vertices: number[] = [];
    const indices: number[] = [];
    const vertexMap = new Map<string, number>();

    let vertexIndex = 0;

    for (let y = 0; y < height; y += 4) {
      for (let x = 0; x < width; x += 4) {
        const idx = (y * width + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];

        const luminance = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
        const z = luminance * 10;

        const vx = (x - width / 2) * scale;
        const vy = (height / 2 - y) * scale;
        const vz = z * scale;

        vertices.push(vx, vy, vz);
        vertexMap.set(`${x},${y}`, vertexIndex);
        vertexIndex++;
      }
    }

    // Gerar índices para triângulos
    const colsPerRow = Math.floor(width / 4);
    for (let y = 0; y < height - 4; y += 4) {
      for (let x = 0; x < width - 4; x += 4) {
        const v1 = vertexMap.get(`${x},${y}`) ?? 0;
        const v2 = vertexMap.get(`${x + 4},${y}`) ?? 0;
        const v3 = vertexMap.get(`${x},${y + 4}`) ?? 0;
        const v4 = vertexMap.get(`${x + 4},${y + 4}`) ?? 0;

        indices.push(v1, v2, v3);
        indices.push(v2, v4, v3);
      }
    }

    // Criar buffers
    const vertexBuffer = new Float32Array(vertices);
    const indexBuffer = new Uint32Array(indices);

    // Criar glTF JSON
    const gltf = {
      asset: { version: "2.0" },
      scene: 0,
      scenes: [{ nodes: [0] }],
      nodes: [{ mesh: 0 }],
      meshes: [
        {
          primitives: [
            {
              attributes: { POSITION: 0 },
              indices: 1,
              mode: 4, // TRIANGLES
            },
          ],
        },
      ],
      accessors: [
        {
          bufferView: 0,
          componentType: 5126, // FLOAT
          count: vertexBuffer.length / 3,
          type: "VEC3",
          max: [
            Math.max(...vertices.filter((_, i) => i % 3 === 0)),
            Math.max(...vertices.filter((_, i) => i % 3 === 1)),
            Math.max(...vertices.filter((_, i) => i % 3 === 2)),
          ],
          min: [
            Math.min(...vertices.filter((_, i) => i % 3 === 0)),
            Math.min(...vertices.filter((_, i) => i % 3 === 1)),
            Math.min(...vertices.filter((_, i) => i % 3 === 2)),
          ],
        },
        {
          bufferView: 1,
          componentType: 5125, // UNSIGNED_INT
          count: indexBuffer.length,
          type: "SCALAR",
        },
      ],
      bufferViews: [
        {
          buffer: 0,
          byteOffset: 0,
          byteLength: vertexBuffer.byteLength,
          target: 34962, // ARRAY_BUFFER
        },
        {
          buffer: 0,
          byteOffset: vertexBuffer.byteLength,
          byteLength: indexBuffer.byteLength,
          target: 34963, // ELEMENT_ARRAY_BUFFER
        },
      ],
      buffers: [
        {
          byteLength: vertexBuffer.byteLength + indexBuffer.byteLength,
        },
      ],
    };

    // Combinar buffers
    const vertexBytes = new Uint8Array(vertexBuffer.buffer);
    const indexBytes = new Uint8Array(indexBuffer.buffer);
    const combinedBuffer = new Uint8Array(
      vertexBytes.byteLength + indexBytes.byteLength
    );
    combinedBuffer.set(vertexBytes, 0);
    combinedBuffer.set(indexBytes, vertexBytes.byteLength);

    // Criar GLB
    const jsonString = JSON.stringify(gltf);
    const jsonBytes = new TextEncoder().encode(jsonString);

    // Padding para alinhamento de 4 bytes
    const jsonPadding = (4 - (jsonBytes.byteLength % 4)) % 4;
    const bufferPadding = (4 - (combinedBuffer.byteLength % 4)) % 4;

    const glbSize =
      12 +
      8 +
      jsonBytes.byteLength +
      jsonPadding +
      8 +
      combinedBuffer.byteLength +
      bufferPadding;

    const glb = new ArrayBuffer(glbSize);
    const view = new DataView(glb);
    let offset = 0;

    // GLB Header
    view.setUint32(offset, 0x46546c67, true); // "glTF"
    offset += 4;
    view.setUint32(offset, 2, true); // version
    offset += 4;
    view.setUint32(offset, glbSize, true); // length
    offset += 4;

    // JSON chunk
    view.setUint32(offset, jsonBytes.byteLength + jsonPadding, true);
    offset += 4;
    view.setUint32(offset, 0x4e4f534a, true); // "JSON"
    offset += 4;
    new Uint8Array(glb, offset).set(jsonBytes);
    offset += jsonBytes.byteLength + jsonPadding;

    // BIN chunk
    view.setUint32(offset, combinedBuffer.byteLength + bufferPadding, true);
    offset += 4;
    view.setUint32(offset, 0x004e4942, true); // "BIN\0"
    offset += 4;
    new Uint8Array(glb, offset).set(combinedBuffer);

    // Download
    const blob = new Blob([glb], { type: "model/gltf-binary" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Erro ao exportar GLB:", error);
  }
};
