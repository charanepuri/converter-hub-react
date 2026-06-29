const conversionFactors = {
    kilogram: 1,
    gram: 0.001,
    milligram: 0.000001,
    metricTon: 1000,
    pound: 0.45359237,
    ounce: 0.028349523125,
    stone: 6.35029318,
};

export function convertWeight(value, from, to) {
    if (value === "" || isNaN(value)) {
        return "";
    }

    const kilograms = Number(value) * conversionFactors[from];

    const result = kilograms / conversionFactors[to];

    return Number(result.toFixed(6));
}