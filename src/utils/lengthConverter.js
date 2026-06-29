const conversionFactors = {
    meter: 1,
    kilometer: 1000,
    centimeter: 0.01,
    millimeter: 0.001,
    mile: 1609.344,
    yard: 0.9144,
    foot: 0.3048,
    inch: 0.0254,
};

export function convertLength(value, from, to) {
    if (value === "" || isNaN(value)) {
        return "";
    }

    const meters = Number(value) * conversionFactors[from];

    return (
        meters / conversionFactors[to]
    ).toFixed(4);
}