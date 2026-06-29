export function calculateEMI(

    principal,

    annualRate,

    tenureMonths

) {

    const monthlyRate =

        annualRate / 12 / 100;

    const emi =

        (

            principal *

            monthlyRate *

            Math.pow(

                1 + monthlyRate,

                tenureMonths

            )

        ) /

        (

            Math.pow(

                1 + monthlyRate,

                tenureMonths

            ) - 1

        );

    const totalPayment =

        emi * tenureMonths;

    const totalInterest =

        totalPayment - principal;

    return {

        emi,

        totalInterest,

        totalPayment,

    };

}