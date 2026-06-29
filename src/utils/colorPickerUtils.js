import { rgbToHsl } from "./rgbHslConverter";

export function hexToRgb(hex) {

    hex = hex.replace("#", "");

    const bigint = parseInt(hex, 16);

    const r = (bigint >> 16) & 255;

    const g = (bigint >> 8) & 255;

    const b = bigint & 255;

    return { r, g, b };

}

export function getColorDetails(hex) {

    const rgb = hexToRgb(hex);

    const hsl = rgbToHsl(

        rgb.r,

        rgb.g,

        rgb.b

    );

    return {

        hex,

        rgb,

        hsl,

    };

}

export function randomColor() {

    return (

        "#" +

        Math.floor(

            Math.random() * 16777215

        )

            .toString(16)

            .padStart(6, "0")

            .toUpperCase()

    );

}