export function formatCurrency(
    value,
    currency
) {

    return new Intl.NumberFormat(
        "en-US",
        {

            style: "currency",

            currency,

            maximumFractionDigits: 2,

        }

    ).format(value);

}