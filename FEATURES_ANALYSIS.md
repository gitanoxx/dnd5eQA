# Dungeon Assistant - TOP 10 User-Facing Features Analysis

## 1. Authentication & User Management
- **Feature Name:** User Registration, Login, Session Management
- **Main Entry Point:** [Login.jsx](frontend/src/pages/Login.jsx)
- **Key Components:**
  - Login form with email/password validation
  - Registration form with username creation
  - Session persistence via localStorage (auth_token, auth_user)
  - Protected routes via [ProtectedRoute.jsx](frontend/src/components/shared/ProtectedRoute.jsx)
- **Backend APIs Used:**
  - `POST /api/auth/register` - Register new user
  - `POST /api/auth/login` - User login
  - `POST /api/auth/logout` - User logout
  - `GET /api/auth/me` - Get current user profile
- **Database Tables:**
  - `users` - User credentials and profile info
  - `campaign_members` - Links users to campaigns with roles (GM/PLAYER)

---

## 2. Campaign Management
- **Feature Name:** Create/Join Campaigns, Manage Campaign Members
- **Main Entry Point:** [CampaignView.jsx](frontend/src/pages/CampaignView.jsx)
- **Key Components:**
  - Campaign list dashboard ([Dashboard.jsx](frontend/src/pages/Dashboard.jsx))
  - Campaign creation form
  - Campaign members management ([MembersTab.jsx](frontend/src/components/campaign/MembersTab.jsx))
  - Campaign settings ([SettingsTab.jsx](frontend/src/components/campaign/SettingsTab.jsx))
  - Join campaign by invitation code
- **Backend APIs Used:**
  - `POST /api/campaigns` - Create new campaign
  - `GET /api/campaigns` - List user's campaigns
  - `GET /api/campaigns/{id}` - Get campaign details
  - `PATCH /api/campaigns/{id}` - Update campaign
  - `DELETE /api/campaigns/{id}` - Delete campaign
  - `POST /api/campaigns/join` - Join by invitation code
  - `GET /api/campaigns/{id}/members` - Get campaign members
  - `POST /api/campaigns/{id}/regenerate-code` - New invitation code
- **Database Tables:**
  - `campaigns` - Campaign metadata (name, description, lore_summary, invitation_code)
  - `campaign_members` - User-campaign relationships with roles

---

## 3. Character Creation & Management
- **Feature Name:** Create D&D 5e Characters, Manage Character Sheet
- **Main Entry Point:** [CreateCharacter.jsx](frontend/src/pages/CreateCharacter.jsx)
- **Key Components:**
  - Character form with D&D 5e stats ([CharacterForm.jsx](frontend/src/components/shared/CharacterForm.jsx))
  - Character sheet display ([CharacterSheet5e.jsx](frontend/src/components/sheet/CharacterSheet5e.jsx))
  - Ability scores section ([AbilityScores.jsx](frontend/src/components/sheet/AbilityScores.jsx))
  - Combat stats panel ([CombatStats.jsx](frontend/src/components/sheet/CombatStats.jsx))
  - Skills list ([SkillList.jsx](frontend/src/components/sheet/SkillList.jsx))
  - Backstory panel ([BackstoryPanel.jsx](frontend/src/components/sheet/BackstoryPanel.jsx))
  - Auto-save with debouncing (500ms)
- **Backend APIs Used:**
  - `POST /api/characters` - Create character
  - `GET /api/characters` - List characters
  - `GET /api/characters/{id}` - Get character details
  - `PUT /api/characters/{id}` - Update character
  - `GET /api/characters/{id}/history` - Get change history
  - `PUT /api/characters/{id}/status` - Update HP/status
- **Database Tables:**
  - `characters` - Full D&D 5e character data (name, race, class, level, stats, HP, AC, etc.)
  - `character_history` - Audit trail of character changes (level ups, HP changes, deaths, etc.)

---

## 4. Session Management
- **Feature Name:** Create and Manage Game Sessions
- **Main Entry Point:** [NotesTab.jsx](frontend/src/components/campaign/NotesTab.jsx) (integrated in CampaignView)
- **Key Components:**
  - Session list sidebar ([NotesSidebar.jsx](frontend/src/components/campaign/notes/NotesSidebar.jsx))
  - Session creation modal
  - Session deletion modal ([DeleteSessionModal.jsx](frontend/src/components/campaign/notes/DeleteSessionModal.jsx))
  - Session metadata (number, title, date, summary)
- **Backend APIs Used:**
  - `POST /api/sessions` - Create new session
  - `GET /api/sessions/campaign/{id}` - List campaign sessions
  - `POST /api/sessions/{id}/start` - Start session
  - `POST /api/sessions/{id}/end` - End session
  - `DELETE /api/sessions/{id}` - Delete session
- **Database Tables:**
  - `sessions` - Session metadata (session_number, title, date, summary, is_active, started_at, ended_at)

---

## 5. Session Notes & Note Tracking
- **Feature Name:** Take Session Notes with Auto-Analysis
- **Main Entry Point:** [NotesTab.jsx](frontend/src/components/campaign/NotesTab.jsx)
- **Key Components:**
  - Notes input with voice support ([NotesInput.jsx](frontend/src/components/campaign/notes/NotesInput.jsx))
  - Note items display ([NoteItem.jsx](frontend/src/components/campaign/notes/NoteItem.jsx))
  - Autocomplete for D&D terms
  - Note visibility toggle (public/private)
  - Note editing and deletion
  - Automatic item/spell/creature detection via Gemini AI
- **Backend APIs Used:**
  - `POST /api/sessions/{id}/notes` - Add note
  - `GET /api/sessions/{id}/notes` - Get session notes
  - `PATCH /api/sessions/notes/{id}` - Update note
  - `DELETE /api/sessions/notes/{id}` - Delete note
  - `PATCH /api/sessions/notes/{id}/visibility` - Toggle visibility
  - `POST /api/dnd5e/analyze-note` - Auto-detect items/spells in note text
- **Database Tables:**
  - `session_notes` - Note content with detected_items, detected_spells, detected_creatures (JSONB)

---

## 6. NPC Generation & Management
- **Feature Name:** Generate and Manage NPCs (AI-powered)
- **Main Entry Point:** [NpcsTab.jsx](frontend/src/components/campaign/NpcsTab.jsx)
- **Key Components:**
  - NPCs sidebar list ([NpcsSidebar.jsx](frontend/src/components/campaign/npcs/NpcsSidebar.jsx))
  - NPC detail view ([NpcDetail.jsx](frontend/src/components/campaign/npcs/NpcDetail.jsx))
  - NPC deletion confirmation modal ([DeleteNpcModal.jsx](frontend/src/components/campaign/npcs/DeleteNpcModal.jsx))
  - NPC generation prompt input
  - AI trait generation
  - Relationship tracking (ally/enemy/neutral/unknown)
- **Backend APIs Used:**
  - `GET /api/campaigns/{id}/npcs` - List campaign NPCs
  - `POST /api/campaigns/{id}/npcs` - Generate NPC via Gemini
  - `PATCH /api/campaigns/{id}/npcs/{id}` - Update NPC details
  - `DELETE /api/campaigns/{id}/npcs/{id}` - Delete NPC
  - `POST /api/campaigns/{id}/npcs/{id}/trait` - Generate NPC trait
- **Database Tables:**
  - `npcs` - NPC data (name, race, class, personality, secrets, stats, relationship_to_party, is_alive, generated_by_ai)
  - `factions` - Organizations/groups that NPCs belong to

---

## 7. Combat Initiative Tracker (Real-time)
- **Feature Name:** Live Initiative Combat Tracking
- **Main Entry Point:** [LiveInitiativeTracker.jsx](frontend/src/components/campaign/LiveInitiativeTracker.jsx)
- **Key Components:**
  - Initiative roller for players
  - Monster/NPC addition interface for GMs
  - Turn order display and management
  - HP tracking per combatant
  - Real-time updates via WebSocket
  - Initiative history tracking
  - Combat state management (active/inactive)
- **Backend APIs Used:**
  - Socket.io events: `combat_state_update`, `combat_turn_change`, `combat_error`
  - Combat state managed via WebSocket real-time connection
  - Access to character and NPC data for initiative calculations
- **Data Storage:**
  - Combat state stored in memory during active session
  - Combat history in `sessions` table (is_active flag)
  - Character initiative bonus from `characters.initiative` field

---

## 8. AI Assistant (RAG-based)
- **Feature Name:** Conversational AI for Campaign Context
- **Main Entry Point:** [AssistantTab.jsx](frontend/src/components/campaign/AssistantTab.jsx)
- **Key Components:**
  - Chat interface
  - Message history display
  - RAG context injection (campaign lore + recent notes + NPCs)
  - Token-optimized prompts (max 3 recent sessions)
- **Backend APIs Used:**
  - `POST /api/assistant/chat` - Send chat message with context
  - `GET /api/campaigns/{id}/rag/context` - Get RAG context data
- **Database Tables:**
  - Pulls context from: `campaigns` (lore_summary), `session_notes`, `npcs`
  - Response generated via Gemini with RAG augmentation

---

## 9. D&D 5e Reference Search
- **Feature Name:** Search D&D 5e Content (Spells, Items, Races, Classes)
- **Main Entry Point:** [EquipmentModal.jsx](frontend/src/components/EquipmentModal.jsx) and inline search
- **Key Components:**
  - Search input with autocomplete
  - Fuzzy search across multiple categories
  - Equipment reference modal
  - Traits reference panel ([TraitsReference.jsx](frontend/src/components/TraitsReference.jsx))
  - Encyclopedia detail panel ([EncyclopediaDetailPanel.jsx](frontend/src/components/sheet/EncyclopediaDetailPanel.jsx))
- **Backend APIs Used:**
  - `GET /api/dnd5e/search` - Fuzzy search D&D 5e data
  - `GET /api/dnd5e/autocomplete` - Autocomplete suggestions
- **Data Storage:**
  - Local cache (localStorage) of D&D 5e data synced from https://www.dnd5eapi.co/
  - Cache duration: 24 hours with stale fallback
  - Supports categories: items, spells, races, classes, monsters, features

---

## 10. Equipment & Inventory Management
- **Feature Name:** Character Equipment and Inventory System
- **Main Entry Point:** [EquipmentPanel.jsx](frontend/src/components/sheet/EquipmentPanel.jsx)
- **Key Components:**
  - Equipment list display
  - Item addition/removal interface
  - Inventory weight calculation
  - Equipment modal for browsing/adding items ([EquipmentModal.jsx](frontend/src/components/EquipmentModal.jsx))
  - Equipment reference data from [equipmentService.js](frontend/src/services/equipmentService.js)
  - Weapon and armor categorization
  - Magical vs mundane item tracking
- **Backend APIs Used:**
  - `PUT /api/characters/{id}` - Update character equipment field
  - D&D 5e search API for item details
- **Database Tables:**
  - `inventories` - Individual inventory items (item_name, quantity, is_magical, description)
  - `characters.equipment` - Character equipment text field
  - `characters.attacks` - JSONB array of attacks/weapons

---

## BONUS: Additional Features

### 11. Voice Transcription
- **Feature Name:** Audio to Text Transcription
- **Entry Point:** Voice recorder component in notes ([VoiceRecorder.jsx](frontend/src/components/shared/VoiceRecorder.jsx))
- **APIs Used:**
  - `POST /api/voice/transcribe` - Convert audio to text
  - Supports: WebM, MP3, WAV, OGG, FLAC
  - Language: Configurable (default: es-ES)

### 12. Vision & OCR
- **Feature Name:** Digitize Character Sheets from Images
- **Entry Point:** Vision upload in character creation
- **APIs Used:**
  - `POST /api/vision/digitize` - Extract character data from image
  - Uses Google Gemini for OCR and D&D stat parsing
  - Supports: Creature blocks, character sheet images, creature stat cards

---

## Data Flow Summary

### Authentication Flow
1. User registers/logs in at `/login`
2. Backend validates and returns JWT token
3. Token stored in localStorage
4. All subsequent API calls include token in Authorization header

### Campaign Flow
1. User creates campaign or joins via invitation code
2. Campaign members are tracked in `campaign_members` table
3. Characters linked to campaigns during creation
4. Sessions created under campaigns

### Character Sheet Flow
1. Character created via form at `/create-character`
2. Data saved to `characters` table
3. Auto-save triggered every 500ms via characterService
4. Changes audited in `character_history`

### Session Notes Flow
1. Session created for campaign
2. GM/Player creates session and selects it
3. Notes typed with optional voice recording
4. Gemini AI auto-detects items/spells/creatures
5. Notes stored with analysis results in `session_notes`

### Initiative Combat Flow
1. Session activated for combat
2. Players roll initiative with character bonuses
3. GM adds monsters/NPCs to turn order
4. Real-time updates via WebSocket Socket.io
5. Turn management and HP tracking
6. Combat history maintained

### RAG Assistant Flow
1. User sends question in AssistantTab
2. Backend fetches campaign context:
   - Campaign lore_summary
   - Last 3 sessions' notes (detected items/NPCs)
   - NPC list for campaign
3. Gemini receives augmented prompt with context
4. Response returned to user

---

## Database Schema Overview

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `users` | User accounts | id, email, username |
| `campaigns` | Campaign containers | id, name, lore_summary, invitation_code |
| `campaign_members` | User-campaign links | campaign_id, user_id, role (GM/PLAYER) |
| `characters` | Player characters | name, race, class, level, stats (JSONB), HP, AC |
| `character_history` | Audit trail | character_id, change_type, old_value, new_value |
| `sessions` | Game sessions | campaign_id, session_number, is_active, started_at, ended_at |
| `session_notes` | Session notes | session_id, content, detected_items (JSONB) |
| `npcs` | Non-player characters | name, personality, stats, faction_id, generated_by_ai |
| `factions` | Organizations | name, alignment, goals |
| `inventories` | Character items | character_id, item_name, quantity, is_magical |

---

## Architecture Highlights

### Frontend Stack
- **React 18** with Vite
- **Real-time:** Socket.io for live initiative and combat
- **State Management:** Zustand (authStore, socketStore)
- **Styling:** Tailwind CSS + custom fantasy theme
- **UI Components:** Lucide React icons, Framer Motion animations

### Backend Stack
- **FastAPI** (Python)
- **Database:** Supabase (PostgreSQL)
- **AI/LLM:** Google Gemini API
- **Real-time:** Socket.io via Uvicorn
- **Auth:** JWT tokens
- **External APIs:** dnd5eapi.co for D&D 5e reference data

### Key Services
- `supabase.py` - Database client and queries
- `gemini.py` - Gemini AI integration for NPC generation and analysis
- `rag_manager.py` - Context aggregation for RAG assistant
- `dnd5e_search.py` - Fuzzy search for D&D 5e content
- `voice.py` - Audio transcription service
- `vision.py` - OCR and image analysis for character sheets
