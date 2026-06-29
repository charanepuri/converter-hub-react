export function calculateLoan(

    principal,

    annualRate,

    years

) {

    const monthlyRate =

        annualRate / 12 / 100;

    const months = years * 12;

    const emi =

        (

            principal *

            monthlyRate *

            Math.pow(

                1 + monthlyRate,

                months

            )

        ) /

        (

            Math.pow(

                1 + monthlyRate,

                months

            ) - 1

        );

    const totalPayment =

        emi * months;

    const totalInterest =

        totalPayment - principal;

    const interestPercentage =

        (

            totalInterest /

            principal

        ) * 100;

    return {

        emi,

        totalInterest,

        totalPayment,

        interestPercentage,

    };

}