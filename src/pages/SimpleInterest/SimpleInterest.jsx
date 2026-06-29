import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {
    calculateSimpleInterest,
} from "../../utils/simpleInterestCalculator";

import {

    useToast,

} from "../../components/Toast/ToastContext";

import toast from "react-hot-toast";

import "./SimpleInterest.css";

function SimpleInterest() {

    const [principal, setPrincipal] =
        useState("");

    const [rate, setRate] =
        useState("");

    const [years, setYears] =
        useState("");

    const result =
        calculateSimpleInterest(
            principal,
            rate,
            years
        );

    function clearAll() {

        setPrincipal("");

        setRate("");

        setYears("");

    }

    async function copyResult() {

        if (!result) return;

        await navigator.clipboard.writeText(

`Principal : ₹${result.principal}

Interest : ₹${result.interest}

Total Amount : ₹${result.amount}`

        );

toast.success(
    "Result copied successfully!"
);

    }

    return (

        <ConverterLayout
            title="Simple Interest Calculator"
        >

            <div className="input-group">

                <label>

                    Principal Amount

                </label>

                <input
                    type="number"
                    value={principal}
                    onChange={(e)=>
                        setPrincipal(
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

                    Time (Years)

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

                    <div className="interest-card">

                        <h2>

                            Investment Summary

                        </h2>

                        <div>

                            <span>

                                Principal

                            </span>

                            <strong>

                                ₹{result.principal}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Interest Earned

                            </span>

                            <strong>

                                ₹{result.interest}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Total Amount

                            </span>

                            <strong>

                                ₹{result.amount}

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

export default SimpleInterest;