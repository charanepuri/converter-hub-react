export function calculateAverage(input) {

    const numbers = input
        .split(",")
        .map(number => Number(number.trim()))
        .filter(number => !isNaN(number));

    if (numbers.length === 0) {

        return null;

    }

    const sum = numbers.reduce(

        (total, number) =>

            total + number,

        0

    );

    const average =
        sum / numbers.length;

    const highest =
        Math.max(...numbers);

    const lowest =
        Math.min(...numbers);

    return {

        count: numbers.length,

        sum,

        average,

        highest,

        lowest,

    };

}