import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {
    calculateProfitLoss,
} from "../../utils/profitLossCalculator";

import {

    useToast,

} from "../../components/Toast/ToastContext";

import toast from "react-hot-toast";

import "./ProfitLoss.css";

function ProfitLoss() {

    const [costPrice, setCostPrice] =
        useState("");

    const [sellingPrice, setSellingPrice] =
        useState("");

    const result =
        calculateProfitLoss(
            costPrice,
            sellingPrice
        );

    function clearAll() {

        setCostPrice("");

        setSellingPrice("");

    }

    async function copyResult() {

        if (!result) return;

        await navigator.clipboard.writeText(

`Cost Price : ₹${result.costPrice}

Selling Price : ₹${result.sellingPrice}

${result.status} : ₹${result.difference}

${result.status} % : ${result.percentage}%`

        );

toast.success(
    "Result copied successfully!"
);

    }

    return (

        <ConverterLayout
            title="Profit / Loss Calculator"
        >

            <div className="input-group">

                <label>

                    Cost Price

                </label>

                <input
                    type="number"
                    value={costPrice}
                    onChange={(e)=>
                        setCostPrice(
                            e.target.value
                        )
                    }
                />

            </div>

            <div className="input-group">

                <label>

                    Selling Price

                </label>

                <input
                    type="number"
                    value={sellingPrice}
                    onChange={(e)=>
                        setSellingPrice(
                            e.target.value
                        )
                    }
                />

            </div>

            {

                result && (

                    <div className="result-card">

                        <h2>

                            Result

                        </h2>

                        <div>

                            <span>

                                Cost Price

                            </span>

                            <strong>

                                ₹{result.costPrice}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Selling Price

                            </span>

                            <strong>

                                ₹{result.sellingPrice}

                            </strong>

                        </div>

                        <div>

                            <span>

                                {result.status}

                            </span>

                            <strong>

                                ₹{result.difference}

                            </strong>

                        </div>

                        <div>

                            <span>

                                {result.status} %

                            </span>

                            <strong>

                                {result.percentage}%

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

export default ProfitLoss;