export function hexToRgb(hex) {

    if (!hex) return null;

    let color = hex.trim();

    if (color.startsWith("#")) {
        color = color.slice(1);
    }

    if (color.length === 3) {
        color = color
            .split("")
            .map(char => char + char)
            .join("");
    }

    if (!/^[0-9A-Fa-f]{6}$/.test(color)) {
        return null;
    }

    const r = parseInt(color.substring(0, 2), 16);
    const g = parseInt(color.substring(2, 4), 16);
    const b = parseInt(color.substring(4, 6), 16);

    return { r, g, b };

}

export function rgbToHex(r, g, b) {

    if (
        r === "" ||
        g === "" ||
        b === ""
    ) {
        return "";
    }

    const red = Math.max(0, Math.min(255, Number(r)));
    const green = Math.max(0, Math.min(255, Number(g)));
    const blue = Math.max(0, Math.min(255, Number(b)));

    return (
        "#" +
        [red, green, blue]
            .map(value =>
                value
                    .toString(16)
                    .padStart(2, "0")
            )
            .join("")
            .toUpperCase()
    );

}