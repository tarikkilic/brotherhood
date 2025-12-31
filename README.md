# Brotherhood

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

A full-stack Discord clone built with Next.js 14, Socket.io, Prisma, and Tailwind CSS. Features real-time messaging, server management, and role-based permissions.

## 🛠 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Shadcn/UI](https://ui.shadcn.com/)
- **Authentication:** [Clerk](https://clerk.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/) (via [Docker](https://www.docker.com/))
- **ORM:** [Prisma](https://www.prisma.io/)
- **Real-time Engine:** [Socket.io](https://socket.io/) (Custom Node.js Server in `server.ts`)

## ✨ Features

- **Authentication**: Secure login via Clerk (Google, Email, etc.).
- **Server Management**: Create and customize servers.
- **Channel System**:
  - Text Channels
  - Audio Channels
  - Video Channels
- **Role-Based Access Control**:
  - Guest / Moderator / Admin roles.
  - Granular permissions for channel creation and management.
- **Modern UI**:
  - Dark Mode / Light Mode support.
  - Mobile-first responsive design (Drawer navigation).

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- Docker (for local PostgreSQL)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <your-repo-url>
    cd brotherhood
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Setup Environment Variables**
    Create a `.env` file in the root directory and add your keys (see `.env.example` if available, or use the patterns below):
    ```env
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
    CLERK_SECRET_KEY=...
    DATABASE_URL="postgresql://postgres:password@localhost:5432/discord-clone?schema=public"
    ```

4.  **Start Database**
    ```bash
    docker-compose up -d
    ```

5.  **Run Migrations**
    ```bash
    npx prisma db push
    ```

6.  **Start Development Server**
    ```bash
    npm run dev
    ```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
