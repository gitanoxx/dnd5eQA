# 🎮 Manual Rápido - Preguntas y Respuestas

**Referencia Rápida**: Preguntas comunes sobre funcionalidades y dónde encontrar el código.

---

## 🏠 FUNCIONALIDAD: Dashboard

### P: ¿Qué es el Dashboard?
**R:** Página principal después de login. Muestra tus campañas y personajes.

### P: ¿Dónde está el código del Dashboard?
**R:** 
- **Frontend:** `frontend/src/pages/Dashboard.jsx` (320+ líneas)
- **Componentes internos:** 
  - `CampaignCard.jsx` (tarjeta de campaña)
  - `CreateCharacterView.jsx` (modal crear personaje)
  - `Sidebar.jsx` (navegación)

### P: ¿Cómo se cargan las campañas en Dashboard?
**R:**
```javascript
// En Dashboard.jsx, useEffect:
const res = await campaignAPI.list()
setCampaigns(res.data)

// Backend endpoint:
GET /api/campaigns
// Retorna todas las campañas del usuario autenticado
```

### P: ¿Dónde se muestra la lista de personajes?
**R:** En Dashboard.jsx, tab "Mis Personajes"
- Carga: `characterAPI.list()`
- Muestra nombre, raza, nivel, última actualización

### P: ¿Cómo creo una campaña desde Dashboard?
**R:**
1. Click en botón "Nueva Campaña"
2. Se abre `CreateCharacterView.jsx` modal
3. Ingresa datos (nombre, descripción, etc)
4. Click "Crear"
5. POST `/api/campaigns` → Supabase inserta
6. Redirige a `/campaign/{id}`

---

## 👤 FUNCIONALIDAD: Autenticación

### P: ¿Dónde se guarda el token JWT?
**R:** 
```javascript
// Después de login:
localStorage.setItem("auth_token", token)
localStorage.setItem("auth_user", JSON.stringify(user))

// Recuperado en:
useAuthStore (Zustand) - estado global de React
```

### P: ¿Cómo se valida cada request?
**R:**
```python
# Backend: middleware/auth.py
@router.get("/something")
async def endpoint(current_user: dict = Depends(get_current_user)):
    # get_current_user() extrae y valida JWT del header
    # Si inválido → HTTP 401
    pass
```

### P: ¿Qué sucede si el token expira?
**R:**
- JWT expira en 30 días
- Next login requiere email/password nuevamente
- Frontend detecta HTTP 401 → redirige a `/login`

### P: ¿Dónde se validan email/password?
**R:**
- **Frontend:** `Login.jsx` - validación básica (email regex)
- **Backend:** `routers/auth.py` - bcrypt.verify(password, password_hash)

---

## 🗺️ FUNCIONALIDAD: Campañas

### P: ¿Dónde se crean campañas?
**R:**
- **Frontend:** Modal en `Dashboard.jsx` o `CreateCampaignModal.jsx`
- **Backend:** `POST /api/campaigns` en `routers/campaigns.py`
- **Base de Datos:** Tabla `campaigns` en Supabase

### P: ¿Qué es el código de invitación?
**R:**
- Código único de 6 caracteres (ej: "M0R1A2")
- Se genera automáticamente al crear campaña
- Jugadores lo usan para unirse sin ser invitados
- Guardado en: `campaigns.invitation_code`

### P: ¿Cómo se regenera el código?
**R:**
```javascript
// En CampaignView.jsx
POST /api/campaigns/{id}/regenerate-code
// Genera nuevo código, invalida el anterior
```

### P: ¿Cómo se manejan roles (GM/Player)?
**R:**
```sql
-- Tabla: campaign_members
campaign_id | user_id | role
(FK)        | (FK)    | "GM" o "PLAYER"

-- El creador es GM
-- Otros jugadores son PLAYER
-- Solo GM puede: editar campaña, generar NPCs, etc
```

---

## 📋 FUNCIONALIDAD: Crear Personaje

### P: ¿Dónde se ingresa info del personaje?
**R:** 
- **Página:** `/create-character` → `CreateCharacter.jsx`
- **Formulario:** `CharacterForm.jsx` (200+ líneas)
- **Secciones:** Identificación, Stats, Combate, Hechizos, Equipamiento

### P: ¿Dónde se guardan los datos?
**R:**
```javascript
// Backend: POST /api/characters
// Supabase: tabla 'characters'
{
  id: UUID,
  user_id: UUID,              // De quien es
  campaign_id: UUID/null,     // Opcional
  name: "Aragorn",
  race: "Human",
  class_: "Ranger",
  level: 5,
  hp_max: 45,
  hp_current: 45,
  armor_class: 16,
  stats: {STR: 15, DEX: 14, ...}, // JSONB
  equipment: [{name, weight, type}], // Array JSONB
  skills: {acrobatics: {proficient, expertise}, ...}, // JSONB
  created_at: timestamp,
  updated_at: timestamp
}
```

### P: ¿Qué pasa cuando edito un personaje?
**R:**
1. Cambio campo en CharacterForm
2. onChange → setFormData()
3. useEffect con debounce 500ms
4. Auto-save: PUT `/api/characters/{id}`
5. Backend actualiza en Supabase
6. Si error → muestra notificación

### P: ¿Puedo subir foto de personaje?
**R:** Sí, en `CharacterSheet5e.jsx`:
- Click en imagen
- Se abre `CameraCapture.jsx`
- Puedes subir imagen o usar cámara con OCR
- Se guarda en: `characters.image_url` (Supabase storage)

### P: ¿Cómo funciona el OCR?
**R:**
1. Tomas foto de character sheet en PDF
2. `CameraCapture.jsx` procesa imagen
3. Envía a backend: `POST /api/characters/{id}/ocr`
4. Backend usa API de OCR (Tesseract o similar)
5. Extrae: nombre, stats, skills, etc
6. Retorna texto detectado
7. Modal de revisión: puedes confirmar/editar
8. Datos se rellenan en formulario

---

## 🎲 FUNCIONALIDAD: Combate e Iniciativa

### P: ¿Cómo se rolan iniciativas?
**R:**
```javascript
// En LiveInitiativeTracker.jsx
const roll = Math.floor(Math.random() * 20) + 1 // d20
const modifier = character.dexterity_modifier
const total = roll + modifier

// Se emite via WebSocket:
socket.emit("initiative_rolled", {character_id, roll, modifier, total})

// Backend recibe, guarda en combat_state tabla
// Broadcast a todos en la campaña
```

### P: ¿Dónde se almacenan las iniciativas?
**R:**
```sql
-- Tabla: combat_state
campaign_id | session_id | character_id | initiative_roll | turn_order
(FK)        | (FK)       | (FK)         | 17              | 1
```

### P: ¿Cómo se sincroniza en tiempo real?
**R:**
- WebSocket (Socket.io)
- Cuando alguien rola → se emite evento
- Backend lo procesa y hace broadcast
- Todos reciben actualización sin recargar

### P: ¿Cómo se actualiza HP en combate?
**R:**
1. GM ingresa daño recibido
2. Frontend calcula: `hp_current - damage`
3. PUT `/api/characters/{id}/status` con nuevo HP
4. Backend actualiza Supabase
5. WebSocket notifica a todos
6. Si HP <= 0 → se marca como "unconscious"

### P: ¿Qué sucede si alguien muere?
**R:**
```python
# Backend: cuando hp_current <= 0
character.active_status = "dead"
# Guardar en character_history como evento
# Frontend muestra: ⚠️ MUERTO
# En combate no puede actuar más
```

---

## 📝 FUNCIONALIDAD: Notas de Sesión

### P: ¿Dónde tomo notas?
**R:**
- Tab "Notas" en `CampaignView.jsx`
- Componente: `NotesTab.jsx`
- Input: `NotesInput.jsx`

### P: ¿Cómo se detectan automáticamente items?
**R:**
```javascript
// Cuando GM envía nota:
POST /api/sessions/{id}/notes
{content: "Los jugadores encontraron una Espada +1"}

// Backend:
1. Envía a Gemini API:
   "Analiza esta nota D&D y extrae items, criaturas, NPCs, eventos"
2. Gemini responde: {items: ["Espada +1"], creatures: [], ...}
3. Backend guarda en: session_notes.analysis (JSONB)
4. Frontend renderiza items con enlaces a encyclopedia
```

### P: ¿Qué información se extrae automáticamente?
**R:**
- `items`: Objetos mágicos, armaduras, armas
- `creatures`: Monstruos, enemigos mencionados
- `npcs`: Personajes no jugador
- `events`: Sucesos importantes (victorias, muertes, descubrimientos)

### P: ¿Puedo editar notas después?
**R:** Sí, en `NoteItem.jsx`:
- Click en ícono editar
- Edita contenido
- PUT `/api/sessions/{id}/notes/{note_id}`
- Backend actualiza y re-analiza

### P: ¿Qué es "privado" en notas?
**R:**
- Campo `is_private` en session_notes
- Si true: solo GM y autor pueden verla
- Si false: todos en campaña la ven

---

## 🤖 FUNCIONALIDAD: Generación de NPCs

### P: ¿Cómo se generan NPCs con IA?
**R:**
1. En CampaignView, tab "NPCs"
2. Ingresa prompt: "Crea un tabernero misterioso..."
3. Click "Generar"
4. POST `/api/npcs/generate` al backend
5. Backend envía a Gemini API
6. Gemini genera JSON con: name, race, class, personality, etc
7. Se guarda en tabla `npcs` de Supabase
8. Aparece en lista

### P: ¿Dónde se editan NPCs?
**R:**
- Click en NPC en `NpcsTab.jsx`
- Se abre `NpcDetail.jsx`
- Puedes editar campos manualmente
- O generar rasgos específicos (apariencia, manierismos)

### P: ¿Puedo generar rasgos específicos?
**R:** Sí:
```javascript
// En NpcDetail.jsx
POST /api/npcs/{id}/traits/generate
{trait_type: "appearance"} // o "mannerisms", "voice", etc

// Gemini genera solo ese rasgo
// Se agrega al NPC
```

### P: ¿Dónde se guardan los NPCs?
**R:**
```sql
-- Tabla: npcs
id | campaign_id | name | race | class | personality | backstory | traits (JSONB) | ...
```

---

## 🔍 FUNCIONALIDAD: Encyclopedia/Búsqueda D&D

### P: ¿De dónde obtienen datos de hechizos e items?
**R:**
1. **Local (cacheado):** 
   - `frontend/src/data/encyclopedia/equipment.json`
   - `frontend/src/data/encyclopedia/spells.json`
   - Se carga al iniciar app

2. **Online (dnd5eapi.co):**
   - Razas, clases, fondos
   - Se cachea en Supabase tabla `feature_registry`

### P: ¿Cómo busco un hechizo?
**R:**
- En CharacterForm, tab "Hechizos"
- Ingresa nombre o efecto
- Búsqueda fuzzy (coincidencia parcial)
- Click para agregar a personaje

### P: ¿Dónde se guardan hechizos del personaje?
**R:**
```javascript
// En characters tabla, campo JSONB:
spellcasting: {
  class: "Wizard",
  ability: "Intelligence",
  save_dc: 16,
  attack_bonus: 8,
  slots: {
    "1": {total: 4, used: 2},
    "2": {total: 3, used: 1},
    ...
  },
  cantrips: ["Fire Bolt", "Prestidigitation"],
  spells: ["Magic Missile", "Mage Armor", ...]
}
```

---

## 🗣️ FUNCIONALIDAD: Voz y Audio

### P: ¿Puedo usar comandos de voz?
**R:** En algunas secciones:
- Notas: Puedes dictar en lugar de escribir
- Componente: `VoiceRecorder.jsx`
- Envía audio al backend
- Backend lo transcribe (Whisper API de OpenAI o similar)
- El texto se inserta en nota

### P: ¿Dónde se guardan grabaciones?
**R:**
- Se transcriben a texto
- El texto se guarda en `session_notes.content`
- No se guardan archivos de audio

---

## ⚙️ FUNCIONALIDAD: Configuración de Campaña

### P: ¿Dónde edito configuración de campaña?
**R:**
- En CampaignView, tab "Configuración"
- Componente: `SettingsTab.jsx` o `SettingsPanel.jsx`

### P: ¿Qué configuraciones hay?
**R:**
- Nombre y descripción de campaña
- Regenerar código de invitación
- Cambiar historia/lore
- Cambiar GM o jugadores

### P: ¿Cómo elimino una campaña?
**R:**
- Solo el GM puede
- DELETE `/api/campaigns/{id}`
- Se elimina la campaña y todos sus datos asociados
- Requiere confirmación

---

## 📊 FUNCIONALIDAD: Historial de Cambios

### P: ¿Se guardan cambios de personaje?
**R:** Sí, en tabla `character_history`:
```sql
character_id | change_type | old_value | new_value | changed_at
(FK)         | "level_up"  | {JSON}    | {JSON}    | timestamp
```

### P: ¿Cómo veo el historial?
**R:**
```javascript
// En CharacterSheet5e.jsx
GET /api/characters/{id}/history

// Muestra:
// - 2024-05-20: Level 4 → 5 (GM: +1 XP)
// - 2024-05-19: HP 45 → 30 (Daño: -15)
// - 2024-05-18: Equipo: +1 Espada Larga
```

---

## 🔐 FUNCIONALIDAD: Seguridad y Permisos

### P: ¿Cómo se valida que un jugador no edite personaje ajeno?
**R:**
```python
# Backend verifica:
character = get_character(character_id)
if character.user_id != current_user["id"]:
    raise HTTPException(status_code=403, "No autorizado")
# Solo el dueño puede editar
```

### P: ¿Solo GMs pueden generar NPCs?
**R:** No siempre:
```python
# Algunos endpoint verifican:
member = get_campaign_member(campaign_id, user_id)
if member.role != "GM":
    raise HTTPException(status_code=403)
# Solo GMs pueden hacer ciertas acciones
```

### P: ¿Dónde se define quién es GM?
**R:**
```sql
-- En campaign_members tabla
campaign_id | user_id | role
"abc123"    | "xyz"   | "GM"     ← Este es GM
"abc123"    | "uvw"   | "PLAYER"
```

---

## 🚀 FUNCIONALIDAD: Velocidad/Performance

### P: ¿Por qué hay auto-save?
**R:** Para no perder datos mientras escribes. Debounce de 500ms evita muchos requests.

### P: ¿Cómo se cachea encyclopedia?
**R:**
```javascript
// Frontend
const {races, classes} = useDndData()
// Hook carga data LOCAL de JSON
// Fuzzy search ocurre LOCALMENTE
// No requiere requests al backend

// Para items específicos:
// 1. Busca en data/encyclopedia/equipment.json
// 2. Si no encuentra, llama backend
// 3. Backend consulta dnd5eapi.co y cachea en Supabase
```

### P: ¿WebSocket causa lag?
**R:** No debería:
- Socket.io es eficiente
- Solo se emiten cambios (iniciativa, HP, etc)
- No constantemente, solo cuando algo cambia
- Usa reconexión automática si falla

---

## 🐛 FUNCIONALIDAD: Manejo de Errores

### P: ¿Qué pasa si fallo validación al crear personaje?
**R:**
```javascript
// Frontend:
if (!isFormValid()) {
  // Botón deshabilitado, no se envía
}

// Backend (Pydantic):
if not data.name:
  raise HTTPException(422, "Name required")

// Frontend recibe error y lo muestra
```

### P: ¿Qué sucede si pierdo conexión?
**R:**
- Auto-save falla pero datos locales persisten
- WebSocket desconecta pero intenta reconectar
- Cuando se restaura conexión → sincroniza cambios

---

## 📱 FUNCIONALIDAD: Responsive/Mobile

### P: ¿Funciona en móvil?
**R:** Parcialmente:
- Componentes en `frontend/src/components/mobile/`
- `CampaignDetailMobile.jsx`
- `BottomNav.jsx` para navegación
- Optimizaciones para pantalla pequeña

### P: ¿Se puede instalar como app?
**R:** Sí, PWA:
- Manifest en `frontend/public/manifest.json`
- Se agrega a pantalla de inicio
- Funciona offline (limitado)

---

## 🎯 RESUMEN RÁPIDO

| Funcionalidad | Frontend | Backend | DB Tabla |
|---|---|---|---|
| Login | `Login.jsx` | `auth.py` | `users` |
| Campañas | `Dashboard.jsx` | `campaigns.py` | `campaigns` |
| Personajes | `CharacterForm.jsx` | `player.py` | `characters` |
| Combate | `LiveInitiativeTracker.jsx` | Socket.io | `combat_state` |
| Notas | `NotesTab.jsx` | `sessions.py` | `session_notes` |
| NPCs | `NpcsTab.jsx` | `npcs.py` | `npcs` |
| Encyclopedia | `encyclopedia/*.jsx` | `dnd5e.py` | `feature_registry` |

---

**Este documento es una guía de referencia rápida. Vea `CODIGO_FUNCIONALIDADES_DETALLADO.md` para flujos completos con ejemplos de código.**