const fileFactors = {
    MB: 1000 ** 2,
    GB: 1000 ** 3,
    TB: 1000 ** 4,
};

const speedFactors = {
    Mbps: 1000 ** 2,
    Gbps: 1000 ** 3,
    MBps: 8 * 1000 ** 2,
    GBps: 8 * 1000 ** 3,
};

export function calculateTransferTime(
    fileSize,
    fileUnit,
    speed,
    speedUnit
) {
    if (
        fileSize === "" ||
        speed === "" ||
        Number(speed) <= 0
    ) {
        return null;
    }

    const totalBits =
        Number(fileSize) *
        fileFactors[fileUnit] *
        8;

    const bitsPerSecond =
        Number(speed) *
        speedFactors[speedUnit];

    const totalSeconds =
        totalBits /
        bitsPerSecond;

    const days =
        Math.floor(totalSeconds / 86400);

    const hours =
        Math.floor(
            (totalSeconds % 86400) / 3600
        );

    const minutes =
        Math.floor(
            (totalSeconds % 3600) / 60
        );

    const seconds =
        Math.floor(totalSeconds % 60);

    return {
        totalSeconds:
            totalSeconds.toFixed(2),
        days,
        hours,
        minutes,
        seconds,
    };
}