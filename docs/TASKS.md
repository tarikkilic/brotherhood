# Project Tasks

## ✅ Completed
- [x] Initialize Next.js Project with TypeScript and Tailwind
- [x] Configure Docker for PostgreSQL
- [x] Setup Prisma ORM and Schema
- [x] Database Push (`npx prisma db push`)
- [x] Install Clerk SDK
- [x] Add Clerk Middleware (`middleware.ts`)
- [x] Add Clerk Provider to `layout.tsx`

## 🚀 Current Sprint: UI Foundation & Design System

### 1. Design System Setup
- [x] Initialize Shadcn/UI (`npx shadcn@latest init`)
- [x] Install Basic Components (Button, Input, Dropdown, Dialog, Sheet, ScrollArea, Avatar, Tooltip)
- [x] Customize Color Palette (Dark Mode defaults)

### 2. Layout Implementation
- [ ] Create `NavigationSidebar` (Leftmost server list)
- [ ] Create `ServerSidebar` (Channel list & Members)
- [ ] Create `MobileToggle` (Hamburger menu for mobile)
- [ ] Implement Responsive Layout (Hidden logic for generic vs mobile)

### 3. Server Functionality
- [ ] Create "Create Server" Modal
- [ ] API Endpoint: POST /api/servers
- [ ] Server List Component

## 📋 Backlog

### Channel Management
- [ ] API: Create/Delete/Edit Channels
- [ ] Channel Type Logic (Text vs Audio vs Video)
- [ ] Channel Permission Checks (Admin/Mod only)

### Real-time Chat
- [ ] Socket.io Client Provider
- [ ] Chat Input Component (Emoji picker, File upload trigger)
- [ ] Message List Component
- [ ] Real-time updates (Listen for `socket.on("message")`)
