const conversionFactors = {
    liter: 1,
    milliliter: 0.001,
    cubicMeter: 1000,
    cubicCentimeter: 0.001,
    gallon: 3.785411784,
    quart: 0.946352946,
    pint: 0.473176473,
    cup: 0.2365882365,
    fluidOunce: 0.0295735296,
};

export function convertVolume(value, from, to) {
    if (value === "" || isNaN(value)) {
        return "";
    }

    const liters =
        Number(value) *
        conversionFactors[from];

    const result =
        liters /
        conversionFactors[to];

    return Number(result.toFixed(6));
}