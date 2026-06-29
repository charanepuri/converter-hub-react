export function calculateSimpleInterest(
    principal,
    rate,
    years
) {

    if (
        principal === "" ||
        rate === "" ||
        years === ""
    ) {
        return null;
    }

    const P = Number(principal);

    const R = Number(rate);

    const T = Number(years);

    if (P <= 0 || R < 0 || T <= 0) {
        return null;
    }

    const interest =
        (P * R * T) / 100;

    const amount =
        P + interest;

    return {

        principal:
            P.toFixed(2),

        rate:
            R.toFixed(2),

        years:
            T,

        interest:
            interest.toFixed(2),

        amount:
            amount.toFixed(2),

    };

}