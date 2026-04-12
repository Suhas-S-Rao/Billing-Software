import prisma from "../db/prisma";
import { generateInvoiceNumber } from "../helpers";

export const getInvoices = async () => {
    const invoices = await prisma.invoice.findMany({
        select: {
            id: true,
            number: true,
            date: true,
            dueDate: true,
            clientId: true,
            items: {
                select: {
                    id: true,
                    serviceName: true,
                    description: true,
                    quantity: true,
                    price: true,
                    discountType: true,
                    discount: true,
                    taxableAmt: true,
                    sgst: true,
                    cgst: true,
                    igst: true,
                    taxAmt: true,
                    total: true,
                },
            },
            taxableAmt: true,
            sgst: true,
            cgst: true,
            igst: true,
            total: true,
            payments: {
                select: {
                    id: true,
                    mode: true,
                    amount: true,
                    date: true,
                    notes: true,
                },
            },
            amountPaid: true,
            balance: true,
            status: true,
        },
        orderBy: { createdOn: "desc" },
    });

    return invoices?.map((inv) => ({
        ...inv,
        date: inv.date.toISOString(),
        dueDate: inv.dueDate?.toISOString(),
        payments: inv.payments.map((p) => ({
            ...p,
            date: p.date.toISOString(),
        })),
    }));
};

export const getInvoice = async (id: string) => {
    return prisma.invoice.findUnique({
        select: {
            id: true,
            number: true,
            date: true,
            dueDate: true,
            clientId: true,
            items: {
                select: {
                    id: true,
                    serviceName: true,
                    description: true,
                    quantity: true,
                    price: true,
                    discountType: true,
                    discount: true,
                    taxableAmt: true,
                    sgst: true,
                    cgst: true,
                    igst: true,
                    taxAmt: true,
                    total: true,
                },
            },
            taxableAmt: true,
            sgst: true,
            cgst: true,
            igst: true,
            total: true,
            payments: {
                select: {
                    id: true,
                    mode: true,
                    amount: true,
                    date: true,
                    notes: true,
                },
            },
            amountPaid: true,
            balance: true,
            status: true,
        },
        where: { id },
    });
};

export const createInvoices = async (data: any) => {
    return await prisma.$transaction(async (tx) => {
        const settings = await tx.invoiceNumberFormat.findFirst();
        if (!settings) throw new Error("Invoice settings not found");

        const invoiceNumber = await generateInvoiceNumber(tx, settings.type, settings.prefix);
        const { id, items, payments, number, ...invoiceData } = data;

        return await tx.invoice.create({
            data: {
                ...invoiceData,
                number: invoiceNumber,
                status: invoiceData.status as "Draft" | "Paid" | "Partial" | "Overdue" | "Cancelled",
                items: {
                    create: items.map((item: any) => {
                        const { id, ...rest } = item;
                        return rest;
                    }),
                },

                payments: payments?.length
                    ? {
                          create: payments.map((payment: any) => {
                              const { id, ...rest } = payment;
                              return rest;
                          }),
                      }
                    : undefined,
            },
            include: {
                client: true,
                items: true,
                payments: true,
            },
        });
    });
};

export const updateInvoice = async (invoiceId: string, data: any) => {
    return await prisma.$transaction(async (tx) => {
        const { items, payments, number, ...invoiceData } = data;

        await tx.invoice.update({
            where: { id: invoiceId },
            data: invoiceData,
        });

        const existingItems = await tx.invoiceItem.findMany({
            where: { invoiceId },
        });
        const existingItemIds = existingItems.map((i) => i.id);
        const incomingItemIds = items.map((i: any) => i.id);
        const newItemIds = incomingItemIds.filter((x: any) => !existingItemIds.includes(x));
        const updateItemIds = incomingItemIds.filter((x: any) => existingItemIds.includes(x));
        const itemsToDelete = existingItemIds.filter((id) => !incomingItemIds.includes(id));
        if (itemsToDelete.length) {
            await tx.invoiceItem.deleteMany({
                where: { id: { in: itemsToDelete } },
            });
        }
        for (const item of items) {
            if (updateItemIds.includes(item.id)) {
                const { id, ...rest } = item;
                await tx.invoiceItem.update({
                    where: { id },
                    data: rest,
                });
            }
        }
        const newItems = items.filter((i: any) => newItemIds.includes(i.id));
        if (newItems.length) {
            await tx.invoiceItem.createMany({
                data: newItems.map((item: any) => {
                    const { id, ...rest } = item;
                    return {
                        ...rest,
                        invoiceId,
                    };
                }),
            });
        }
        const existingPayments = await tx.payment.findMany({
            where: { invoiceId },
        });
        const existingPaymentIds = existingPayments.map((p) => p.id);
        const incomingPaymentIds = payments.map((p: any) => p.id);
        const newPaymentIds = incomingPaymentIds.filter((x: any) => !existingPaymentIds.includes(x));
        const updatePaymentIds = incomingPaymentIds.filter((x: any) => existingPaymentIds.includes(x));
        const paymentsToDelete = existingPaymentIds.filter((id) => !incomingPaymentIds.includes(id));
        if (paymentsToDelete.length) {
            await tx.payment.deleteMany({
                where: { id: { in: paymentsToDelete } },
            });
        }
        for (const payment of payments) {
            if (updatePaymentIds.includes(payment.id)) {
                const { id, ...rest } = payment;
                await tx.payment.update({
                    where: { id },
                    data: rest,
                });
            }
        }
        const newPayments = payments.filter((i: any) => newPaymentIds.includes(i.id));
        if (newPayments.length) {
            await tx.payment.createMany({
                data: newPayments.map((payment: any) => {
                    const { id, ...rest } = payment;
                    return {
                        ...rest,
                        invoiceId,
                    };
                }),
            });
        }
        return await getInvoice(invoiceId);
    });
};
