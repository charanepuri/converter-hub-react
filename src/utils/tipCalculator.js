export function calculateTip(
    bill,
    tip,
    people
) {

    if (
        bill === "" ||
        tip === "" ||
        people === ""
    ) {
        return null;
    }

    const billAmount = Number(bill);

    const tipPercentage = Number(tip);

    const totalPeople = Number(people);

    if (
        billAmount <= 0 ||
        totalPeople <= 0
    ) {
        return null;
    }

    const tipAmount =
        (billAmount * tipPercentage) / 100;

    const totalAmount =
        billAmount + tipAmount;

    const perPerson =
        totalAmount / totalPeople;

    return {

        billAmount:
            billAmount.toFixed(2),

        tipPercentage,

        tipAmount:
            tipAmount.toFixed(2),

        totalAmount:
            totalAmount.toFixed(2),

        perPerson:
            perPerson.toFixed(2),

    };

}