import prisma from "../db/prisma";

export const getInvoices = async () => {
    return prisma.invoice.findMany({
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
                    total: true
                }
            },
            taxableAmt: true,
            sgct: true,
            cgst: true,
            igst: true,
            total: true,
            payments: {
                select: {
                    id: true,
                    mode: true,
                    amount: true,
                    date: true,
                    notes: true
                }
            },
            amountPaid: true,
            balance: true,
            status: true
        }
    });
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
                    total: true
                }
            },
            taxableAmt: true,
            sgct: true,
            cgst: true,
            igst: true,
            total: true,
            payments: {
                select: {
                    id: true,
                    mode: true,
                    amount: true,
                    date: true,
                    notes: true
                }
            },
            amountPaid: true,
            balance: true,
            status: true
        },
        where: { id }
    });
};

export const createInvoice = async (data: any) => {
    return prisma.invoice.create({
        data
    });
};

export const updateInvoice = async (id: string, data: any) => {
    return prisma.invoice.update({
        where: { id },
        data
    });
};