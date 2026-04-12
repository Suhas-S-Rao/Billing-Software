import prisma from "../db/prisma";

export const getServices = async () => {
    return prisma.service.findMany({
        select: {
            id: true,
            name: true,
            description: true,
            price: true,
            status: true,
            sgst: true,
            cgst: true,
            igst: true,
        },
        orderBy: { createdOn: "desc" },
    });
};

export const getService = async (id: string) => {
    return prisma.service.findUnique({
        select: {
            id: true,
            name: true,
            description: true,
            price: true,
            status: true,
            sgst: true,
            cgst: true,
            igst: true,
        },
        where: { id },
    });
};

export const createService = async (data: any) => {
    const { id, ...rest } = data;
    return prisma.service.create({
        data: rest,
    });
};

export const updateService = async (id: string, data: any) => {
    return prisma.service.update({
        where: { id },
        data,
    });
};
