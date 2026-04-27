export const parseNumber = (text: string, max = 2) => {
    const digits = text.replace(/\D/g, "").slice(0, max);
    if (!digits) return undefined;
    const num = Number(digits);
    return Number.isNaN(num) ? undefined : num;
};