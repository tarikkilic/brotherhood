# Architecture & Database Schema

## High-Level Architecture
- **Frontend**: Next.js 14+ (App Router).
- **Backend (API & Signaling)**:
    - **Next.js API Routes**: CRUD.
    - **Socket.io Server**: Real-time events & WebRTC Signaling.
- **Database**: PostgreSQL.

## Database Schema

### Users
- `id`: UUID (Primary Key)
- `username`: String (Unique)
- `imageUrl`: String
- `createdAt`: DateTime

### Servers
- `id`: UUID
- `name`: String
- `inviteCode`: String (Unique)
- `profileId`: UUID (Owner) -> User.id

### Channels
- `id`: UUID (Serves as **WebRTC Room ID**)
- `name`: String
- `type`: `TEXT` | `AUDIO` | `VIDEO`
- `serverId`: UUID -> Server.id

### Members
- `id`: UUID
- `role`: `ADMIN` | `MODERATOR` | `GUEST`
- `serverId`: UUID
- `profileId`: UUID

### Messages
- `id`: UUID
- `content`: Text
- `fileUrl`: String
- `channelId`: UUID
- `memberId`: UUID
