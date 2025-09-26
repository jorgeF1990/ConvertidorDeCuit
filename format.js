const fs = require('fs');
const path = require('path');

// Rutas de archivo
const inputPath = path.join(__dirname, 'entrada.txt');
const outputPath = path.join(__dirname, 'salida.txt');

// Función para validar y formatear CUIT
function formatCUIT(cuit) {
  const clean = cuit.trim();
  if (/^\d{11}$/.test(clean)) {
    return `${clean.slice(0, 2)}-${clean.slice(2, 10)}-${clean.slice(10)}`;
  }
  return `CUIT inválido: ${clean}`;
}

// Leer archivo de entrada
fs.readFile(inputPath, 'utf8', (err, data) => {
  if (err) {
    console.error('❌ Error al leer el archivo:', err.message);
    return;
  }

  const lines = data
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line.length > 0);

  const uniqueCUITs = [...new Set(lines)];
  const formattedCUITs = uniqueCUITs.map(formatCUIT);

  fs.writeFile(outputPath, formattedCUITs.join('\n'), 'utf8', err => {
    if (err) {
      console.error('❌ Error al escribir el archivo:', err.message);
    } else {
      console.log('✅ Archivo de salida generado correctamente en salida.txt');
    }
  });
});