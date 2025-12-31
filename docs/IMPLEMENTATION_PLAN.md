# Implementation Plan - Brotherhood


## Project Goal
Build a real-time chat application (Discord clone) that supports text, voice, and video communication.
**Core Constraint**: Mobile-First UX with a scalable backend for WebRTC.

## Technology Stack
- **Frontend**: Next.js 14+ (App Router), Tailwind CSS, Shadcn/UI
- **Backend**: Node.js Custom Server (Express/Http) + Socket.io
- **Database**: PostgreSQL (via Docker) + Prisma ORM
- **Authentication**: Clerk
- **Real-time**: Socket.io (Signaling & Events) + LiveKit/WebRTC (Future)

## Architecture

### Database Schema
- **Users**: Handled by Clerk + Local Sync
- **Servers**: Communities with invite codes
- **Channels**: Text/Audio/Video rooms
- **Members**: Role-based access (Admin, Moderator, Guest)
- **Messages**: Text content + file attachments

### Layout Strategy
- **Desktop**: 3-Column Layout 
  - Left: Server List
  - Middle: Channel List
  - Right: Chat Area / Member List
- **Mobile**: 1-Column Layout
  - Main: Chat Area
  - Navigation: Sidebar Drawer (Shadcn Sheet) for Servers/Channels

## Phased Roadmap

### Phase 1: Foundation (MVP)
- [x] Project Setup (Next.js, Tailwind, Linting)
- [x] Database Configuration (Postgres, Prisma)
- [x] Authentication (Clerk)
- [ ] UI Components Setup (Shadcn/UI)
- [ ] Core Layout (Sidebar, Navigation)
- [ ] Server Management (Create, Edit, Delete)
- [ ] Channel Management (Create types: Text, Audio, Video)
- [ ] Real-time Text Chat (Socket.io)

### Phase 2: Voice & Video (WebRTC)
- [ ] Audio Channels
- [ ] Video Channels
- [ ] Device Management (Mic/Camera selection)

### Phase 3: Advanced Features
- [ ] Screen Sharing
- [ ] File Uploads (UploadThing/S3)
- [ ] Infinite Loading Messages (Tanstack Query)
- [ ] Role Management
