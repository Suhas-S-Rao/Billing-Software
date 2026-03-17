import prisma from "../db/prisma";
export const BASE_URL = "http://localhost:5000";

export const getPrintSettings = async () => {
    const printSettings = await prisma.invoiceSettings.findMany({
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
    if (!printSettings) return null;

    return printSettings.map(printSet =>({
        ...printSet, signature: printSet.signature ? `${BASE_URL}/uploads/${printSet.signature}` : ""
    }));

};

export const updatePrintSetting = async (id: string, data: any) => {
    return prisma.invoiceSettings.update({
        where: { id },
        data
    });
};


export const getCompanySettings = async () => {
    const companySettings = await prisma.company.findFirst({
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
    if (!companySettings) return null;

    return {
        ...companySettings, logo: companySettings.logo ? `${BASE_URL}/uploads/${companySettings.logo}` : ""
    };
};

export const updateCompanySetting = async (data: any) => {
    return prisma.company.update({
        where: { id: "COMPANY" },
        data
    });
};