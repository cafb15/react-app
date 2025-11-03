# CheckList Pre-Inicio de Obra - React App

Aplicación web desarrollada en React para gestionar un checklist de pre-inicio de obra con funcionalidad de exportación a Excel.

## 🚀 Características

- ✅ Checklist interactivo con 8 categorías principales
- 📊 Barra de progreso en tiempo real
- 📥 Exportación a Excel (.xlsx) con formato profesional
- 🎨 Interfaz moderna con Tailwind CSS
- 🔍 Clasificación por prioridades (CRÍTICA, ALTA, MEDIA)
- 📱 Diseño responsive

## 📋 Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn

## 🛠️ Instalación

1. **Asegúrate de estar en el directorio del proyecto:**
   ```bash
   cd C:\Users\carlo
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

   Esto instalará:
   - React 18
   - Vite (build tool)
   - Tailwind CSS (estilos)
   - lucide-react (iconos)
   - xlsx (exportación a Excel)

## 🚀 Ejecutar la Aplicación

### Modo Desarrollo

```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:5173`

### Compilar para Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

### Previsualizar Build de Producción

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
C:\Users\carlo\
├── src/
│   ├── main.jsx          # Punto de entrada
│   └── index.css         # Estilos globales con Tailwind
├── CheckListObra.jsx     # Componente principal
├── index.html            # HTML base
├── package.json          # Dependencias
├── vite.config.js        # Configuración de Vite
├── tailwind.config.js    # Configuración de Tailwind
├── postcss.config.js     # Configuración de PostCSS
└── README.md            # Este archivo
```

## 📊 Uso de la Aplicación

1. **Marcar Items:** Haz clic en los checkboxes para marcar items completados
2. **Ver Progreso:** La barra de progreso se actualiza automáticamente
3. **Exportar a Excel:**
   - Haz clic en el botón "Exportar a Excel"
   - Se descargará un archivo .xlsx con:
     - Información del proyecto
     - Todos los items del checklist
     - Estado de verificación (SÍ/NO)
     - Columnas vacías para "Fecha Verificación" y "Observaciones"

## 📦 Dependencias Principales

| Paquete | Versión | Propósito |
|---------|---------|-----------|
| react | ^18.2.0 | Framework principal |
| xlsx | ^0.18.5 | Exportación a Excel |
| lucide-react | ^0.294.0 | Iconos modernos |
| tailwindcss | ^3.3.6 | Estilos CSS |
| vite | ^5.0.8 | Build tool rápido |

## 🔧 Solución de Problemas

### Error: "Cannot find module"
```bash
npm install
```

### El puerto 5173 está ocupado
Vite asignará automáticamente otro puerto o puedes especificarlo:
```bash
npm run dev -- --port 3000
```

### Estilos no se aplican
Asegúrate que Tailwind está correctamente configurado:
```bash
npm install -D tailwindcss postcss autoprefixer
```

## 📝 Características del Excel Exportado

El archivo Excel generado incluye:
- **Hoja 1:** CheckList completo
  - Información del proyecto (encabezado)
  - Tabla con todas las categorías
  - Estado actual de verificación
  - Columnas editables para:
    - Fecha de verificación
    - Observaciones
- **Formato:** .xlsx (compatible con Excel, Google Sheets, LibreOffice)
- **Codificación:** UTF-8 para caracteres especiales
- **Anchos de columna:** Pre-configurados para fácil lectura

## 🎨 Personalización

### Modificar Datos del Proyecto

Edita el objeto `projectInfo` en [CheckListObra.jsx](CheckListObra.jsx:7-14):

```javascript
const projectInfo = {
  proyecto: "TU PROYECTO",
  cliente: "TU CLIENTE",
  // ... etc
};
```

### Agregar Items al Checklist

Agrega items en el array `checklistData` en [CheckListObra.jsx](CheckListObra.jsx:16-289):

```javascript
{
  id: "X1",
  subcategoria: "TU SUBCATEGORÍA",
  item: "Tu item a verificar",
  responsable: "Responsable",
  prioridad: "CRÍTICA" // o "ALTA" o "MEDIA"
}
```

## 📞 Contacto

**Real Projects Ingenieros SAC**
- Roberto Jara Trujillo: 991301690
- Email: gerencia@rpisac.com.pe

## 📄 Licencia

Este proyecto es privado y de uso interno.

---

**Nota:** Asegúrate de tener Node.js instalado antes de comenzar. Puedes descargarlo desde [nodejs.org](https://nodejs.org/)
