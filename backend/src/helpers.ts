import { customAlphabet } from "nanoid";

export function getFinancialYear(date: Date): string {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;

    if (month >= 4) {
        const nextYear = (year + 1).toString().slice(-2);
        return `${year.toString().slice(-2)}-${nextYear}`;
    } else {
        const prevYear = (year - 1).toString().slice(-2);
        return `${prevYear}-${year.toString().slice(-2)}`;
    }
}

export function formatDate(date: Date): string {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${dd}${mm}${yyyy}`;
}

export function getMonthName(date: Date): string {
    return date.toLocaleString("en-GB", { month: "short" }).toUpperCase();
}

export async function getNextSequence(tx: any, key: string, prefix?: string | null): Promise<string> {
    const counter = await tx.invoiceCounter.upsert({
        where: { key },
        update: { value: { increment: 1 } },
        create: { key, value: 1 }
    });
    const seq = String(counter.value).padStart(4, "0");
    return prefix ? `${prefix}-${seq}` : seq;
}

type InvoiceFormatType = "SEQ" | "YEAR" | "FY" | "MY" | "DATE" | "FYM" | "UUID";

export async function generateInvoiceNumber(tx: any, formatType: InvoiceFormatType, prefix?: string | null): Promise<string> {
    const now = new Date();
    switch (formatType) {
        case "SEQ": {
            return await getNextSequence(tx, "SEQ", prefix);
        }
        case "YEAR": {
            const year = now.getFullYear();
            return await getNextSequence(tx, `YEAR-${year}`, prefix ? `${prefix}-${year}` : `${year}`);
        }
        case "FY": {
            const fy = getFinancialYear(now);
            return await getNextSequence(tx, `FY-${fy}`, prefix ? `${prefix}-${fy}` : `${fy}`);
        }
        case "MY": {
            const month = String(now.getMonth() + 1).padStart(2, "0");
            const year = now.getFullYear().toString().slice(-2);
            return await getNextSequence(tx, `MY-${month}-${year}`, prefix ? `${prefix}-${month}-${year}` : `${month}-${year}`);
        }
        case "DATE": {
            const date = formatDate(now);
            return await getNextSequence(tx, `DATE-${date}`, prefix ? `${prefix}-${date}` : `${date}`);
        }
        case "FYM": {
            const fy = getFinancialYear(now);
            const month = getMonthName(now);
            return await getNextSequence(tx, `FYM-${fy}-${month}`, prefix ? `${prefix}-${fy}-${month}` : `${fy}-${month}`);
        }
        case "UUID": {
            const id = crypto.randomUUID().slice(0, 12).toUpperCase();
            return prefix ? `${prefix} - ${id}` : `${id}`;
        }
        default:
            throw new Error("Invalid invoice format type");
    }
}

const nanoid = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 10);

export const generateSupportId = () : string => {
  return `SUP-${nanoid()}`;
};