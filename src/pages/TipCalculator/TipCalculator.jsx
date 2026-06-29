import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {
    calculateTip,
} from "../../utils/tipCalculator";

import {

    useToast,

} from "../../components/Toast/ToastContext";

import "./TipCalculator.css";

import toast from "react-hot-toast";

function TipCalculator() {

    const [bill, setBill] =
        useState("");

    const [tip, setTip] =
        useState("10");

    const [people, setPeople] =
        useState("1");

    const result =
        calculateTip(
            bill,
            tip,
            people
        );

    function clearAll() {

        setBill("");

        setTip("10");

        setPeople("1");

    }

    async function copyResult() {

        if (!result) return;

        await navigator.clipboard.writeText(

`Bill : ₹${result.billAmount}

Tip : ₹${result.tipAmount}

Total : ₹${result.totalAmount}

Per Person : ₹${result.perPerson}`

        );

toast.success(
    "Result copied successfully!"
);

    }

    return (

        <ConverterLayout
            title="Tip Calculator"
        >

            <div className="input-group">

                <label>

                    Bill Amount

                </label>

                <input
                    type="number"
                    value={bill}
                    onChange={(e)=>
                        setBill(
                            e.target.value
                        )
                    }
                />

            </div>

            <div className="input-group">

                <label>

                    Tip %

                </label>

                <input
                    type="number"
                    value={tip}
                    onChange={(e)=>
                        setTip(
                            e.target.value
                        )
                    }
                />

            </div>

            <div className="input-group">

                <label>

                    Number of People

                </label>

                <input
                    type="number"
                    value={people}
                    onChange={(e)=>
                        setPeople(
                            e.target.value
                        )
                    }
                />

            </div>

            {

                result && (

                    <div className="tip-card">

                        <h2>

                            Bill Summary

                        </h2>

                        <div>

                            <span>

                                Bill

                            </span>

                            <strong>

                                ₹{result.billAmount}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Tip

                            </span>

                            <strong>

                                ₹{result.tipAmount}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Total

                            </span>

                            <strong>

                                ₹{result.totalAmount}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Per Person

                            </span>

                            <strong>

                                ₹{result.perPerson}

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

export default TipCalculator;