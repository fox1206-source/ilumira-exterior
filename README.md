# ILUMIRA Exterior

Software de inspección RETILAP para alumbrado público, escenarios deportivos y parques.

**Iluminación y Energía SAS · OIN ASIK**

## Características

- ✅ AST (Análisis Seguro de Trabajo) — F-OI-01-06
- ✅ Verificación en campo RETILAP — F-OI-06-07 (24 ítems)
- ✅ Medidas de niveles de iluminancia — F-OI-07-02
  - Método 9 puntos ponderado (RETILAP oficial)
  - Método CIE 140 con grilla automática (vías M1, M2)
  - Método área irregular (parques, plazas)
  - Malla personalizada
- ✅ Catálogo RETILAP integrado — 41 clases de iluminación
- ✅ Cumplimiento automático CUMPLE / NO CUMPLE
- ✅ Croquis del sitio con luminarias y distancias
- ✅ Firma digital del inspector
- ✅ Fotos georreferenciadas
- ✅ Modo nocturno (luz roja para no perder visión nocturna)
- ✅ Funciona offline (PWA instalable en iPhone/Android)
- ✅ Exporta 3 PDFs + ZIP con fotos

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Build de producción

```bash
npm run build
```

Genera la carpeta `dist/` lista para desplegar.

## Despliegue en Vercel

1. Sube este repo a GitHub
2. Entra a https://vercel.com
3. "Import Project" → selecciona el repo
4. Vercel detecta Vite automáticamente, no toques nada
5. Click "Deploy"

## Instalar como app en el celular

**iPhone:** abre la URL en Safari → botón compartir → "Añadir a pantalla de inicio"

**Android:** abre la URL en Chrome → menú (⋮) → "Instalar aplicación"
