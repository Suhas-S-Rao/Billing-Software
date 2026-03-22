import prisma from "../db/prisma";

export const getPrintSettings = async () => {
    return prisma.invoiceSettings.findMany({
        select: {
            id: true,
            paperSize: true,
            paperWidth: true,
            paperHeight: true,
            marginTop: true,
            marginBottom: true,
            marginLeft: true,
            marginRight: true,
            showHeader: true,
            showAddress: true,
            showPhone: true,
            showEmail: true,
            showLogo: true,
            logoSize: true,
            logoPosition: true,
            titlePosition: true,
            showClientDetails: true,
            showClientAddress: true,
            showClientPhone: true,
            showClientEmail: true,
            showFooter: true,
            footerText: true,
            showSignature: true,
            signature: true,
            showPageNumber: true
        },
        orderBy: { createdOn: "asc" }
    });
};

export const updatePrintSetting = async (id: string, data: any) => {
    return prisma.invoiceSettings.update({
        where: { id },
        data
    });
};

export const getCompanySettings = async () => {
    return prisma.company.findFirst({
        select: {
            name: true,
            address: true,
            phone: true,
            email: true,
            pan: true,
            gstin: true,
            logo: true
        }
    });
};

export const updateCompanySetting = async (data: any) => {
    return prisma.company.update({
        where: { id: "COMPANY" },
        data
    });
};