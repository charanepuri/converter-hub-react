import { useState } from "react";

import toast from "react-hot-toast";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";

import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {

    addGST,

    removeGST,

} from "../../utils/gstCalculator";

import "./GSTCalculator.css";

function GSTCalculator() {

    const [amount, setAmount] =
        useState("");

    const [rate, setRate] =
        useState(18);

    const [mode, setMode] =
        useState("add");

    const result =
        amount
            ? mode === "add"
                ? addGST(
                      Number(amount),
                      Number(rate)
                  )
                : removeGST(
                      Number(amount),
                      Number(rate)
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

`Amount : ₹${result.amount.toFixed(2)}

GST : ₹${result.gst.toFixed(2)}

CGST : ₹${result.cgst.toFixed(2)}

SGST : ₹${result.sgst.toFixed(2)}

Total : ₹${result.total.toFixed(2)}`

        );

        toast.success(
            "Copied Successfully"
        );

    }

    function clearAll() {

        setAmount("");

        setRate(18);

        setMode("add");

        toast.success(
            "Cleared Successfully"
        );

    }

    return (

        <ConverterLayout
            title="GST Calculator"
        >

            <div className="input-group">

                <label>

                    Amount (₹)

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

                    GST Rate

                </label>

                <select
                    value={rate}
                    onChange={(e)=>

                        setRate(
                            Number(
                                e.target.value
                            )
                        )

                    }
                >

                    <option value="3">3%</option>

                    <option value="5">5%</option>

                    <option value="12">12%</option>

                    <option value="18">18%</option>

                    <option value="28">28%</option>

                </select>

            </div>

            <div className="mode-buttons">

                <button
                    onClick={() =>
                        setMode("add")
                    }
                >

                    Add GST

                </button>

                <button
                    onClick={() =>
                        setMode("remove")
                    }
                >

                    Remove GST

                </button>

            </div>

            {

                result && (

                    <div className="result-card">

                        <div>

                            <span>

                                GST Amount

                            </span>

                            <strong>

                                ₹{result.gst.toFixed(2)}

                            </strong>

                        </div>

                        <div>

                            <span>

                                CGST

                            </span>

                            <strong>

                                ₹{result.cgst.toFixed(2)}

                            </strong>

                        </div>

                        <div>

                            <span>

                                SGST

                            </span>

                            <strong>

                                ₹{result.sgst.toFixed(2)}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Total

                            </span>

                            <strong>

                                ₹{result.total.toFixed(2)}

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

export default GSTCalculator;