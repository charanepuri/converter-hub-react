import { useState } from "react";

import toast from "react-hot-toast";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";

import ActionButtons from "../../components/ActionButtons/ActionButtons";

import { calculateEMI } from "../../utils/emiCalculator";

import "./EMICalculator.css";

function EMICalculator() {

    const [loanAmount, setLoanAmount] =

        useState("");

    const [interestRate, setInterestRate] =

        useState("");

    const [tenure, setTenure] =

        useState("");

    const [type, setType] =

        useState("years");

    const months =

        type === "years"

            ? Number(tenure) * 12

            : Number(tenure);

    const result =

        loanAmount &&

        interestRate &&

        tenure

            ? calculateEMI(

                  Number(loanAmount),

                  Number(interestRate),

                  months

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

`Loan Amount : ₹${loanAmount}

Interest Rate : ${interestRate}%

Tenure : ${tenure} ${type}

Monthly EMI : ₹${result.emi.toFixed(2)}

Total Interest : ₹${result.totalInterest.toFixed(2)}

Total Payment : ₹${result.totalPayment.toFixed(2)}`

        );

        toast.success(

            "Copied Successfully"

        );

    }

    function clearAll() {

        setLoanAmount("");

        setInterestRate("");

        setTenure("");

        setType("years");

        toast.success(

            "Cleared Successfully"

        );

    }

    return (

        <ConverterLayout

            title="EMI Calculator"

        >

            <div className="input-group">

                <label>

                    Loan Amount (₹)

                </label>

                <input

                    type="number"

                    value={loanAmount}

                    onChange={(e)=>

                        setLoanAmount(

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

                    value={interestRate}

                    onChange={(e)=>

                        setInterestRate(

                            e.target.value

                        )

                    }

                />

            </div>

            <div className="input-group">

                <label>

                    Loan Tenure

                </label>

                <input

                    type="number"

                    value={tenure}

                    onChange={(e)=>

                        setTenure(

                            e.target.value

                        )

                    }

                />

            </div>

            <div className="input-group">

                <label>

                    Duration

                </label>

                <select

                    value={type}

                    onChange={(e)=>

                        setType(

                            e.target.value

                        )

                    }

                >

                    <option value="years">

                        Years

                    </option>

                    <option value="months">

                        Months

                    </option>

                </select>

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

export default EMICalculator;