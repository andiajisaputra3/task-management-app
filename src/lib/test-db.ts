import prisma from "@/lib/prisma"

async function main() {
    try {
        await prisma.$connect();

        console.log("Berhasil konek ke database")

        const result = await prisma.$queryRaw`SELECT NOW()`;

        console.log("Database response", result);
    } catch (error) {
        console.error("Gagal konek ke database", error)
    } finally {
        await prisma.$disconnect();
    }
}

main();