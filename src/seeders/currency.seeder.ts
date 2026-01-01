import { PrismaClient } from '@prisma/client';


const prisma = new PrismaClient();

const currency = [
    {
        name: 'Soles',
        symbol: 'PEN',
        isActive: true
    },
    {
        name: 'Dolares',
        symbol: 'USD',
        isActive: true
    },

];

export async function seedCurrency() {
    console.log('🌱 Seeding Currencies...');

    for (const currencies of currency) {
        await prisma.currency.upsert({
            where: { name: currencies.name },
            update: {
                name: currencies.name,
                isActive: true,
            },
            create: {

                name: currencies.name,
                symbol: currencies.symbol,
                isActive: true,
            },
        });
        console.log(`✅ currencies created/updated: ${currencies.name} (${currencies.symbol})`);
    }

    console.log('✨ currencies seeding completed!');
}

// Si se ejecuta directamente este archivo
if (require.main === module) {
    seedCurrency()
        .catch((e) => {
            console.error('❌ Error seeding currencies:', e);
            process.exit(1);
        })
        .finally(async () => {
            await prisma.$disconnect();
        });
}
