export function addGST(amount, rate) {

    const gstAmount =
        (amount * rate) / 100;

    const total =
        Number(amount) +
        gstAmount;

    return {

        amount: Number(amount),

        gst: gstAmount,

        cgst: gstAmount / 2,

        sgst: gstAmount / 2,

        total,

    };

}

export function removeGST(total, rate) {

    const amount =
        total / (1 + rate / 100);

    const gst =
        total - amount;

    return {

        amount,

        gst,

        cgst: gst / 2,

        sgst: gst / 2,

        total,

    };

}