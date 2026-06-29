const conversionFactors = {
    meterPerSecond: 1,
    kilometerPerHour: 0.277777778,
    milePerHour: 0.44704,
    footPerSecond: 0.3048,
    knot: 0.514444,
};

export function convertSpeed(value, from, to) {
    if (value === "" || isNaN(value)) {
        return "";
    }

    const metersPerSecond =
        Number(value) *
        conversionFactors[from];

    const result =
        metersPerSecond /
        conversionFactors[to];

    return Number(result.toFixed(6));
}