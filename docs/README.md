# Discord Clone - Developer Documentation

## Overview
This is a comprehensive Discord clone built with a Mobile-First approach.
We use Next.js (Frontend), Node.js + Socket.io (Backend/Signaling), and PostgreSQL (Database).

## Quick Start
1. **Prerequisites**: Node.js 18+, Docker (for DB).
2. **Install Dependencies**: `npm install`
3. **Start Database**: `docker-compose up -d`
4. **Run Development Server**: `npm run dev`

## Folder Structure
- `/app`: Next.js App Router (Frontend Pages & Layouts)
- `/components`: Reusable UI components (Shadcn/UI)
- `/server`: Custom Node.js Server for WebSocket handling
- `/docs`: Detailed documentation

## Documentation Index
- [Setup Guide](./SETUP.md)
- [Architecture & Schema](./ARCHITECTURE.md)
- [Deployment](./DEPLOYMENT.md)
