import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const systemConfig = {
    logoUrl: 'https://example.com/logo.png',
    faviconUrl: 'https://example.com/favicon.png',
    companyId: '324a764b-c756-4ed1-916c-4651d4a7e7af', // Asegúrate de que este ID exista
    branchId: 'b0161136-f19b-441e-934f-b115c0b36964',  // Asegúrate de que este ID exista
};

export async function seedSystemConfig() {
    console.log('🌱 Seeding System Configuration...');

    // Usamos upsert basado en branchId que es @unique en el schema
    await prisma.systemConfiguration.create({
        data: {
            logoUrl: systemConfig.logoUrl,
            faviconUrl: systemConfig.faviconUrl,
            companyId: systemConfig.companyId,
            branchId: systemConfig.branchId,
        },
    });

    console.log(`✅ System configuration created for branch: ${systemConfig.branchId}`);
    console.log('✨ System config seeding completed!');
}

if (require.main === module) {
    seedSystemConfig()
        .catch((e) => {
            console.error('❌ Error seeding system config:', e);
            process.exit(1);
        })
        .finally(async () => {
            await prisma.$disconnect();
        });
}
