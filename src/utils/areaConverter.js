const conversionFactors = {
    squareMeter: 1,
    squareKilometer: 1000000,
    squareCentimeter: 0.0001,
    squareMillimeter: 0.000001,
    hectare: 10000,
    acre: 4046.8564224,
    squareFoot: 0.09290304,
    squareInch: 0.00064516,
    squareYard: 0.83612736,
    squareMile: 2589988.110336,
};

export function convertArea(value, from, to) {
    if (value === "" || isNaN(value)) {
        return "";
    }

    const squareMeters = Number(value) * conversionFactors[from];

    const result = squareMeters / conversionFactors[to];

    return Number(result.toFixed(6));
}