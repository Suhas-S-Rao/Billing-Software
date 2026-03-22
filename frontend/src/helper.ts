import { BASE_IMAGE_URL } from "./constants";

export const numberToWords = (amount: number): string => {
    const ones = [
        "", "One", "Two", "Three", "Four", "Five", "Six",
        "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
        "Thirteen", "Fourteen", "Fifteen", "Sixteen",
        "Seventeen", "Eighteen", "Nineteen"
    ];

    const tens = [
        "", "", "Twenty", "Thirty", "Forty",
        "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
    ];

    const twoDigits = (n: number): string => {
        if (n < 20) return ones[n];
        return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
    };

    const threeDigits = (n: number): string => {
        if (n === 0) return "";
        if (n < 100) return twoDigits(n);

        return (
            ones[Math.floor(n / 100)] +
            " Hundred" +
            (n % 100 ? " " + twoDigits(n % 100) : "")
        );
    };

    const convert = (num: number): string => {
        if (num === 0) return "Zero";

        const crore = Math.floor(num / 10000000);
        num %= 10000000;

        const lakh = Math.floor(num / 100000);
        num %= 100000;

        const thousand = Math.floor(num / 1000);
        num %= 1000;

        const hundred = num;

        let result = "";

        if (crore) result += twoDigits(crore) + " Crore ";
        if (lakh) result += twoDigits(lakh) + " Lakh ";
        if (thousand) result += twoDigits(thousand) + " Thousand ";
        if (hundred) result += threeDigits(hundred);

        return result.trim();
    };

    const rupees = Math.floor(amount);
    const paise = Math.round((amount - rupees) * 100);

    let words = convert(rupees) + " Rupees";

    if (paise > 0) {
        words += " and " + convert(paise) + " Paise";
    }

    return words + " Only";
};

export const numberFormat = (num: number | string) => {
    if (num !== undefined && num !== null) {
        return num.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
    }
    return undefined;
}

export const getImageURL = (name: string) => {
    return BASE_IMAGE_URL + name;
}