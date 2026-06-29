export function percentageOfNumber(percent, number) {
    if (percent === "" || number === "") return "";
    return ((Number(percent) * Number(number)) / 100).toFixed(2);
}

export function whatPercentage(part, whole) {
    if (
        part === "" ||
        whole === "" ||
        Number(whole) === 0
    ) {
        return "";
    }

    return ((Number(part) / Number(whole)) * 100).toFixed(2);
}

export function percentageIncrease(oldValue, newValue) {
    if (
        oldValue === "" ||
        newValue === "" ||
        Number(oldValue) === 0
    ) {
        return "";
    }

    return (
        ((Number(newValue) - Number(oldValue)) /
            Number(oldValue)) *
        100
    ).toFixed(2);
}

export function percentageDecrease(oldValue, newValue) {
    if (
        oldValue === "" ||
        newValue === "" ||
        Number(oldValue) === 0
    ) {
        return "";
    }

    return (
        ((Number(oldValue) - Number(newValue)) /
            Number(oldValue)) *
        100
    ).toFixed(2);
}