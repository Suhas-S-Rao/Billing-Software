import prisma from "../db/prisma";

export const getInvoices = async () => {
    return prisma.invoice.findMany({
        select: {
            id: true,
            invoiceNumber: true,
            invoiceDate: true,
            total: true,
            status: true,
            client: {
                select: {
                    id: true,
                    name: true
                }
            },
            items: {
                select: {
                    id: true,
                    serviceName: true,
                    description:true,
                    price: true,
                    quantity: true,
                    amount: true,
                    tax:true
                }
            },
            payments: {
                select: {
                    id:true,
                    amount: true,
                    paymentMode: true,
                    paymentDate: true
                }
            }
        }
    });
};

export const getInvoice = async (id: string) => {
    return prisma.invoice.findUnique({
         select: {
            id: true,
            invoiceNumber: true,
            invoiceDate: true,
            total: true,
            status: true,
            client: {
                select: {
                    id: true,
                    name: true
                }
            },
            items: {
                select: {
                    id: true,
                    serviceName: true,
                    description:true,
                    price: true,
                    quantity: true,
                    amount: true,
                    tax:true
                }
            },
            payments: {
                select: {
                    id:true,
                    amount: true,
                    paymentMode: true,
                    paymentDate: true
                }
            }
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