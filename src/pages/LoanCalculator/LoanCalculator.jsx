import { useState } from "react";

import toast from "react-hot-toast";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import { calculateLoan } from "../../utils/loanCalculator";

import "./LoanCalculator.css";

function LoanCalculator() {

    const [amount, setAmount] =

        useState("");

    const [rate, setRate] =

        useState("");

    const [years, setYears] =

        useState("");

    const result =

        amount &&
        rate &&
        years

            ? calculateLoan(

                  Number(amount),

                  Number(rate),

                  Number(years)

              )

            : null;

    async function copyResult() {

        if (!result) {

            toast.error(
                "Nothing to copy"
            );

            return;

        }

        await navigator.clipboard.writeText(

`Loan Amount : ₹${amount}

Interest Rate : ${rate}%

Loan Term : ${years} Years

Monthly EMI : ₹${result.emi.toFixed(2)}

Total Interest : ₹${result.totalInterest.toFixed(2)}

Total Payment : ₹${result.totalPayment.toFixed(2)}

Interest Percentage : ${result.interestPercentage.toFixed(2)}%`

        );

        toast.success(
            "Copied Successfully"
        );

    }

    function clearAll() {

        setAmount("");

        setRate("");

        setYears("");

        toast.success(
            "Cleared Successfully"
        );

    }

    return (

        <ConverterLayout
            title="Loan Calculator"
        >

            <div className="input-group">

                <label>

                    Loan Amount (₹)

                </label>

                <input
                    type="number"
                    value={amount}
                    onChange={(e)=>

                        setAmount(
                            e.target.value
                        )

                    }
                />

            </div>

            <div className="input-group">

                <label>

                    Interest Rate (%)

                </label>

                <input
                    type="number"
                    value={rate}
                    onChange={(e)=>

                        setRate(
                            e.target.value
                        )

                    }
                />

            </div>

            <div className="input-group">

                <label>

                    Loan Term (Years)

                </label>

                <input
                    type="number"
                    value={years}
                    onChange={(e)=>

                        setYears(
                            e.target.value
                        )

                    }
                />

            </div>

            {

                result && (

                    <div className="result-card">

                        <div>

                            <span>

                                Monthly EMI

                            </span>

                            <strong>

                                ₹{result.emi.toFixed(2)}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Total Interest

                            </span>

                            <strong>

                                ₹{result.totalInterest.toFixed(2)}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Total Payment

                            </span>

                            <strong>

                                ₹{result.totalPayment.toFixed(2)}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Interest %

                            </span>

                            <strong>

                                {result.interestPercentage.toFixed(2)}%

                            </strong>

                        </div>

                    </div>

                )

            }

            <ActionButtons

                onCopy={copyResult}

                onClear={clearAll}

            />

        </ConverterLayout>

    );

}

export default LoanCalculator;