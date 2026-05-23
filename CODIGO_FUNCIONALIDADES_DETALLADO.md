# 📚 Dungeon Assistant - Guía Detallada de Funcionalidades

**Documento Completo**: Explicación de cómo funcionan las principales características del sistema, dónde se almacenan los datos, y cómo interactúan los componentes.

---

## 📋 Tabla de Contenidos

1. [Flujo: Crear Personaje](#flujo-crear-personaje)
2. [Flujo: Login/Autenticación](#flujo-loginautenticación)
3. [Flujo: Crear Campaña](#flujo-crear-campaña)
4. [Flujo: Tomar Notas en Sesión](#flujo-tomar-notas-en-sesión)
5. [Flujo: Combate e Iniciativa](#flujo-combate-e-iniciativa)
6. [Flujo: Generar NPCs](#flujo-generar-npcs)
7. [Estructura de Datos](#estructura-de-datos)
8. [Componentes Clave](#componentes-clave)
9. [Backend APIs](#backend-apis)
10. [Preguntas Frecuentes](#preguntas-frecuentes)

---

## Flujo: Crear Personaje

### 🎯 Pregunta del Usuario
> "Cuando creo un personaje, ¿dónde se guardan los datos que ingreso? ¿Qué componentes participan?"

### 📍 Flujo Completo

```
Usuario hace click en "Crear Personaje"
    ↓
Frontend: Se abre /create-character
    ↓
Componente: CreateCharacter.jsx (frontend/src/pages/CreateCharacter.jsx)
    ↓
Renderiza: CharacterForm.jsx (frontend/src/components/shared/CharacterForm.jsx)
    ↓
Usuario llena formulario:
  - Nombre: "Aragorn"
  - Raza: "Human"
  - Clase: "Ranger"
  - Stats: STR 15, DEX 14, CON 13...
  - HP Máximo: 45
  - AC: 16
  - Nivel: 5
    ↓
Usuario hace click en GUARDAR
    ↓
Validación Frontend (isFormValid() en CharacterForm.jsx):
  ✓ Nombre no vacío
  ✓ Raza seleccionada
  ✓ Clase seleccionada
  ✓ HP válido
  ✓ Level 1-20
    ↓
Envío POST a Backend:
  POST /api/characters
  Headers: { Authorization: "Bearer {token}" }
  Body: {
    name: "Aragorn",
    race: "Human",
    class_: "Ranger",
    level: 5,
    hp_max: 45,
    hp_current: 45,
    hp_temporary: 0,
    armor_class: 16,
    stats: { strength: 15, dexterity: 14, constitution: 13, ... },
    background: "Ranger of the North",
    alignment: "Neutral Good",
    saving_throws: { ... },
    skills: { ... },
    equipment: [ ... ],
    campaign_id: null
  }
    ↓
Backend: routers/player.py - create_character()
    ↓
Validación Backend (Pydantic Schema):
  - CharacterCreate schema en models/schemas.py
  - Valida tipos, longitudes, rangos
  - Si falla → HTTP 422 con error
    ↓
Si validación OK:
    ↓
Insertar en Supabase:
  Tabla: "characters"
  Campos: name, race, class_, level, hp_max, hp_current,
          armor_class, stats (JSON), skills (JSON), etc.
  Retorna: { id: "uuid", ...datos_creados }
    ↓
Frontend recibe respuesta:
  { 
    data: {
      id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      name: "Aragorn",
      race: "Human",
      ...
    }
  }
    ↓
Frontend guarda en estado:
  setCharacterId(response.data.id)
    ↓
Redirección a:
  - Si hay campaignId → /campaign/{campaignId}
  - Si no → /dashboard
    ↓
✅ Personaje creado y visible en lista
```

### 📁 Archivos Involucrados

**Frontend:**
```
frontend/src/
├── pages/
│   └── CreateCharacter.jsx          ← Página principal
├── components/
│   ├── shared/
│   │   └── CharacterForm.jsx        ← Formulario con 200+ líneas
│   ├── sheet/
│   │   ├── AbilityScores.jsx        ← Stats (STR, DEX, etc)
│   │   ├── CombatStats.jsx          ← HP, AC, etc
│   │   ├── SkillList.jsx            ← Skills
│   │   └── ...
│   └── CharacterCreation/
│       ├── CameraCapture.jsx        ← OCR para escanear
│       └── OCRReviewModal.jsx       ← Revisar OCR
└── services/
    └── api.js                        ← characterAPI.create()
```

**Backend:**
```
backend/
├── routers/
│   └── player.py                     ← POST /api/characters
├── models/
│   └── schemas.py                    ← CharacterCreate schema
└── middleware/
    └── auth.py                       ← Validar token JWT
```

**Base de Datos (Supabase):**
```
Tabla: characters
├── id (UUID, PK)
├── user_id (UUID, FK users)
├── campaign_id (UUID, FK campaigns, nullable)
├── name (text)
├── race (text)
├── class_ (text)
├── subclass (text, nullable)
├── level (integer, 1-20)
├── background (text)
├── alignment (text)
├── hp_max (integer)
├── hp_current (integer)
├── hp_temporary (integer)
├── armor_class (integer)
├── initiative (integer)
├── speed (integer)
├── proficiency_bonus (integer)
├── hit_dice (text)
├── hit_dice_used (integer)
├── passive_perception (integer)
├── inspiration (boolean)
├── stats (JSONB: {strength, dexterity, constitution, ...})
├── saving_throws (JSONB: {strength: {proficient: bool}, ...})
├── skills (JSONB: {acrobatics: {proficient, expertise}, ...})
├── death_saves (JSONB: {successes, failures})
├── equipment (JSONB array)
├── currency (JSONB: {copper, silver, gold, ...})
├── personality_traits (text)
├── ideals (text)
├── bonds (text)
├── flaws (text)
├── features_traits (text)
├── other_proficiencies (text)
├── spellcasting (JSONB)
├── attacks (JSONB array)
├── created_at (timestamp)
├── updated_at (timestamp)
└── active_status (text: "alive", "unconscious", "dead")
```

### 💾 Datos que se Guardan

**Ejemplo Real:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "user_id": "123e4567-e89b-12d3-a456-426614174000",
  "campaign_id": null,
  "name": "Aragorn",
  "race": "Human",
  "class_": "Ranger",
  "level": 5,
  "hp_max": 45,
  "hp_current": 45,
  "armor_class": 16,
  "stats": {
    "strength": 15,
    "dexterity": 14,
    "constitution": 13,
    "intelligence": 12,
    "wisdom": 14,
    "charisma": 11
  },
  "skills": {
    "acrobatics": {"proficient": false, "expertise": false},
    "animal_handling": {"proficient": true, "expertise": false},
    "athletics": {"proficient": true, "expertise": false},
    ...
  },
  "equipment": [
    {"name": "Longsword", "type": "Weapon", "weight": 3},
    {"name": "Leather Armor", "type": "Armor", "weight": 10}
  ],
  "created_at": "2026-05-22T10:30:00Z",
  "updated_at": "2026-05-22T10:30:00Z"
}
```

### 🔄 Auto-Guardado

**¿Cómo funciona el auto-guardado?**

1. Usuario edita campo en CharacterForm
2. Se dispara onChange → setFormData({...formData, [field]: value})
3. Se ejecuta useEffect con debounce de 500ms
4. Llama a `characterAPI.update(characterId, formData)`
5. Backend actualiza solo los campos que cambiaron
6. Si hay error → muestra notificación sin perder datos

**Archivo:** `frontend/src/components/shared/CharacterForm.jsx` (líneas ~1400-1450)

```javascript
const [autoSaveTimeout, setAutoSaveTimeout] = useState(null)

useEffect(() => {
  if (!characterId) return // No auto-save sin ID
  
  clearTimeout(autoSaveTimeout)
  
  const timeout = setTimeout(() => {
    handleAutoSave(formData)
  }, 500) // 500ms debounce
  
  setAutoSaveTimeout(timeout)
}, [formData])
```

---

## Flujo: Login/Autenticación

### 🎯 Pregunta del Usuario
> "¿Cómo funciona el login? ¿Dónde se guardan las credenciales? ¿Cómo se valida en cada request?"

### 📍 Flujo Completo

```
Usuario ingresa email y contraseña
    ↓
Componente: Login.jsx (frontend/src/pages/Login.jsx)
    ↓
Usuario hace click en "Iniciar Sesión"
    ↓
Validación Frontend:
  ✓ Email válido (formato)
  ✓ Contraseña no vacía
    ↓
Envío: POST /api/auth/login
Body: { email: "user@example.com", password: "secreto123" }
    ↓
Backend: routers/auth.py - login()
    ↓
Validación:
  ✓ Email existe en tabla "users"
  ✓ Contraseña coincide (bcrypt.verify)
  ✓ Cuenta activa
    ↓
Si OK → Genera JWT token
    - Header: { alg: "HS256", typ: "JWT" }
    - Payload: { user_id, email, iat, exp }
    - Expira en: 30 días
    ↓
Retorna al Frontend:
{
  access_token: "eyJhbGciOiJIUzI1NiIs...",
  user: {
    id: "123e4567...",
    email: "user@example.com",
    username: "aragorn"
  }
}
    ↓
Frontend guarda en localStorage:
  localStorage.setItem("auth_token", access_token)
  localStorage.setItem("auth_user", JSON.stringify(user))
    ↓
Frontend actualiza Zustand Store:
  useAuthStore.setToken(access_token)
  useAuthStore.setUser(user)
    ↓
Redirige a: /dashboard
    ↓
Próximos requests incluyen token:
  Headers: { Authorization: "Bearer {token}" }
    ↓
Validación Backend (middleware/auth.py):
  - Extrae token del header
  - Valida JWT (firma y expiración)
  - Si inválido → HTTP 401 Unauthorized
  - Si válido → Continúa con request
```

### 📁 Archivos Involucrados

**Frontend:**
```
frontend/src/
├── pages/
│   └── Login.jsx                     ← Formulario login
├── store/
│   └── useAuthStore.js              ← Zustand store (estado global)
└── services/
    └── api.js                        ← authAPI.login()
```

**Backend:**
```
backend/
├── routers/
│   └── auth.py                       ← POST /api/auth/login
├── middleware/
│   └── auth.py                       ← get_current_user()
└── models/
    └── schemas.py                    ← UserLogin schema
```

**Base de Datos:**
```
Tabla: users
├── id (UUID, PK)
├── email (text, unique)
├── username (text, unique)
├── password_hash (text)              ← Bcrypt hash, NUNCA password plaintext
├── created_at (timestamp)
├── last_login (timestamp)
└── is_active (boolean)
```

### 🔐 Seguridad

**¿Dónde se valida el token?**

1. **Cada endpoint protegido** tiene `Depends(get_current_user)`
2. `get_current_user()` en `middleware/auth.py`:
   - Extrae el token del header Authorization
   - Lo valida con `jwt.decode(token, SECRET_KEY)`
   - Si falla → lanza HTTPException 401
   - Si OK → retorna user_id que se pasa al handler

**Ejemplo:**
```python
# backend/routers/player.py
@router.post("")
async def create_character(
    data: CharacterCreate,
    current_user: dict = Depends(get_current_user)  # ← Validación aquí
):
    # current_user contiene: {"id": "uuid", "email": "..."}
    character_data = {...}
    # Guardar con user_id del token
```

---

## Flujo: Crear Campaña

### 🎯 Pregunta del Usuario
> "¿Cómo se crea una campaña? ¿Qué es el código de invitación? ¿Cómo se relacionan usuarios y campañas?"

### 📍 Flujo Completo

```
Usuario hace click en "Crear Campaña"
    ↓
Componente: Dashboard.jsx
    ↓
Se abre Modal/Página de creación
    ↓
Usuario ingresa:
  - Nombre: "Aventura en Moria"
  - Descripción: "Una aventura épica..."
  - Nivel: 5-10
  - Escena inicial: "En una taberna..."
    ↓
Usuario hace click CREAR
    ↓
POST /api/campaigns
Body: {
  name: "Aventura en Moria",
  description: "Una aventura épica...",
  level_min: 5,
  level_max: 10,
  opening_scene: "En una taberna..."
}
Headers: { Authorization: "Bearer {token}" }
    ↓
Backend: routers/campaigns.py - create_campaign()
    ↓
Genera código de invitación:
  - 6 caracteres aleatorios (A-Z, 0-9)
  - Ej: "M0R1A2"
  - Único en la base de datos
    ↓
Inserta en Supabase:
  Tabla: campaigns
  ├── id: UUID
  ├── name: "Aventura en Moria"
  ├── description: "..."
  ├── created_by_user_id: {user_id}
  ├── invitation_code: "M0R1A2"
  └── created_at: now()
    ↓
Inserta en campaign_members:
  ├── campaign_id: {campaign_id}
  ├── user_id: {user_id}
  ├── role: "GM"  ← El creador es GM
  └── joined_at: now()
    ↓
Retorna al Frontend:
{
  id: "550e8400...",
  name: "Aventura en Moria",
  invitation_code: "M0R1A2",
  ...
}
    ↓
Frontend redirige a:
  /campaign/{campaign_id}
    ↓
✅ Campaña creada y listada en dashboard
```

### 📁 Archivos Involucrados

**Frontend:**
```
frontend/src/
├── pages/
│   ├── Dashboard.jsx                 ← Lista de campañas
│   └── CampaignView.jsx              ← Dentro de campaña
├── components/
│   └── dashboard/
│       ├── CampaignCard.jsx          ← Tarjeta de campaña
│       └── CreateCampaignModal.jsx   ← Modal crear
└── services/
    └── api.js                        ← campaignAPI.create()
```

**Backend:**
```
backend/
├── routers/
│   └── campaigns.py                  ← POST /api/campaigns
└── models/
    └── schemas.py                    ← CampaignCreate schema
```

**Base de Datos:**
```
Tabla: campaigns
├── id (UUID, PK)
├── name (text)
├── description (text)
├── created_by_user_id (UUID, FK users)
├── invitation_code (text, unique)
├── lore_summary (text, nullable)
├── created_at (timestamp)
└── updated_at (timestamp)

Tabla: campaign_members
├── id (UUID, PK)
├── campaign_id (UUID, FK campaigns)
├── user_id (UUID, FK users)
├── role (text: "GM" o "PLAYER")
├── joined_at (timestamp)
└── is_active (boolean)
```

### 🔑 Código de Invitación

**¿Cómo se usa?**

1. GM comparte código: "M0R1A2"
2. Jugador va a Dashboard → "Unirse a Campaña"
3. Ingresa código
4. Frontend: POST /api/campaigns/join?code=M0R1A2
5. Backend:
   - Busca campaña con invitation_code = "M0R1A2"
   - Si existe → Agrega usuario a campaign_members con role="PLAYER"
   - Si no existe → HTTP 404
6. Jugador aparece en lista de miembros

---

## Flujo: Tomar Notas en Sesión

### 🎯 Pregunta del Usuario
> "¿Cómo funcionan las notas? ¿El IA detecta automáticamente items y criaturas? ¿Dónde se guardan?"

### 📍 Flujo Completo

```
GM abre Campaña
    ↓
Hace click en tab "Notas"
    ↓
Componente: NotesTab.jsx (campaign/NotesTab.jsx)
    ↓
Se carga lista de sesiones:
  GET /api/sessions/campaign/{campaign_id}
    ↓
GM selecciona sesión existente o crea una nueva:
  POST /api/sessions
  Body: {
    campaign_id: "...",
    session_number: 5,
    title: "Batalla en el Puente de Khazad-dûm"
  }
    ↓
En NotesInput.jsx, GM escribe nota:
  "Los jugadores enfrentaron a 3 orcos. 
   Ganaron 150 XP cada uno. 
   Encontraron una Espada Larga +1"
    ↓
GM hace click en ENVIAR
    ↓
Validación Frontend:
  ✓ Texto no vacío
  ✓ Sesión activa
    ↓
POST /api/sessions/{session_id}/notes
Body: {
  content: "Los jugadores enfrentaron...",
  is_private: false  ← Visible a todos por defecto
}
    ↓
Backend: routers/sessions.py - add_note()
    ↓
Inserta en Supabase:
  Tabla: session_notes
  ├── id: UUID
  ├── session_id: {session_id}
  ├── user_id: {current_user_id}
  ├── content: "Los jugadores..."
  ├── is_private: false
  ├── created_at: now()
  └── analysis: null (por ahora)
    ↓
Backend envía texto a Gemini AI:
  Prompt: "Analiza esta nota de D&D y extrae:
           - Objetos mágicos encontrados
           - Criaturas encontradas
           - NPCs mencionados
           - Eventos importantes
           
           Nota: {content}"
    ↓
Gemini responde:
{
  items: ["Espada Larga +1"],
  creatures: ["3 Orcos"],
  npcs: [],
  events: ["Batalla ganada", "150 XP otorgado"]
}
    ↓
Backend actualiza nota con análisis:
  UPDATE session_notes
  SET analysis = {items: [...], creatures: [...], ...}
  WHERE id = {note_id}
    ↓
Frontend recibe nota con análisis:
{
  id: "...",
  content: "Los jugadores...",
  analysis: {
    items: ["Espada Larga +1"],
    creatures: ["3 Orcos"],
    ...
  }
}
    ↓
Frontend renderiza:
  - Nota principal
  - Items detectados con enlaces a encyclopedia
  - Criaturas detectadas con stats
  - Eventos importantes destacados
    ↓
✅ Nota guardada con análisis automático
```

### 📁 Archivos Involucrados

**Frontend:**
```
frontend/src/components/campaign/
├── NotesTab.jsx                      ← Pestana principal
├── notes/
│   ├── NotesInput.jsx                ← Input para escribir
│   ├── NoteItem.jsx                  ← Renderizar nota
│   └── NotesSidebar.jsx              ← Lista de sesiones
└── ...
```

**Backend:**
```
backend/
├── routers/
│   └── sessions.py                   ← POST /api/sessions/{id}/notes
├── services/
│   └── gemini.py                     ← GeminiService para análisis
└── models/
    └── schemas.py                    ← NoteCreate schema
```

**Base de Datos:**
```
Tabla: sessions
├── id (UUID, PK)
├── campaign_id (UUID, FK campaigns)
├── session_number (integer)
├── title (text)
├── date (date)
├── summary (text, nullable)
├── is_active (boolean)
├── started_at (timestamp)
├── ended_at (timestamp, nullable)
└── created_at (timestamp)

Tabla: session_notes
├── id (UUID, PK)
├── session_id (UUID, FK sessions)
├── user_id (UUID, FK users)
├── content (text)
├── is_private (boolean, default false)
├── analysis (JSONB: {items[], creatures[], npcs[], events[]})
└── created_at (timestamp)
```

### 🤖 Análisis Automático

**¿Cómo funciona la detección de items?**

1. Texto ingresado: "Encontraron una Espada Larga +1 en el tesoro"
2. Gemini API:
   - Usa el modelo "gemini-pro"
   - Prompt especial para D&D
   - Extrae entidades con contexto
3. Sistema busca en encyclopedia local:
   - `data/encyclopedia/equipment.json`
   - Busca coincidencias difusas (fuzzy matching)
   - Si encuentra → proporciona stats

---

## Flujo: Combate e Iniciativa

### 🎯 Pregunta del Usuario
> "¿Cómo funciona el rastreador de iniciativa? ¿Se actualiza en tiempo real?"

### 📍 Flujo Completo

```
Durante combate, GM abre "Iniciativa"
    ↓
Componente: LiveInitiativeTracker.jsx
    ↓
GM hace click "Rol de Iniciativa"
    ↓
Para cada personaje jugador:
    ↓
Frontend genera tirada:
  roll = Math.floor(Math.random() * 20) + 1  // d20
  modifier = character.dexterity_modifier
  total = roll + modifier
  
  Ejemplo: 14 + 3 = 17
    ↓
Componente rola automáticamente:
  - Animación de dado
  - Resultado: "17"
    ↓
Emisión WebSocket:
  event: "initiative_rolled"
  data: {
    character_id: "...",
    roll: 14,
    modifier: 3,
    total: 17,
    character_name: "Aragorn"
  }
    ↓
Backend recibe (Socket.io en main.py):
  Tabla: combat_state
  INSERT: {
    campaign_id: "...",
    character_id: "...",
    initiative_roll: 17,
    has_rolled: true,
    turn_order: null (calculado después)
  }
    ↓
Backend responde a todos en la sala:
  broadcast: "initiative_rolled"
  Todos los clientes reciben actualización
    ↓
Frontend actualiza lista en tiempo real:
  1. Aragorn (17)
  2. Legolas (15)
  3. Gimli (12)
  (sin regenerar, WebSocket lo hace)
    ↓
GM hace click "Iniciar Combate"
    ↓
Backend calcula orden de turnos:
  - Ordena por initiative DESC
  - Asigna turn_number
  - Establece current_turn = 1
    ↓
WebSocket: "combat_started"
  Todos ven: "¡Combate iniciado! Turno de Aragorn"
    ↓
GM toma acciones:
  - Ataque
  - Hechizo
  - Movimiento
  - Fin de turno
    ↓
Cada acción → WebSocket actualiza HP, estado, etc.
    ↓
Enemigos (si son NPCs generados con IA):
  - Atacan automáticamente
  - O el GM controla manualmente
    ↓
Combate continúa hasta:
  - Victoria (todos enemigos derrotados)
  - Derrota (todos jugadores inconscientes/muertos)
  - Huida
    ↓
✅ Combate finalizado
```

### 📁 Archivos Involucrados

**Frontend:**
```
frontend/src/components/
├── campaign/
│   └── LiveInitiativeTracker.jsx     ← Rastreador
└── shared/
    └── DiceBoxRollerResponsive.jsx   ← Animación de dados
```

**Backend:**
```
backend/
├── main.py                            ← Socket.io setup
├── sio_handlers/
│   └── initiative_handler.py          ← Eventos Socket.io
└── services/
    └── socketio.py                    ← Gestor de conexiones
```

**Base de Datos:**
```
Tabla: combat_state
├── id (UUID, PK)
├── campaign_id (UUID, FK campaigns)
├── session_id (UUID, FK sessions)
├── character_id (UUID, FK characters)
├── initiative_roll (integer)
├── modifier (integer)
├── total (integer, = roll + modifier)
├── turn_order (integer, null hasta iniciar)
├── hp_current (integer)
├── hp_temporary (integer)
├── has_rolled (boolean)
└── is_active (boolean)
```

### 🔄 WebSocket en Tiempo Real

**¿Cómo se actualizan todos los clientes?**

1. **Frontend A** (GM) rola iniciativa
2. Emite: `socket.emit("roll_initiative", {character_id, roll, total})`
3. **Backend** recibe en Socket.io handler
4. Valida y actualiza base de datos
5. **Broadcast** a todos en la sala: `io.to(campaign_id).emit("initiative_updated", data)`
6. **Frontend B, C, D** (todos los jugadores) reciben el evento
7. Actualizan la lista de iniciativa sin recarga

---

## Flujo: Generar NPCs

### 🎯 Pregunta del Usuario
> "¿Cómo se generan NPCs con IA? ¿Qué información se guarda?"

### 📍 Flujo Completo

```
GM abre tab NPCs
    ↓
Componente: NpcsTab.jsx
    ↓
GM ingresa prompt:
  "Crea un tabernero misterioso que conoce
   todos los secretos de la ciudad"
    ↓
GM hace click "Generar NPC"
    ↓
POST /api/npcs/generate
Body: {
  campaign_id: "...",
  prompt: "Crea un tabernero misterioso..."
}
    ↓
Backend: routers/npcs.py
    ↓
Envía a Gemini API:
  Prompt: "Crea un NPC D&D 5e con esto en mente:
           {user_prompt}
           
           Retorna JSON con:
           - name
           - race
           - class
           - personality
           - backstory
           - skills
           - fears
           - desires
           - secrets"
    ↓
Gemini genera:
{
  "name": "Malachai Shadowbrook",
  "race": "Half-Elf",
  "class": "Rogue",
  "personality": "Cauteloso pero carismático...",
  "backstory": "Fue un espía en su juventud...",
  "skills": ["Stealth", "Deception", "Insight"],
  "fears": ["Ser descubierto"],
  "desires": ["Venganza contra el sindicato del crimen"],
  "secrets": ["Tiene un hijo ilegítimo en la ciudad"]
}
    ↓
Backend inserta en Supabase:
  Tabla: npcs
  ├── id: UUID
  ├── campaign_id: "..."
  ├── name: "Malachai Shadowbrook"
  ├── race: "Half-Elf"
  ├── class: "Rogue"
  ├── personality: "Cauteloso..."
  ├── backstory: "Fue un espía..."
  ├── traits: {skills: [...], fears: [...], ...}
  └── created_by_user_id: {current_user}
    ↓
Frontend recibe:
{
  id: "...",
  name: "Malachai Shadowbrook",
  ...completo
}
    ↓
Frontend muestra en lista:
  - Nombre
  - Raza/Clase
  - Botones: Edit, Delete, Detalles
    ↓
GM puede hacer click en "Detalles":
    ↓
Componente: NpcDetail.jsx
    ↓
Muestra información completa:
  - Personalidad
  - Trasfondo
  - Habilidades
  - Miedos y deseos
  - Secretos
    ↓
GM puede generar más rasgos:
  POST /api/npcs/{id}/traits/generate
  Params: { trait_type: "appearance" o "mannerisms" }
    ↓
Gemini genera rasgo específico y se agrega
    ↓
✅ NPC disponible para usar en combate/roleplay
```

### 📁 Archivos Involucrados

**Frontend:**
```
frontend/src/components/campaign/
├── NpcsTab.jsx                       ← Tab principal
└── npcs/
    ├── NpcsSidebar.jsx               ← Lista
    ├── NpcDetail.jsx                 ← Detalles
    └── DeleteNpcModal.jsx            ← Confirmación
```

**Backend:**
```
backend/
├── routers/
│   └── npcs.py                       ← POST /api/npcs/generate
├── services/
│   └── gemini.py                     ← GeminiService
└── models/
    └── schemas.py                    ← NpcCreate schema
```

**Base de Datos:**
```
Tabla: npcs
├── id (UUID, PK)
├── campaign_id (UUID, FK campaigns)
├── created_by_user_id (UUID, FK users)
├── name (text)
├── race (text)
├── class (text, nullable)
├── personality (text)
├── backstory (text)
├── traits (JSONB: {skills[], fears[], desires[], secrets[]})
├── appearance (text, nullable)
├── mannerisms (text, nullable)
└── created_at (timestamp)
```

---

## Estructura de Datos

### 🗃️ Diagrama de Relaciones

```
┌─────────────┐
│   users     │
├─────────────┤
│ id (PK)     │
│ email       │
│ username    │
│ password_hash
└──────┬──────┘
       │
       ├─────────────────────────────────────┐
       │                                     │
       │ (1:N)                      (1:N)    │
       │                                     │
   ┌───▼──────────────┐        ┌────────────▼──┐
   │ characters       │        │ campaigns      │
   ├──────────────────┤        ├────────────────┤
   │ id (PK)          │        │ id (PK)        │
   │ user_id (FK)     │        │ created_by (FK)│
   │ campaign_id (FK) │        │ name           │
   │ name             │        │ invitation_code
   │ race, class      │        │ lore_summary   │
   │ stats (JSONB)    │        └────────┬───────┘
   │ equipment (JSONB)│                 │
   │ hp_max, hp_current              (M:N)
   │ skills (JSONB)   │                 │
   └────────┬─────────┘    ┌────────────▼───────────┐
            │              │ campaign_members       │
            │              ├────────────────────────┤
            │              │ campaign_id (FK)       │
            │              │ user_id (FK)           │
            │              │ role ("GM" / "PLAYER") │
            │              └────────────────────────┘
            │
            ├─────────────────────────────────────┐
            │ (1:N)                               │
            │                                     │
     ┌──────▼──────────┐            ┌────────────▼─────────┐
     │ sessions        │            │ character_history    │
     ├─────────────────┤            ├──────────────────────┤
     │ id (PK)         │            │ id (PK)              │
     │ campaign_id (FK)│            │ character_id (FK)    │
     │ session_number  │            │ change_type          │
     │ title           │            │ old_value (JSONB)    │
     │ date            │            │ new_value (JSONB)    │
     │ summary         │            │ changed_at           │
     │ is_active       │            └──────────────────────┘
     └────────┬────────┘
              │
              ├───────────────────┐
              │ (1:N)             │
              │                   │
         ┌────▼────────────┐  ┌───▼────────────┐
         │ session_notes   │  │ combat_state   │
         ├─────────────────┤  ├────────────────┤
         │ id (PK)         │  │ id (PK)        │
         │ session_id (FK) │  │ session_id (FK)│
         │ content (text)  │  │ character_id   │
         │ analysis (JSON) │  │ initiative     │
         │ is_private      │  │ hp_current     │
         └─────────────────┘  │ turn_order     │
                              └────────────────┘

Otras tablas:
├── npcs (campaign_id FK, created_by FK)
├── equipment (name, weight, rarity, etc)
├── spells (name, level, school, etc)
├── creatures (from dnd5eapi.co, cached)
└── feature_registry (races, classes, backgrounds)
```

---

## Componentes Clave

### 🏗️ Estructura Frontend

**Páginas Principales:**
```
frontend/src/pages/
├── Login.jsx                  ← Autenticación
├── Dashboard.jsx              ← Hub principal (campañas, personajes)
├── CreateCharacter.jsx        ← Crear personaje
├── CampaignView.jsx          ← Dentro de campaña (con tabs)
└── CampaignDetailPage.jsx    ← Detalles de campaña (alternativa)
```

**Componentes Reutilizables:**
```
frontend/src/components/
├── shared/
│   ├── CharacterForm.jsx           ← Formulario personaje
│   ├── CharacterSheet5e.jsx        ← Visualizar personaje
│   ├── ProtectedRoute.jsx          ← Rutas privadas
│   └── LoadingSpinner.jsx          ← Loading
├── sheet/
│   ├── AbilityScores.jsx           ← Stats
│   ├── CombatStats.jsx             ← HP, AC
│   ├── SkillList.jsx               ← Skills
│   └── ...
├── campaign/
│   ├── NotesTab.jsx                ← Notas
│   ├── NpcsTab.jsx                 ← NPCs
│   ├── MembersTab.jsx              ← Miembros
│   ├── AssistantTab.jsx            ← IA asistente
│   └── LiveInitiativeTracker.jsx   ← Combate
└── dashboard/
    ├── CampaignCard.jsx            ← Tarjeta campaña
    └── CreateCharacterView.jsx     ← Crear personaje modal
```

### 🔌 Gestión de Estado

**Zustand Store (frontend/src/store/):**
```javascript
// useAuthStore.js
- token: JWT token
- user: {id, email, username}
- logout(): limpia todo
- setToken()
- setUser()

// useEncyclopediaStore.js
- races, classes, backgrounds: data local
- spells: buscados online
- filtros activos
```

**Estado Local (React.useState):**
- FormData en componentes
- UI state (modales, tabs, etc)
- Cache local de búsquedas

---

## Backend APIs

### 🔌 Endpoints Principales

**Autenticación:**
```
POST /api/auth/register          ← Crear cuenta
POST /api/auth/login             ← Iniciar sesión
POST /api/auth/logout            ← Cerrar sesión
GET  /api/auth/me                ← Datos actuales
```

**Personajes:**
```
POST   /api/characters           ← Crear
GET    /api/characters           ← Listar mis personajes
GET    /api/characters/{id}      ← Detalles
PUT    /api/characters/{id}      ← Actualizar
DELETE /api/characters/{id}      ← Eliminar
PUT    /api/characters/{id}/status ← HP, estado
GET    /api/characters/{id}/history ← Cambios
```

**Campañas:**
```
POST   /api/campaigns            ← Crear
GET    /api/campaigns            ← Listar mis campañas
GET    /api/campaigns/{id}       ← Detalles
PATCH  /api/campaigns/{id}       ← Actualizar
DELETE /api/campaigns/{id}       ← Eliminar
POST   /api/campaigns/join       ← Unirse por código
GET    /api/campaigns/{id}/members ← Miembros
POST   /api/campaigns/{id}/regenerate-code ← Nuevo código
```

**Sesiones:**
```
POST   /api/sessions             ← Crear
GET    /api/sessions/campaign/{id} ← Listar sesiones
POST   /api/sessions/{id}/start  ← Iniciar
POST   /api/sessions/{id}/end    ← Finalizar
DELETE /api/sessions/{id}        ← Eliminar
```

**Notas:**
```
POST   /api/sessions/{id}/notes       ← Agregar nota
GET    /api/sessions/{id}/notes       ← Listar notas
PUT    /api/sessions/{id}/notes/{id}  ← Editar nota
DELETE /api/sessions/{id}/notes/{id}  ← Eliminar nota
```

**NPCs:**
```
GET    /api/npcs/campaign/{id}   ← Listar NPCs
POST   /api/npcs/generate        ← Generar con IA
GET    /api/npcs/{id}            ← Detalles
PUT    /api/npcs/{id}            ← Actualizar
DELETE /api/npcs/{id}            ← Eliminar
POST   /api/npcs/{id}/traits/generate ← Generar rasgo
```

**Combate:**
```
WebSocket events (Socket.io):
- initiative_rolled             ← Tirada hecha
- combat_started                ← Combate inició
- turn_changed                  ← Cambio de turno
- combat_ended                  ← Combate terminó
```

### 📦 Formato de Respuestas

**Success (HTTP 200):**
```json
{
  "data": {...},
  "message": "Operación exitosa"
}
```

**Error (HTTP 400/422/500):**
```json
{
  "detail": "Descripción del error"
}
```

---

## Preguntas Frecuentes

### ❓ ¿Dónde se almacenan los datos del usuario?

**Respuesta:** 
- En Supabase (PostgreSQL)
- Tabla `users`: email, username, password_hash
- Relacionada con `characters`, `campaigns`, `campaign_members`, etc.
- La contraseña se guarda con bcrypt hash, NUNCA en plaintext

---

### ❓ ¿Cómo se validan los datos?

**Respuesta:**
1. **Frontend:** JavaScript validaciones básicas en formularios
2. **Backend:** Pydantic schemas (models/schemas.py) validan tipos, rangos, etc.
3. **Database:** Constraints SQL (unique, NOT NULL, etc)

**Ejemplo:**
```python
# backend/models/schemas.py
class CharacterCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    race: str = Field(..., min_length=1)
    class_: str = Field(..., alias="class", min_length=1)
    level: int = Field(default=1, ge=1, le=20)
    hp_max: int = Field(..., ge=1)
    hp_current: int = Field(..., ge=0)
    # Si no cumple → HTTP 422 con errores
```

---

### ❓ ¿Cómo funciona el auto-guardado?

**Respuesta:**
1. Usuario edita un campo en CharacterForm
2. onChange dispara setFormData() (actualiza estado React)
3. useEffect con debounce de 500ms espera
4. Si el usuario sigue escribiendo, reinicia el timer
5. Cuando para 500ms → llama a characterAPI.update()
6. Backend actualiza en Supabase
7. Si hay error → muestra notificación pero mantiene datos locales

---

### ❓ ¿Qué sucede si pierdo la conexión internet?

**Respuesta:**
- Los datos locales en formData siguen disponibles
- No se puede guardar (auto-save fallará)
- Conexión Socket.io para combate/notas también se perderá
- Cuando vuelve la conexión, se reconecta automáticamente

---

### ❓ ¿Cómo se comunican el GM y los jugadores en tiempo real?

**Respuesta:**
- Socket.io (WebSocket wrapper)
- Backend escucha eventos en puerto 8000
- Cuando algo cambia (iniciativa, HP, etc):
  1. Cliente emite evento
  2. Backend lo procesa y persiste en BD
  3. Backend hace broadcast a toda la sala
  4. Todos los clientes reciben actualización
  5. React re-renderiza automáticamente

---

### ❓ ¿Cómo se genera contenido con IA?

**Respuesta:**
- Gemini API (Google)
- Prompts especializados para D&D 5e
- Retorna JSON estructurado
- Se almacena en Supabase
- El GM puede editar manualmente después

**Ejemplos:**
- Generar NPC completo
- Analizar notas para detectar items
- Generar rasgos específicos (apariencia, manierismos)

---

### ❓ ¿Cómo se sincroniza la iniciativa en combate?

**Respuesta:**
1. Cada personaje rola d20 + modificador
2. Se emite via Socket.io: `initiative_rolled`
3. Backend recibe y persiste en `combat_state`
4. Backend hace broadcast a todos: `initiative_updated`
5. Todos ven la lista actualizada sin recargar
6. GM ordena por iniciativa y comienza combate
7. WebSocket actualiza turnos en tiempo real

---

### ❓ ¿Qué ocurre cuando un jugador muere?

**Respuesta:**
1. Paladín tiene 0 HP
2. GM marca: `active_status = "dead"`
3. Frontend muestra: ⚠️ MUERTO
4. Se inserta en `character_history`:
   ```json
   {
     "change_type": "status_change",
     "old_value": "alive",
     "new_value": "dead"
   }
   ```
5. En combate: personaje no puede actuar más
6. Opcionalmente, se puede generar un nuevo personaje

---

### ❓ ¿Cómo se privatizan las notas?

**Respuesta:**
- Campo `is_private` en `session_notes`
- Si `is_private = true`:
  - Solo el GM y el autor pueden verla
  - No aparece en vista de jugadores
- Si `is_private = false`:
  - Todos en la campaña la ven

---

### ❓ ¿Dónde se almacenan los hechizos y items?

**Respuesta:**
1. **Local (JSON):**
   - `frontend/src/data/encyclopedia/`
   - spells.json, equipment.json, traits.json
   - Se cargan al iniciar la app
   - Fuzzy search local

2. **D&D 5e API externa:**
   - https://www.dnd5eapi.co/
   - Races, classes, backgrounds, etc.
   - Se cachea en Supabase tabla `feature_registry`
   - Permite búsqueda offline después

---

### ❓ ¿Cuáles son las tablas principales de Supabase?

**Respuesta:**
```
Esenciales:
├── users              (autenticación)
├── campaigns          (campañas)
├── campaign_members   (roles: GM/PLAYER)
├── characters         (personajes D&D)
├── sessions           (sesiones de juego)
├── session_notes      (notas con IA análisis)
├── npcs               (personajes IA)
├── combat_state       (iniciativa/combate)
└── character_history  (auditoría de cambios)

Referencia:
├── feature_registry   (razas, clases, fondos)
└── creatures          (criaturas de d&d5eapi.co)
```

---

## 🔍 Ejemplo Completo: Crear Personaje

### Paso a Paso Técnico

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Usuario hace click en "Crear Personaje"                 │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 2. React Router navega a /create-character                  │
│    CreateCharacter.jsx se monta                             │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 3. CharacterForm.jsx se renderiza                           │
│    - useState: formData = {}                                │
│    - useState: autoSaveTimeout = null                       │
│    - Carga razas/clases del useDndData hook                │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 4. Usuario ingresa datos en formulario                      │
│    onChange → setFormData({...formData, field: value})      │
│    Dispara useEffect con debounce                           │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 5. Usuario hace click GUARDAR                               │
│    isFormValid() retorna true/false                         │
│    Si false → botón deshabilitado, no hace nada             │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 6. handleSubmit() ejecutado                                 │
│    Prepara datos: {...formData, campaign_id: null, ...}    │
│    setLoading(true)                                         │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 7. characterAPI.create(characterData)                       │
│    Frontend service: POST /api/characters                   │
│    Headers: {Authorization: "Bearer {token}"}              │
│    Body: {name, race, class_, ...datos}                   │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 8. HTTP Request llega al Backend                            │
│    FastAPI router: POST /api/characters                     │
│    Middleware: Valida JWT token                            │
│    si inválido → HTTP 401, termina aquí                    │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 9. routers/player.py::create_character(data, current_user) │
│    current_user = {"id": "uuid_usuario"}                    │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 10. Validación Pydantic                                     │
│     CharacterCreate schema valida:                          │
│     - name: min_length=1, max_length=100                   │
│     - race, class_: min_length=1                           │
│     - hp_max >= 1                                           │
│     - hp_current >= 0                                       │
│     - level 1-20                                            │
│     Si falla → HTTP 422 con detalles de error               │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 11. Validation passed, prepara insert                        │
│     character_data = {...validated_data, user_id}          │
│     user_id viene de current_user["id"]                     │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 12. Supabase INSERT                                          │
│     supabase.client.table("characters").insert(character_d) │
│     Database crea UUID automáticamente                      │
│     Retorna: {"id": "nuevo_uuid", ...datos}                │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 13. Backend retorna response                                │
│     HTTP 201 Created                                        │
│     Body: {data: {id, name, race, ...}}                    │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 14. Frontend recibe response en try de handleSubmit          │
│     setCharacterId(response.data.id)                        │
│     setLoading(false)                                       │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 15. Lógica de redirección                                   │
│     if (campaignId) → /campaign/{campaignId}              │
│     else if (onClose) → onClose()                          │
│     else → /dashboard                                       │
└────────────────────────┬────────────────────────────────────┘
                         │
┌─────────────────────────▼────────────────────────────────────┐
│ 16. React navega y renderiza                                │
│     Dashboard.jsx carga lista de personajes                 │
│     GET /api/characters ejecuta                             │
│     Nuevo personaje aparece en lista                        │
└─────────────────────────────────────────────────────────────┘

✅ PERSONAJE CREADO EXITOSAMENTE
```

---

## 📊 Resumen Visual

```
USUARIO INGRESA DATOS
         │
         ▼
   ┌─────────────┐
   │   FRONTEND  │  React Component → Zustand Store
   └──────┬──────┘
          │
          ▼
   ┌──────────────────┐
   │  VALIDACIÓN 1    │  isFormValid() local
   └──────┬───────────┘
          │
          ▼
   ┌──────────────────────────┐
   │  HTTP POST REQUEST        │  Con JWT token
   └──────┬───────────────────┘
          │
          ▼
   ┌────────────────────┐
   │  BACKEND (FastAPI) │  Middleware JWT check
   └──────┬─────────────┘
          │
          ▼
   ┌──────────────────────────┐
   │  VALIDACIÓN 2            │  Pydantic Schema
   └──────┬───────────────────┘
          │
          ▼
   ┌──────────────────────────┐
   │  SUPABASE INSERT          │  PostgreSQL
   └──────┬───────────────────┘
          │
          ▼
   ┌──────────────────────────┐
   │  HTTP 201 RESPONSE        │  Con datos insertados
   └──────┬───────────────────┘
          │
          ▼
   ┌──────────────────────┐
   │  FRONTEND RECIBE      │  Actualiza state
   └──────┬────────────────┘
          │
          ▼
   ┌──────────────────────────┐
   │  REDIRIGE A NUEVA URL     │  /dashboard o /campaign/...
   └──────────────────────────┘

✅ CICLO COMPLETO
```

---

**Documento creado:** `CODIGO_FUNCIONALIDADES_DETALLADO.md`

Este documento cubre la mayoría de funcionalidades con ejemplos prácticos. Si necesitas más detalles sobre alguna característica específica, puedo expandirlo. 🚀