const frequencies = {
    yearly: 1,
    halfYearly: 2,
    quarterly: 4,
    monthly: 12,
    daily: 365,
};

export function calculateCompoundInterest(
    principal,
    rate,
    years,
    frequency
) {

    if (
        principal === "" ||
        rate === "" ||
        years === ""
    ) {
        return null;
    }

    const P = Number(principal);

    const R = Number(rate) / 100;

    const T = Number(years);

    const N = frequencies[frequency];

    const amount =
        P * Math.pow(
            1 + (R / N),
            N * T
        );

    const interest =
        amount - P;

    return {

        principal:
            P.toFixed(2),

        amount:
            amount.toFixed(2),

        interest:
            interest.toFixed(2),

        years: T,

        rate:
            Number(rate).toFixed(2),

    };

}