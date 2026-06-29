export function calculateDiscount(
    originalPrice,
    discount
) {

    if (
        originalPrice === "" ||
        discount === ""
    ) {
        return null;
    }

    const price = Number(originalPrice);

    const percentage = Number(discount);

    const discountAmount =
        (price * percentage) / 100;

    const finalPrice =
        price - discountAmount;

    return {

        originalPrice: price.toFixed(2),

        discount,

        discountAmount:
            discountAmount.toFixed(2),

        finalPrice:
            finalPrice.toFixed(2),

        savings:
            discountAmount.toFixed(2),

    };

}