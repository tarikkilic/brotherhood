import { PrismaClient } from "@prisma/client";
import "dotenv/config"

const prisma = new PrismaClient({
    datasources: {
        db: {
            url: process.env.DATABASE_URL
        }
    }
});

const MOCK_USER_ID = "mock-user-123";

async function main() {
    console.log("Seeding mock profile...");
    const profile = await prisma.profile.upsert({
        where: { userId: MOCK_USER_ID },
        update: {},
        create: {
            id: "mock-profile-123",
            userId: MOCK_USER_ID,
            name: "Test User",
            email: "test@example.com",
            imageUrl: "https://github.com/shadcn.png"
        }
    });
    console.log("Mock profile ensured:", profile);
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
