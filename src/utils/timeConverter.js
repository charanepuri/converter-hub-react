const conversionFactors = {
    second: 1,
    millisecond: 0.001,
    minute: 60,
    hour: 3600,
    day: 86400,
    week: 604800,
    month: 2592000,
    year: 31536000,
};

export function convertTime(value, from, to) {
    if (value === "" || isNaN(value)) {
        return "";
    }

    const seconds =
        Number(value) *
        conversionFactors[from];

    const result =
        seconds /
        conversionFactors[to];

    return Number(result.toFixed(6));
}