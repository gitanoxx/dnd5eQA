# Dungeon Assistant - Features Quick Reference

| # | Feature | Entry Point | Backend Endpoints | Database Tables | Key Tech |
|---|---------|-------------|------------------|-----------------|----------|
| 1 | **Auth & Users** | [Login.jsx](frontend/src/pages/Login.jsx) | `POST /auth/register`, `POST /auth/login`, `GET /auth/me` | `users`, `campaign_members` | JWT tokens, localStorage |
| 2 | **Campaigns** | [Dashboard.jsx](frontend/src/pages/Dashboard.jsx) | `POST/GET/PATCH/DELETE /campaigns`, `POST /campaigns/join` | `campaigns`, `campaign_members` | Invitation codes, role management |
| 3 | **Characters** | [CreateCharacter.jsx](frontend/src/pages/CreateCharacter.jsx) | `POST/GET/PUT /characters` | `characters`, `character_history` | D&D 5e validation, auto-save (500ms) |
| 4 | **Sessions** | [NotesTab.jsx](frontend/src/components/campaign/NotesTab.jsx) | `POST/GET/DELETE /sessions` | `sessions` | Session lifecycle tracking |
| 5 | **Notes** | [NotesTab.jsx](frontend/src/components/campaign/NotesTab.jsx) | `POST/GET/PATCH/DELETE /sessions/{id}/notes` | `session_notes` | Gemini auto-analysis, item detection |
| 6 | **NPCs** | [NpcsTab.jsx](frontend/src/components/campaign/NpcsTab.jsx) | `GET/POST/PATCH/DELETE /campaigns/{id}/npcs` | `npcs`, `factions` | Gemini generation, trait generation |
| 7 | **Initiative** | [LiveInitiativeTracker.jsx](frontend/src/components/campaign/LiveInitiativeTracker.jsx) | Socket.io: `combat_state_update`, `combat_turn_change` | `sessions`, `characters` | Real-time WebSocket, turn management |
| 8 | **AI Assistant** | [AssistantTab.jsx](frontend/src/components/campaign/AssistantTab.jsx) | `POST /assistant/chat`, `GET /rag/context` | All (RAG context) | Gemini + RAG, token optimization |
| 9 | **D&D Search** | [EquipmentModal.jsx](frontend/src/components/EquipmentModal.jsx) | `GET /dnd5e/search`, `GET /dnd5e/autocomplete` | Local cache | Fuzzy search, dnd5eapi.co sync |
| 10 | **Equipment** | [EquipmentPanel.jsx](frontend/src/components/sheet/EquipmentPanel.jsx) | `PUT /characters/{id}` | `inventories`, `characters.equipment` | Weight calc, magical tracking |
| — | **Voice** | [VoiceRecorder.jsx](frontend/src/components/shared/VoiceRecorder.jsx) | `POST /voice/transcribe` | `session_notes` | Audio upload, language support |
| — | **Vision/OCR** | Character creation | `POST /vision/digitize` | `characters` | Gemini OCR, stat extraction |

## Core Tables & Relationships

```
users (1) ──┬──< campaign_members >──< campaigns (1)
            │
            └──< characters ──< inventories
                    ├──< character_history
                    └──< session_npcs

campaigns (1) ──< sessions ──< session_notes ──< npcs
                        └──< session_npcs

campaigns (1) ──< npcs ──< factions (1)
```

## API Request Flow Example

### Creating a Character
```
Frontend: POST /api/characters
  ├─ Body: {name, race, class, level, stats, hp_max, hp_current, ...}
  ├─ Auth: Bearer JWT token
Backend: 
  ├─ Validate via characterService
  ├─ Insert into characters table
  ├─ Audit entry to character_history
  └─ Return: {id, ...character data}
Frontend: Auto-save every 500ms via updateCharacter()
```

### Session Note Analysis
```
Frontend: POST /api/sessions/{id}/notes
  ├─ Body: {content: "Party encounters a dragon..."}
  ├─ Auth: Bearer JWT token
Backend:
  ├─ Insert note to session_notes
  ├─ Gemini analyzes content
  ├─ Extract detected_items, detected_spells, detected_creatures
  ├─ Store JSONB in detected_* columns
  └─ Return: {id, content, detected_items, ...}
Frontend: Display detected items with autocomplete suggestions
```

### Combat Initiative
```
Player:
  1. Clicks "Roll Initiative" in [LiveInitiativeTracker.jsx]
  2. Character.initiative_bonus applied to d20 roll
  3. Result sent via Socket.io: emit('roll_initiative')

GM:
  1. Receives player rolls in real-time
  2. Adds NPCs/monsters to turn order
  3. Confirms initiative order
  4. Socket broadcasts: 'combat_state_update'

Backend (Socket.io):
  ├─ Manages turn order state
  ├─ Broadcasts to all connected players
  └─ Tracks in session metadata
```

### RAG Assistant
```
Frontend: POST /api/assistant/chat
  ├─ Body: {campaign_id, question}
  ├─ Auth: Bearer JWT token

Backend:
  ├─ Fetch campaign.lore_summary
  ├─ Fetch last 3 sessions' notes with detected items
  ├─ Fetch campaign's NPCs list
  ├─ Construct RAG context (limited tokens)
  ├─ Send to Gemini with context + question
  └─ Return: {response, used_context}

Frontend: Display assistant response
```

## Authentication & Authorization

- **JWT Tokens** stored in localStorage as `auth_token`
- **Token validation** on every API request via `Authorization: Bearer {token}`
- **Role-based access:**
  - `GM` (Game Master) - Full campaign control, NPC management, initiative control
  - `PLAYER` - Create characters, take notes, view session content
- **Session expiry** - 401 response clears token and redirects to `/login`

## Real-time Features

- **Socket.io** for live initiative tracking
- **Event types:**
  - `combat_state_update` - Turn order or combat state changed
  - `user_joined_campaign` - Player connected to campaign
  - `user_left_campaign` - Player disconnected
  - `combat_turn_change` - Active turn changed
  - `combat_error` - Error during combat

## Performance Optimizations

1. **Character auto-save** - 500ms debounce to reduce API calls
2. **D&D 5e data cache** - 24h cache with localStorage + stale fallback
3. **RAG context limiting** - Max 3 recent sessions + NPCs list only
4. **Note analysis batching** - Gemini processes detected content server-side
5. **WebSocket real-time** - Avoids polling for combat state

## Key External Dependencies

| Dependency | Purpose | Integration |
|-----------|---------|-------------|
| **Google Gemini API** | NPC generation, note analysis, assistant responses | `services/gemini.py` |
| **dnd5eapi.co** | D&D 5e reference content | `services/dnd5e_search.py` |
| **Supabase** | PostgreSQL database + auth (optional) | `services/supabase.py` |
| **Socket.io** | Real-time combat tracking | WebSocket in `main.py` |
| **Vite** | Frontend build tool | Development server |
| **FastAPI** | Backend framework | REST API + Socket.io |

---

**Documentation generated:** 2026-05-22  
**Source analysis:** frontend/src/pages, backend/routers, frontend/src/services/api.js
