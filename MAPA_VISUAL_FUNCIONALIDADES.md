# 🗺️ Mapa Visual de Funcionalidades

**Guía Visual**: Dónde está cada funcionalidad en el código y cómo interactúan.

---

## 🏗️ Arquitectura en Árbol

```
┌─────────────────────────────────────────────────────────────────┐
│                    USUARIO ACCEDE A APP                         │
│                   http://localhost:5173                         │
└────────────────────────┬────────────────────────────────────────┘
                         │
         ┌───────────────┴───────────────┐
         │                               │
    ┌────▼──────────┐          ┌────────▼─────────┐
    │ No Autenticado│          │  Autenticado     │
    └────┬──────────┘          └────────┬─────────┘
         │                              │
    ┌────▼──────────┐            ┌──────▼──────────────┐
    │ Login.jsx     │            │ Dashboard.jsx       │
    │ Register      │            │ - Mis Campañas      │
    └────┬──────────┘            │ - Mis Personajes    │
         │                       │ - Nueva Campaña     │
         │ ↓ Autenticado         │ - Nuevo Personaje   │
         │                       └──────┬──────────────┘
         │                              │
         └──────────────┬───────────────┘
                        │
              ┌─────────▼──────────────────────┐
              │   OPCIONES PRINCIPALES         │
              └────────┬─────────────────────────┘
                       │
        ┌──────────────┼──────────────────────────────┐
        │              │                              │
   ┌────▼────┐   ┌─────▼──────┐            ┌──────────▼───────┐
   │ Campaña  │   │ Personaje  │            │ Crear Personaje  │
   │ Existente│   │ Existente  │            │                  │
   └────┬─────┘   └─────┬──────┘            └──────────┬────────┘
        │                │                             │
   ┌────▼────────────────────────────────────────────────▼──────┐
   │          CampaignView.jsx (Dentro de Campaña)              │
   │ ┌────────────────────────────────────────────────────────┐ │
   │ │ TABS DISPONIBLES:                                      │ │
   │ └────────────────────────────────────────────────────────┘ │
   └───┬─────────┬──────────┬───────────┬────────────┬──────────┘
       │         │          │           │            │
  ┌────▼─┐  ┌───▼────┐ ┌───▼────┐ ┌───▼─────┐ ┌───▼────────┐
  │Notas │  │ NPCs   │ │ Combate│ │Miembros │ │Configuración
  │Tab   │  │ Tab    │ │ Tab    │ │ Tab     │ │ Tab
  └──────┘  └────────┘ └────────┘ └─────────┘ └─────────────┘
```

---

## 📍 Ubicación de Funcionalidades en el Código

```
FRONTEND (frontend/src/)
│
├─ pages/ (Páginas principales)
│  ├─ Login.jsx ━━━━━━━━━━━━━━━━━ Autenticación
│  ├─ Dashboard.jsx ━━━━━━━━━━━━ Hub, listar campañas/personajes
│  ├─ CreateCharacter.jsx ━━━━━ Crear personaje
│  └─ CampaignView.jsx ━━━━━━━ Dentro de campaña (contiene tabs)
│
├─ components/ (Componentes reutilizables)
│  ├─ shared/
│  │  ├─ CharacterForm.jsx ━━━━ Formulario personaje (200+ líneas)
│  │  ├─ CharacterSheet5e.jsx ━ Ver personaje
│  │  ├─ ProtectedRoute.jsx ━━ Rutas privadas (login requerido)
│  │  └─ LoadingSpinner.jsx ━━ Indicador de carga
│  │
│  ├─ campaign/ (Dentro de CampaignView)
│  │  ├─ NotesTab.jsx ━━━━━━━ Tomar notas de sesión
│  │  │  ├─ NotesInput.jsx ━━ Input para escribir nota
│  │  │  ├─ NoteItem.jsx ━━━ Renderizar nota individual
│  │  │  └─ NotesSidebar.jsx ━ Lista de sesiones
│  │  │
│  │  ├─ NpcsTab.jsx ━━━━━━━ Generar y gestionar NPCs
│  │  │  ├─ NpcsSidebar.jsx ━ Lista de NPCs
│  │  │  ├─ NpcDetail.jsx ━━ Detalles de NPC
│  │  │  └─ DeleteNpcModal.jsx ━ Confirmar eliminación
│  │  │
│  │  ├─ LiveInitiativeTracker.jsx ━ Combate en tiempo real
│  │  │  └─ Emisión de eventos WebSocket
│  │  │
│  │  ├─ MembersTab.jsx ━━━━ Ver miembros campaña
│  │  │  └─ Mostrar roles (GM/PLAYER)
│  │  │
│  │  ├─ SettingsTab.jsx ━━ Configuración campaña
│  │  │  └─ Regenerar código invitación
│  │  │
│  │  └─ AssistantTab.jsx ━━ IA asistente (chat)
│  │
│  ├─ sheet/ (Detalles de personaje)
│  │  ├─ AbilityScores.jsx ━━ Stats (STR, DEX, etc)
│  │  ├─ CombatStats.jsx ━━ HP, AC, iniciativa
│  │  ├─ SkillList.jsx ━━━ Habilidades
│  │  ├─ EquipmentPanel.jsx ━ Equipamiento
│  │  ├─ Spellcasting.jsx ━━ Hechizos
│  │  └─ BackstoryPanel.jsx ━ Trasfondo
│  │
│  └─ dashboard/ (Componentes del Dashboard)
│     ├─ CampaignCard.jsx ━━ Tarjeta de campaña
│     ├─ CreateCharacterView.jsx ━ Modal crear
│     └─ Sidebar.jsx ━━━━ Navegación
│
├─ services/
│  └─ api.js ━━━━━━━━━━━ Llamadas HTTP a backend
│     ├─ authAPI.login()
│     ├─ characterAPI.create()
│     ├─ campaignAPI.list()
│     ├─ sessionAPI.addNote()
│     ├─ npcAPI.generate()
│     └─ ...
│
├─ store/
│  └─ useAuthStore.js ━━ Estado global (Zustand)
│     ├─ token
│     ├─ user
│     └─ logout()
│
├─ hooks/
│  ├─ useDndData.js ━━━ Datos D&D 5e locales
│  │  ├─ races
│  │  ├─ classes
│  │  └─ backgrounds
│  │
│  └─ useDnd5eAPI.js ━ Funciones D&D
│     ├─ calculateBaseStats()
│     └─ calculateMaxHP()
│
└─ data/
   └─ encyclopedia/
      ├─ equipment.json ━━ Equipo (local)
      ├─ spells.json ━━━ Hechizos (local)
      └─ traits.json ━━━ Rasgos (local)


BACKEND (backend/)
│
├─ main.py ━━━━━━━━━━━━ Punto de entrada, setup Socket.io
│
├─ routers/ (Endpoints por dominio)
│  ├─ auth.py ━━━━━━ POST /api/auth/login, register
│  │
│  ├─ player.py ━━━━ POST /api/characters (crear personaje)
│  │  ├─ GET /api/characters/{id}
│  │  ├─ PUT /api/characters/{id} (editar)
│  │  └─ POST /api/characters/{id}/ocr (OCR)
│  │
│  ├─ campaigns.py ━ POST /api/campaigns
│  │  ├─ GET /api/campaigns
│  │  ├─ POST /api/campaigns/join (código invitación)
│  │  └─ GET /api/campaigns/{id}/members
│  │
│  ├─ sessions.py ━ POST /api/sessions/{id}/notes
│  │  ├─ Envía nota a Gemini para análisis
│  │  ├─ Retorna items, criaturas, NPCs detectados
│  │  └─ Guarda en session_notes tabla
│  │
│  ├─ npcs.py ━━━━ POST /api/npcs/generate
│  │  ├─ Envía prompt a Gemini
│  │  ├─ Gemini genera JSON con NPC
│  │  └─ Guarda en npcs tabla
│  │
│  └─ dnd5e.py ━━━━ GET /api/dnd5e/races, etc
│     └─ Consulta cache o dnd5eapi.co
│
├─ models/
│  └─ schemas.py ━━━━━ Pydantic schemas (validación)
│     ├─ UserLogin
│     ├─ CharacterCreate
│     ├─ CampaignCreate
│     └─ NoteCreate
│
├─ middleware/
│  └─ auth.py ━━━━━ Validación JWT
│     └─ get_current_user() ← Se usa en TODOS los endpoints protegidos
│
├─ services/
│  ├─ supabase.py ━━ Conexión a BD
│  │  └─ get_supabase()
│  │
│  ├─ gemini.py ━━━ Integración Gemini API
│  │  ├─ GeminiService.generate_npc()
│  │  ├─ GeminiService.analyze_note()
│  │  └─ GeminiService.generate_trait()
│  │
│  └─ socketio.py ━ Manejo de WebSocket
│     ├─ initiative_rolled event
│     ├─ combat_started event
│     └─ turn_changed event
│
└─ requirements.txt ━━ Dependencias Python
   ├─ FastAPI
   ├─ python-socketio
   ├─ google-generativeai (Gemini)
   ├─ supabase
   └─ ...


DATABASE (Supabase/PostgreSQL)
│
├─ Tablas de Negocio
│  ├─ users ━━━━━━━━━━━━ Cuentas de usuario
│  │  ├─ id (UUID, PK)
│  │  ├─ email ━━━━━━━━ Único, requerido
│  │  ├─ username ━━━━ Único, requerido
│  │  ├─ password_hash ━ Bcrypt (NUNCA plaintext)
│  │  └─ created_at
│  │
│  ├─ campaigns ━━━━━━ Campañas de juego
│  │  ├─ id (UUID, PK)
│  │  ├─ name ━━━━━━ Nombre de campaña
│  │  ├─ created_by_user_id (FK users)
│  │  ├─ invitation_code ━ 6 caracteres, único
│  │  └─ lore_summary ━━ Descripción
│  │
│  ├─ campaign_members ━ Relación usuarios-campañas
│  │  ├─ campaign_id (FK)
│  │  ├─ user_id (FK)
│  │  ├─ role ━━ "GM" o "PLAYER"
│  │  └─ joined_at
│  │
│  ├─ characters ━━━━ Personajes D&D 5e
│  │  ├─ id (UUID, PK)
│  │  ├─ user_id (FK)
│  │  ├─ campaign_id (FK, nullable)
│  │  ├─ name, race, class_ ━━ Básicos
│  │  ├─ level, hp_max, hp_current ━ Combate
│  │  ├─ stats (JSONB) ━━━━━━━ {STR, DEX, ...}
│  │  ├─ equipment (JSONB array) ━ Inventario
│  │  ├─ skills (JSONB) ━━━━━ {acrobatics, ...}
│  │  ├─ spellcasting (JSONB) ━ Hechizos
│  │  └─ active_status ━━━ "alive", "dead", etc
│  │
│  ├─ sessions ━━━━ Sesiones de juego
│  │  ├─ id (UUID, PK)
│  │  ├─ campaign_id (FK)
│  │  ├─ session_number ━ 1, 2, 3...
│  │  ├─ title ━━ Nombre de sesión
│  │  ├─ is_active ━ ¿Actualmente en juego?
│  │  └─ started_at, ended_at
│  │
│  ├─ session_notes ━━━ Notas de sesión
│  │  ├─ id (UUID, PK)
│  │  ├─ session_id (FK)
│  │  ├─ content ━━ Texto de la nota
│  │  ├─ analysis (JSONB) ━ {items[], creatures[], ...}
│  │  │  └─ Generado por Gemini
│  │  └─ is_private ━ Visible solo a GM/autor
│  │
│  ├─ npcs ━━━━━ Personajes IA generados
│  │  ├─ id (UUID, PK)
│  │  ├─ campaign_id (FK)
│  │  ├─ name ━━ Nombre NPC
│  │  ├─ personality (text) ━ Personalidad
│  │  ├─ backstory (text) ━ Trasfondo
│  │  ├─ traits (JSONB) ━ {skills, fears, desires, secrets}
│  │  └─ created_by_user_id (FK)
│  │
│  ├─ combat_state ━━ Estado de combate
│  │  ├─ campaign_id (FK)
│  │  ├─ session_id (FK)
│  │  ├─ character_id (FK)
│  │  ├─ initiative_roll ━ Resultado de tirada
│  │  ├─ turn_order ━ 1, 2, 3...
│  │  ├─ hp_current ━ HP actual (puede diferir de character)
│  │  └─ is_active ━ ¿En su turno?
│  │
│  └─ character_history ━ Auditoría de cambios
│     ├─ character_id (FK)
│     ├─ change_type ━ "level_up", "hp_change", etc
│     ├─ old_value (JSONB)
│     ├─ new_value (JSONB)
│     └─ changed_at
│
└─ Tablas de Referencia
   ├─ feature_registry ━ Cache de dnd5eapi.co
   │  └─ races, classes, backgrounds
   │
   └─ creatures ━━━━ Criaturas D&D (cached)
      └─ Data de Open5e API
```

---

## 🔄 Flujo de Datos Principal

```
┌──────────────────────────────────────────────────────────────────┐
│ USUARIO CREA PERSONAJE                                           │
│                                                                  │
│  1. Frontend (React)                                             │
│     CharacterForm.jsx:                                           │
│     - Usuario llena formulario                                   │
│     - onChange actualiza state: setFormData({...})               │
│     - useEffect con debounce auto-guarda cada 500ms              │
│     - Click GUARDAR → handleSubmit()                             │
│                                                                  │
│  2. Frontend prepara request                                     │
│     - Valida con isFormValid()                                   │
│     - Si falta datos → botón deshabilitado                       │
│     - Si OK → characterAPI.create(data)                          │
│                                                                  │
│  3. Network                                                      │
│     POST http://localhost:8000/api/characters                    │
│     Headers: {                                                   │
│       Authorization: "Bearer {JWT_TOKEN}",                       │
│       Content-Type: "application/json"                           │
│     }                                                            │
│     Body: {                                                      │
│       name: "Aragorn",                                           │
│       race: "Human",                                             │
│       class_: "Ranger",                                          │
│       ... (200+ campos)                                          │
│     }                                                            │
│                                                                  │
│  4. Backend (FastAPI) recibe request                             │
│     main.py → routers.player:create_character()                  │
│                                                                  │
│  5. Middleware valida JWT                                        │
│     auth.py:get_current_user()                                   │
│     - Extrae token del header                                    │
│     - Decodifica JWT                                             │
│     - Si inválido → HTTP 401, request termina aquí              │
│     - Si válido → extrae user_id, continúa                      │
│                                                                  │
│  6. Pydantic Validation                                          │
│     schemas.CharacterCreate:                                     │
│     - Valida types (str, int, etc)                               │
│     - Valida rangos (level 1-20, hp >= 0, etc)                  │
│     - Si falla → HTTP 422 con errores                            │
│                                                                  │
│  7. Backend prepara insert                                       │
│     character_data = {                                           │
│       ...validated_data,                                         │
│       user_id: current_user["id"],  ← De JWT                    │
│       created_at: now()                                          │
│     }                                                            │
│                                                                  │
│  8. Database Insert (Supabase)                                   │
│     supabase.table("characters").insert(character_data)          │
│     → PostgreSQL crea UUID automático                            │
│     → Inserta fila                                               │
│     → Retorna {id, ...datos}                                     │
│                                                                  │
│  9. Backend Response                                             │
│     HTTP 201 Created                                             │
│     Body: {                                                      │
│       "data": {                                                  │
│         "id": "550e8400-e29b-41d4-a716-...",                    │
│         "name": "Aragorn",                                       │
│         ...                                                      │
│       }                                                          │
│     }                                                            │
│                                                                  │
│ 10. Frontend recibe response                                     │
│     handleSubmit() .then():                                      │
│     - setCharacterId(response.data.id)                           │
│     - setLoading(false)                                          │
│     - Muestra notificación: "✓ Personaje creado"                │
│                                                                  │
│ 11. Frontend redirección                                         │
│     if (campaignId) → navigate(`/campaign/${campaignId}`)        │
│     else → navigate("/dashboard")                                │
│                                                                  │
│ 12. Dashboard carga personajes                                   │
│     characterAPI.list() → GET /api/characters                    │
│     - Backend retorna todos del usuario                          │
│     - Nuevo personaje aparece en lista                           │
│     - React re-renderiza                                         │
│                                                                  │
│ ✅ PERSONAJE CREADO Y VISIBLE                                    │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🔌 Integración de Servicios Externos

```
┌─────────────────┐
│ APLICACIÓN      │
│ Dungeon Assist. │
└────────┬────────┘
         │
    ┌────┴────────────────────────────────────────────────────┐
    │                                                           │
    ▼                                                           ▼
┌──────────────────────┐                      ┌──────────────────────┐
│  Gemini API          │                      │  dnd5eapi.co         │
│  (Google)            │                      │  (Open5e)            │
├──────────────────────┤                      ├──────────────────────┤
│ Análisis de notas    │                      │ Races                │
│ Generar NPCs         │                      │ Classes              │
│ Generar traits       │                      │ Spells               │
│ Chat asistente       │                      │ Equipment            │
│                      │                      │ Creatures            │
└──────────┬───────────┘                      └──────────┬───────────┘
           │                                             │
           └─────────────────┬──────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │ SUPABASE/       │
                    │ PostgreSQL      │
                    │ (Persistencia)  │
                    └────────────────┘
```

---

## 📡 Comunicación en Tiempo Real (WebSocket)

```
Cuando algo ocurre en combate:

Frontend A (GM)              Backend (Socket.io)              Frontend B (Jugador)
│                                    │                              │
│─ Rola iniciativa ──────────────→  │                              │
│  socket.emit("roll_initiative")   │                              │
│                                    ├─ Valida                      │
│                                    ├─ Guarda en BD                │
│                                    ├─ Broadcast a todos ──────→  │
│                                    │  socket.emit("init_rolled")  │
│                                    │  {character, roll, total}    │
│                                    │                              ├─ Recibe evento
│                                    │                              ├─ Actualiza UI
│                                    │                              ├─ Se muestra iniciativa
│                                    │                              │
│ (Recibe el mismo evento)           │                              │
├─ Actualiza UI (ambos ven lo mismo) │                              │
│                                    │                              │

Esto ocurre para:
✓ Tiradas de iniciativa
✓ Cambios de turno
✓ Actualizaciones de HP
✓ Cambios de estado (muerto, inconsciente)
✓ Fin de combate
```

---

## 🎨 Diseño de Componentes (Composition)

```
┌─────────────────────────────────────────────────────────────┐
│ CampaignView.jsx (Contenedor Principal)                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ TabBar                                               │   │
│ │ [Notas] [NPCs] [Combate] [Miembros] [Config]        │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ ACTIVE TAB CONTENT                                   │   │
│ │                                                       │   │
│ │ ┌─ NotesTab.jsx ─────────────────────────────────┐  │   │
│ │ │ ┌──────────────────┐     ┌────────────────┐   │  │   │
│ │ │ │ NotesSidebar     │     │ NotesInput     │   │  │   │
│ │ │ │ (lista sesiones) │ +   │ (escribir)     │   │  │   │
│ │ │ └──────────────────┘     ├────────────────┤   │  │   │
│ │ │                          │ NoteItem[]     │   │  │   │
│ │ │                          │ (con análisis) │   │  │   │
│ │ │                          └────────────────┘   │  │   │
│ │ └─────────────────────────────────────────────────┘  │   │
│ │                                                       │   │
│ │ ┌─ NpcsTab.jsx ──────────────────────────────────┐  │   │
│ │ │ ┌──────────────┐     ┌──────────────────────┐  │  │   │
│ │ │ │ NpcsSidebar  │     │ NpcDetail.jsx        │  │  │   │
│ │ │ │ (lista NPCs) │ +   │ (editar / detalles)  │  │  │   │
│ │ │ └──────────────┘     │ + GenerateButton     │  │  │   │
│ │ │                      └──────────────────────┘  │  │   │
│ │ └─────────────────────────────────────────────────┘  │   │
│ │                                                       │   │
│ │ ┌─ LiveInitiativeTracker.jsx ─────────────────┐  │   │
│ │ │ D20 Animation                                │  │   │
│ │ │ ├─ Roller                                   │  │   │
│ │ │ └─ Results: [Initiative Order List]         │  │   │
│ │ └─────────────────────────────────────────────────┘  │   │
│ │ ... (otros tabs)                                     │   │
│ │                                                       │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔐 Flujo de Seguridad

```
┌─────────────────────────────────────────────────────┐
│ USUARIO HACE REQUEST AL BACKEND                     │
│                                                     │
│ GET /api/characters/{id}                            │
│ Headers: {                                          │
│   Authorization: "Bearer eyJhbGc..."                │
│ }                                                   │
└────────────────────┬────────────────────────────────┘
                     │
         ┌───────────▼──────────┐
         │ Middleware: auth.py  │
         │ get_current_user()   │
         └───────────┬──────────┘
                     │
        ┌────────────▼──────────────┐
        │ Extrae token del header   │
        │ "Bearer " + token         │
        └────────────┬──────────────┘
                     │
        ┌────────────▼─────────────────┐
        │ Decodifica JWT               │
        │ jwt.decode(token, SECRET)    │
        │                              │
        │ Si error → HTTP 401          │
        │ Si OK → extrae payload       │
        └────────────┬─────────────────┘
                     │
        ┌────────────▼──────────────────┐
        │ Verifica expiración          │
        │ if exp < now() → inválido     │
        │                              │
        │ Si error → HTTP 401          │
        │ Si OK → continúa             │
        └────────────┬──────────────────┘
                     │
        ┌────────────▼──────────────────┐
        │ Extrae user_id del token     │
        │ current_user = {id, email}   │
        │                              │
        │ Retorna current_user         │
        └────────────┬──────────────────┘
                     │
        ┌────────────▼──────────────────┐
        │ Endpoint recibe current_user  │
        │ @router.get(...)             │
        │ def endpoint(...,            │
        │   current_user: dict =       │
        │   Depends(get_current_user)) │
        │                              │
        │ Ahora puede:                 │
        │ - Usar current_user["id"]    │
        │ - Verificar permisos         │
        │ - Filtrar datos por usuario  │
        └──────────────────────────────┘
```

---

## 📊 Flujo de Datos (Inicio a Fin)

```
┌──────────────┐
│ Usuario      │ (Persona usando app)
└───────┬──────┘
        │
        ▼ (Abre browser)
┌──────────────────────────────────────┐
│ Frontend (React en Vite)             │ (http://localhost:5173)
│ - componentes .jsx                   │
│ - hooks, state, stores               │
│ - llamadas API.js                    │
└───────┬──────────────────────────────┘
        │
        ▼ (HTTP + WebSocket)
      🌐
        │
        ▼
┌──────────────────────────────────────┐
│ Backend (FastAPI Python)             │ (http://localhost:8000)
│ - routers/*.py (endpoints)           │
│ - schemas.py (validación)            │
│ - services/*.py (lógica)             │
│ - middleware/auth.py (JWT)           │
│ - Socket.io (tiempo real)            │
└───────┬──────────────────────────────┘
        │
        ▼ (SQL + SQL)
┌──────────────────────────────────────┐
│ Supabase / PostgreSQL                │ (Persistencia)
│ - users, campaigns, characters       │
│ - sessions, notes, npcs              │
│ - combat_state, history              │
│ - feature_registry (caché)           │
└──────────────────────────────────────┘

Servicios externos:
│
├─ Gemini API (IA) ────── Análisis, generación
│
├─ dnd5eapi.co ────────── Razas, clases, stats
│
└─ Supabase Storage ───── Imágenes, archivos
```

---

## ✅ Checklist: Cómo Todo Conecta

- [ ] Usuario abre app → Frontend/React se renderiza
- [ ] Hace login → Credenciales van al Backend
- [ ] Backend valida en BD → Genera JWT
- [ ] Frontend guarda JWT en localStorage
- [ ] JWT se incluye en próximos requests en header
- [ ] Cada endpoint valida JWT con middleware
- [ ] Usuario navega → React Router cambia página
- [ ] Componentes se montan y hacen requests API
- [ ] Backend procesa, valida con Pydantic, consulta BD
- [ ] BD retorna datos
- [ ] Backend retorna JSON
- [ ] Frontend recibe, actualiza state React
- [ ] React re-renderiza automáticamente
- [ ] Usuario ve cambios en UI

---

**Ver también:**
- [CODIGO_FUNCIONALIDADES_DETALLADO.md](CODIGO_FUNCIONALIDADES_DETALLADO.md) - Flujos detallados
- [MANUAL_RAPIDO_QyA.md](MANUAL_RAPIDO_QyA.md) - Preguntas rápidas
- [FEATURES_ANALYSIS.md](FEATURES_ANALYSIS.md) - Análisis técnico