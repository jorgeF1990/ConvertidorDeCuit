# 📄 CUIT Formatter

Este proyecto es una herramienta sencilla en Node.js para **validar y formatear números de CUIT** desde un archivo de texto. El resultado se guarda en un nuevo archivo con los CUITs únicos y correctamente formateados.

---

## 🚀 Cómo usar

1. Cloná el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/cuit-formatter.git
   cd cuit-formatter

2.- Instalá Node.js si no lo tenés: Descargar Node.js

3.- Asegurate de tener un archivo llamado entrada.txt en la misma carpeta que index.js, con un CUIT por línea.
4.- Ejecutá el script:

    node index.js


5.- Se generará un archivo salida.txt con los CUITs formateados.

 Lógica del formato
- Un CUIT válido debe tener 11 dígitos numéricos.
- El formato de salida es: XX-XXXXXXXX-X
- Los CUITs duplicados se eliminan automáticamente.

 Ejemplo:

    entrada.txt

    20304050607
    20304050607
    27333444556

    salida.txt

    20-30405060-7
    27-33344455-6
