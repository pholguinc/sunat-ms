import { PrismaClient } from '@prisma/client';


const prisma = new PrismaClient();

const receiptTypes = [
    {
        name: 'Factura',
        code: '01'
    },
    {
        name: 'Boleta',
        code: '03',
    },
    {
        name: 'Nota de Crédito',
        code: '07',
    },
    {
        name: 'Nota de Débito',
        code: '08',
    },
    {
        name: 'Guía de Remisión',
        code: '09',
    },
    {
        name: 'RESUMEN ANULACIONES',
        code: 'RA',
    },
    {
        name: 'RESUMEN COMPROBANTE',
        code: 'RC',
    },
];

export async function seedReceiptType() {
    console.log('🌱 Seeding DocumentTypes...');

    for (const rcptType of receiptTypes) {
        await prisma.receiptType.upsert({
            where: { code: rcptType.code },
            update: {
                name: rcptType.name,
                isActive: true,
            },
            create: {
                name: rcptType.name,
                code: rcptType.code,
                isActive: true,
            },
        });
        console.log(`✅ ReceiptType created/updated: ${rcptType.name} (${rcptType.code})`);
    }

    console.log('✨ ReceiptTypes seeding completed!');
}

// Si se ejecuta directamente este archivo
if (require.main === module) {
    seedReceiptType()
        .catch((e) => {
            console.error('❌ Error seeding ReceiptTypes:', e);
            process.exit(1);
        })
        .finally(async () => {
            await prisma.$disconnect();
        });
}
