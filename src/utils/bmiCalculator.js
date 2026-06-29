export function calculateBMI(weight, height) {
    if (
        weight === "" ||
        height === "" ||
        Number(weight) <= 0 ||
        Number(height) <= 0
    ) {
        return "";
    }

    const heightInMeters = Number(height) / 100;

    const bmi =
        Number(weight) /
        (heightInMeters * heightInMeters);

    return bmi.toFixed(2);
}

export function getBMICategory(bmi) {
    if (bmi === "") return "";

    const value = Number(bmi);

    if (value < 18.5) {
        return "Underweight";
    }

    if (value < 25) {
        return "Normal Weight";
    }

    if (value < 30) {
        return "Overweight";
    }

    return "Obese";
}