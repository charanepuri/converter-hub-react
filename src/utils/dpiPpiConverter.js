export function convertDpiPpi(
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

    return Number(value);
}