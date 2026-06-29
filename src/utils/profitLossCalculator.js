export function calculateProfitLoss(
    costPrice,
    sellingPrice
) {

    if (
        costPrice === "" ||
        sellingPrice === ""
    ) {
        return null;
    }

    const cp = Number(costPrice);

    const sp = Number(sellingPrice);

    if (cp <= 0) {
        return null;
    }

    const difference = sp - cp;

    const percentage =
        (Math.abs(difference) / cp) * 100;

    return {

        costPrice: cp.toFixed(2),

        sellingPrice: sp.toFixed(2),

        difference:
            Math.abs(difference).toFixed(2),

        percentage:
            percentage.toFixed(2),

        status:
            difference > 0
                ? "Profit"
                : difference < 0
                ? "Loss"
                : "No Profit No Loss",

    };

}