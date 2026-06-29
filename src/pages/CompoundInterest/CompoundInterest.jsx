import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {

    useToast,

} from "../../components/Toast/ToastContext";

import toast from "react-hot-toast";

import {
    calculateCompoundInterest,
} from "../../utils/compoundInterestCalculator";

import "./CompoundInterest.css";

function CompoundInterest() {

    const [principal, setPrincipal] = useState("");

    const [rate, setRate] = useState("");

    const [years, setYears] = useState("");

    const [frequency, setFrequency] =
        useState("yearly");

    const result =
        calculateCompoundInterest(
            principal,
            rate,
            years,
            frequency
        );

    function clearAll() {

        setPrincipal("");
        setRate("");
        setYears("");
        setFrequency("yearly");

    }

    async function copyResult() {

        if (!result) return;

        await navigator.clipboard.writeText(

`Principal : ₹${result.principal}

Interest : ₹${result.interest}

Final Amount : ₹${result.amount}`

        );

toast.success(
    "Result copied successfully!"
);

    }

    return (

        <ConverterLayout
            title="Compound Interest Calculator"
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

            <div className="input-group">

                <label>

                    Compounding Frequency

                </label>

                <select
                    value={frequency}
                    onChange={(e)=>
                        setFrequency(
                            e.target.value
                        )
                    }
                >

                    <option value="yearly">
                        Yearly
                    </option>

                    <option value="halfYearly">
                        Half-Yearly
                    </option>

                    <option value="quarterly">
                        Quarterly
                    </option>

                    <option value="monthly">
                        Monthly
                    </option>

                    <option value="daily">
                        Daily
                    </option>

                </select>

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

                                Final Amount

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

export default CompoundInterest;