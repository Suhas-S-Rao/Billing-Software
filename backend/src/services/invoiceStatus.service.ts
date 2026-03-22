import prisma from "../db/prisma";
let hasRunToday = false;

export const updateOverdueInvoicesOnce = async () => {
    if (hasRunToday) {
        console.log("⏭️ Overdue already checked in this session");
        return;
    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);
    const result = await prisma.invoice.updateMany({
        where: {
            balance: { gt: 0 },
            dueDate: { lt: today },
            status: {
                notIn: ["Overdue", "Paid", "Cancelled", "Draft"]
            }
        },
        data: {
            status: "Overdue"
        }
    });

    hasRunToday = true;

    console.log(`✅ Overdue updated: ${result.count} invoices`);
};