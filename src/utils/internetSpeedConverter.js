const conversionFactors = {
    bps: 1,

    kbps: 1000,
    mbps: 1000 ** 2,
    gbps: 1000 ** 3,
    tbps: 1000 ** 4,

    Bps: 8,
    KBps: 8000,
    MBps: 8000000,
    GBps: 8000000000,
};

export function convertInternetSpeed(
    value,
    from,
    to
) {
    if (
        value === "" ||
        isNaN(value)
    ) {
        return "";
    }

    const bitsPerSecond =
        Number(value) *
        conversionFactors[from];

    const result =
        bitsPerSecond /
        conversionFactors[to];

    return Number(result.toFixed(8));
}