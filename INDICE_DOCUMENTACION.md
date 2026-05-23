# 📚 Índice de Documentación - Dungeon Assistant

**Centro de Referencia**: Todos los documentos de documentación disponibles y cómo utilizarlos.

---

## 🗂️ Estructura de Documentos

```
Documentación del Proyecto
├── 📋 Este archivo: INDICE_DOCUMENTACION.md
│   └── Guía de qué documento leer según tu necesidad
│
├── 📖 CODIGO_FUNCIONALIDADES_DETALLADO.md (⭐ PRINCIPAL)
│   ├── Flujos completos de cada funcionalidad
│   ├── Ejemplos de código reales
│   ├── Diagramas de flujo
│   ├── Dónde se guardan los datos
│   └── Ideal para: Entender cómo funciona TODO
│
├── 🚀 MANUAL_RAPIDO_QyA.md
│   ├── Preguntas y respuestas prácticas
│   ├── Referencia rápida por funcionalidad
│   ├── Dónde está el código
│   └── Ideal para: Buscar respuesta específica rápido
│
├── 📊 FEATURES_ANALYSIS.md
│   ├── Top 10 características analizadas
│   ├── APIs utilizadas
│   ├── Componentes clave
│   └── Ideal para: Visión general técnica
│
├── ⚡ FEATURES_QUICK_REFERENCE.md
│   ├── Tablas resumen
│   ├── Diagrama de relaciones de datos
│   ├── Eventos Socket.io
│   └── Ideal para: Lookup rápido de estructura
│
└── 📄 Otros documentos importantes
    ├── docs/ARCHITECTURE.md - Arquitectura general
    ├── Guia de Ejecucion Linux.md - Cómo correr el proyecto
    └── docs/API_REFERENCE.md - Referencia de APIs
```

---

## 🎯 ¿Qué Documento Leer?

### "Necesito entender cómo funciona [FUNCIONALIDAD]"
➜ **Lee:** `CODIGO_FUNCIONALIDADES_DETALLADO.md`

**Secciones disponibles:**
1. ✅ Crear Personaje (ejemplo completo paso a paso)
2. ✅ Login/Autenticación (flujo de seguridad)
3. ✅ Crear Campaña (relaciones M:N)
4. ✅ Tomar Notas (con análisis IA)
5. ✅ Combate e Iniciativa (WebSocket en tiempo real)
6. ✅ Generar NPCs (integración Gemini API)

**Qué encontrarás:**
- Flujo visual desde UI hasta base de datos
- Archivos involucrados (Frontend, Backend, DB)
- Estructura de datos guardados
- Ejemplos JSON reales
- Código Python/JavaScript relevante

---

### "¿Dónde está el código para [COSA]?"
➜ **Lee:** `MANUAL_RAPIDO_QyA.md`

**Funcionalidades cubiertas:**
- Dashboard
- Autenticación
- Campañas
- Crear Personaje
- Combate e Iniciativa
- Notas de Sesión
- NPCs
- Encyclopedia/Búsqueda
- Voz y Audio
- Configuración
- Historial de Cambios
- Seguridad y Permisos
- Performance
- Manejo de Errores
- Mobile/Responsive

**Formato:**
- Pregunta común
- Respuesta directa con ubicación de archivos
- Snippets de código cuando aplica

---

### "Necesito entender la arquitectura general"
➜ **Lee:** `FEATURES_ANALYSIS.md` + `docs/ARCHITECTURE.md`

**FEATURES_ANALYSIS.md contiene:**
- Top 10 características del sistema
- Para cada una: nombre, página de entrada, componentes, APIs, tablas DB
- Detalle de cada feature

**docs/ARCHITECTURE.md contiene:**
- Stack tecnológico
- Estructura de carpetas
- Patrones de diseño
- Cómo se comunican componentes

---

### "Necesito referencia rápida de datos/APIs"
➜ **Lee:** `FEATURES_QUICK_REFERENCE.md`

**Contiene tablas de:**
- Todas las features en formato tabla
- Diagrama de relaciones de base de datos
- Tipos de eventos Socket.io
- Roles y permisos
- Endpoints principales

---

### "Quiero un ejemplo de flujo completo"
➜ **Lee:** `CODIGO_FUNCIONALIDADES_DETALLADO.md` → Sección "Flujo: Crear Personaje"

**Verás:**
- Paso a paso visual
- Frontend → Backend → Database
- Archivo por archivo
- Diagramas ASCII
- Código real

---

### "¿Cómo ejecuto el proyecto?"
➜ **Lee:** `Guia de Ejecucion Linux.md`

**Contiene:**
- Instalación de dependencias
- Cómo activar venv
- Cómo correr backend
- Cómo correr frontend
- URLs de acceso

---

### "¿Cuáles son todos los endpoints?"
➜ **Lee:** `docs/API_REFERENCE.md` o `FEATURES_ANALYSIS.md` (sección APIs)

**O ejecuta:**
```bash
cd backend
python3 -m uvicorn main:app --reload
# Accede a http://localhost:8000/docs
# (Documentación automática con Swagger)
```

---

## 📋 Tabla de Contenidos Cruzada

| Tema | CODIGO_FUNCIONALIDADES | MANUAL_RAPIDO | FEATURES_ANALYSIS | QUICK_REFERENCE |
|------|---|---|---|---|
| Crear Personaje | ✅ Flujo completo | ✅ P&R | ✅ Detalles | ✅ Tabla |
| Login | ✅ Flujo + JWT | ✅ P&R | ✅ Detalles | ✅ Tabla |
| Campañas | ✅ Flujo + relaciones | ✅ P&R | ✅ Detalles | ✅ Diagrama |
| Combate | ✅ WebSocket + tiempo real | ✅ P&R | ✅ Detalles | ✅ Eventos |
| NPCs | ✅ Gemini AI | ✅ P&R | ✅ Detalles | ✅ Tabla |
| Base de Datos | ✅ Estructura completa | ✅ Esquema | ✅ Tablas | ✅ Diagrama ER |
| Seguridad | ✅ JWT + permisos | ✅ P&R | ✅ Detalles | ✅ Tabla |
| Arquitectura | ✅ Stack | ✅ Ubicaciones | ✅ Visión general | ✅ Componentes |

---

## 🔍 Búsqueda Rápida por Palabra Clave

### Palabras clave por documento:

**CODIGO_FUNCIONALIDADES_DETALLADO.md**
- Crear personaje, formulario, validación, auto-save
- Login, JWT, token, autenticación
- Campaña, invitación, GM, PLAYER, roles
- Notas, sesión, Gemini, análisis IA
- Iniciativa, combate, WebSocket, Socket.io, tiempo real
- NPC, generar, IA, rasgos
- Datos, Supabase, tablas, JSONB
- Flujo, ejemplo, paso a paso

**MANUAL_RAPIDO_QyA.md**
- Dashboard, Campañas, Crear campaña
- Código invitación, regenerar
- Personaje, editar, guardar, auto-save
- OCR, foto, character sheet
- Iniciativa, rol, HP, daño, muerte
- Notas, privado, análisis, items
- NPCs, generar, rasgos, editar
- Hechizos, encyclopedia, búsqueda
- Voz, grabación, transcripción
- Configuración, historial, seguridad

**FEATURES_ANALYSIS.md**
- Feature, características, funcionalidad
- Endpoint, API, HTTP, request, response
- Componente, React, Frontend
- Backend, FastAPI, Python
- Tabla, esquema, Supabase, datos
- Integración, Gemini, Socket.io, dnd5eapi

**FEATURES_QUICK_REFERENCE.md**
- Tabla, referencia, resumen
- Diagrama, relaciones, ER
- Socket.io, eventos, realtime
- Roles, permisos, RBAC
- Performance, optimización
- Stack, tecnologías

---

## 🎓 Rutas de Aprendizaje

### Ruta 1: Primeros pasos (30 min)
1. Lee: `Guia de Ejecucion Linux.md` - Corre el proyecto
2. Lee: `FEATURES_ANALYSIS.md` (Overview) - Visión general
3. Navega: `http://localhost:5173` - Explora UI

### Ruta 2: Entender un flujo (1-2 horas)
1. Lee: `MANUAL_RAPIDO_QyA.md` → Sección sobre tu interés
2. Lee: `CODIGO_FUNCIONALIDADES_DETALLADO.md` → Flujo completo
3. Navega código: Abre archivos mencionados en VS Code
4. Trace: Sigue el flujo paso a paso en código real

### Ruta 3: Entender todo (4-6 horas)
1. Lee: `docs/ARCHITECTURE.md` - Estructura general
2. Lee: `FEATURES_ANALYSIS.md` - Todas las features
3. Lee: `CODIGO_FUNCIONALIDADES_DETALLADO.md` - Cada flujo
4. Lee: `FEATURES_QUICK_REFERENCE.md` - Referencia
5. Explora: Abre archivos key en VS Code y lee código
6. Prueba: Ejecuta acciones en UI y observa logs backend

### Ruta 4: Para nuevos desarrolladores (2-3 días)
1. Día 1: Rutas 1-2 (setup + flujo)
2. Día 1-2: Leer toda documentación
3. Día 2: Hacer cambio pequeño (ej: agregar campo a personaje)
4. Día 3: Hacer feature pequeña (ej: nueva habilidad en combate)

---

## 🏗️ Estructura de Código Clave

### Frontend (React + Vite)
```
frontend/src/
├── pages/                    ← Rutas principales
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── CreateCharacter.jsx
│   └── CampaignView.jsx
├── components/              ← Componentes reutilizables
│   ├── shared/              ← Para todas las páginas
│   ├── campaign/            ← Específicos de campaña
│   ├── sheet/               ← Character sheet
│   └── dashboard/           ← Dashboard
├── services/                ← Llamadas a API
│   └── api.js              ← characterAPI, campaignAPI, etc
├── store/                   ← Estado global (Zustand)
│   └── useAuthStore.js
├── hooks/                   ← Hooks personalizados
│   ├── useDndData.js       ← Data D&D 5e
│   └── useDnd5eAPI.js      ← Funciones D&D
└── data/                    ← Data local (JSON)
    └── encyclopedia/        ← Spells, equipment, etc
```

### Backend (FastAPI + Python)
```
backend/
├── main.py                  ← Punto de entrada, Socket.io setup
├── routers/                 ← Endpoints por dominio
│   ├── auth.py             ← Login, register
│   ├── player.py           ← Personajes
│   ├── campaigns.py        ← Campañas
│   ├── sessions.py         ← Sesiones, notas
│   ├── npcs.py             ← NPCs
│   └── ...
├── models/                  ← Schemas Pydantic
│   └── schemas.py          ← CharacterCreate, etc
├── middleware/              ← Auth, validación
│   └── auth.py             ← JWT validation
├── services/                ← Lógica de negocio
│   ├── supabase.py         ← Conexión DB
│   ├── gemini.py           ← Gemini AI
│   └── socketio.py         ← WebSocket handlers
└── requirements.txt         ← Dependencias Python
```

### Base de Datos (Supabase/PostgreSQL)
```
Tablas principales:
├── users                   ← Cuentas
├── campaigns               ← Campañas
├── campaign_members        ← Relación usuarios-campañas
├── characters              ← Personajes
├── sessions                ← Sesiones de juego
├── session_notes           ← Notas (con análisis IA)
├── npcs                    ← NPCs generados
├── combat_state            ← Estado de combate
├── character_history       ← Auditoría de cambios
├── feature_registry        ← Cache de dnd5eapi.co
└── creatures               ← Criaturas D&D
```

---

## 🔗 Enlaces a Archivos Clave

### Must-Read Documents
- [📖 CODIGO_FUNCIONALIDADES_DETALLADO.md](CODIGO_FUNCIONALIDADES_DETALLADO.md) - **Más importante**
- [🚀 MANUAL_RAPIDO_QyA.md](MANUAL_RAPIDO_QyA.md) - Referencia rápida
- [📊 FEATURES_ANALYSIS.md](FEATURES_ANALYSIS.md) - Análisis técnico
- [⚡ FEATURES_QUICK_REFERENCE.md](FEATURES_QUICK_REFERENCE.md) - Resumen tablas

### Guías del Proyecto
- [Guia de Ejecucion Linux.md](Guia de Ejecucion Linux.md) - Cómo correr
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) - Arquitectura
- [docs/API_REFERENCE.md](docs/API_REFERENCE.md) - APIs
- [SETUP.md](SETUP.md) - Setup inicial

### Archivos de Código Importantes
- **Frontend Principal:** `frontend/src/pages/Dashboard.jsx`
- **Crear Personaje:** `frontend/src/components/shared/CharacterForm.jsx`
- **Backend Auth:** `backend/routers/auth.py`
- **Backend Personajes:** `backend/routers/player.py`
- **API Service:** `frontend/src/services/api.js`
- **Schemas:** `backend/models/schemas.py`

---

## 📈 Complejidad por Tema

```
Fácil (Comienza aquí) →
  - Dashboard (lectura de lista)
  - Editar nombre de campaña
  - Ver personaje

Intermedio →
  - Crear personaje
  - Auto-save
  - Validación

Complejo →
  - Combate en tiempo real (WebSocket)
  - Análisis IA de notas (Gemini)
  - Generar NPCs

Muy Complejo →
  - Sincronización multi-usuario
  - Manejo de errores distribuido
  - Escalabilidad con muchas campañas
```

---

## 💡 Preguntas Frecuentes Sobre Documentación

### P: ¿Cuál documento debo leer primero?
R: `Guia de Ejecucion Linux.md` (ejecuta el proyecto), luego `CODIGO_FUNCIONALIDADES_DETALLADO.md`.

### P: ¿Dónde está la referencia de APIs?
R: `FEATURES_ANALYSIS.md` o ejecuta `http://localhost:8000/docs` (Swagger automático).

### P: ¿Los documentos están desactualizados?
R: Se actualizan cuando hay cambios en el código. Última actualización: 2026-05-22.

### P: ¿Hay documentación de deployment?
R: Sí, en `docs/DEPLOYMENT_RAILWAY.md` y `VERCEL_DEPLOYMENT.md`.

### P: ¿Cómo contribuyo a documentación?
R: Edita archivos .md en la raíz o en `docs/` y haz commit.

---

## 🎯 Resumen Ejecutivo

**Dungeon Assistant** es una aplicación D&D 5e colaborativa con:

| Aspecto | Detalles |
|--------|----------|
| **Frontend** | React + Vite + Tailwind |
| **Backend** | FastAPI + Python |
| **Base de Datos** | Supabase (PostgreSQL) |
| **Tiempo Real** | Socket.io (WebSocket) |
| **IA** | Gemini API (generación NPCs, análisis notas) |
| **Autenticación** | JWT tokens |
| **Hosting** | Vercel (Frontend) + Railway/Render (Backend) |

**Funcionalidades Clave:**
1. ✅ Gestión de personajes D&D 5e
2. ✅ Campañas colaborativas
3. ✅ Combate en tiempo real
4. ✅ Notas con análisis IA
5. ✅ Generación de NPCs con IA
6. ✅ Búsqueda de reglas D&D

**Próximos Pasos:**
- Leer `CODIGO_FUNCIONALIDADES_DETALLADO.md` para entender flujos
- Ejecutar proyecto con `Guia de Ejecucion Linux.md`
- Explorar código en VS Code
- Hacer cambio pequeño para practicar

---

**¿Necesitas más ayuda? Revisa los documentos específicos listados arriba.** 🚀