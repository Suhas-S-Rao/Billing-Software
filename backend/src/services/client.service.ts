import prisma from "../db/prisma";

export const getClients = async () => {
    return prisma.client.findMany({
        select: {
            id: true,
            name: true,
            phone: true,
            email: true,
            pan: true,
            gstin: true,
            address: true,
            notes: true,
            status: true,
        },
        orderBy: { createdOn: "desc" },
    });
};

export const getClient = async (id: string) => {
    return prisma.client.findUnique({
        select: {
            id: true,
            name: true,
            phone: true,
            email: true,
            pan: true,
            gstin: true,
            address: true,
            notes: true,
            status: true,
        },
        where: { id },
    });
};

export const createClient = async (data: any) => {
    const { id, ...rest } = data;

    return prisma.client.create({
        data: rest,
    });
};

export const updateClient = async (id: string, data: any) => {
    return prisma.client.update({
        where: { id },
        data,
    });
};
