const conversionFactors = {
    bit: 1,
    byte: 8,

    kilobit: 1000,
    kilobyte: 8000,

    megabit: 1000000,
    megabyte: 8000000,

    gigabit: 1000000000,
    gigabyte: 8000000000,

    terabit: 1000000000000,
    terabyte: 8000000000000,
};

export function convertBitByte(
    value,
    from,
    to
) {
    if (value === "" || isNaN(value)) {
        return "";
    }

    const bits =
        Number(value) *
        conversionFactors[from];

    const result =
        bits /
        conversionFactors[to];

    return Number(result.toFixed(8));
}