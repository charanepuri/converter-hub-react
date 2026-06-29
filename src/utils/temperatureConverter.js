export function convertTemperature(value, from, to) {
    if (value === "" || isNaN(value)) {
        return "";
    }

    let celsius;

    switch (from) {
        case "celsius":
            celsius = Number(value);
            break;

        case "fahrenheit":
            celsius = (Number(value) - 32) * 5 / 9;
            break;

        case "kelvin":
            celsius = Number(value) - 273.15;
            break;

        default:
            celsius = Number(value);
    }

    let result;

    switch (to) {
        case "celsius":
            result = celsius;
            break;

        case "fahrenheit":
            result = (celsius * 9 / 5) + 32;
            break;

        case "kelvin":
            result = celsius + 273.15;
            break;

        default:
            result = celsius;
    }

    return Number(result.toFixed(2));
}