import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {
    calculateDiscount,
} from "../../utils/discountCalculator";

import {

    useToast,

} from "../../components/Toast/ToastContext";

import toast from "react-hot-toast";

import "./DiscountCalculator.css";

function DiscountCalculator() {

    const [price, setPrice] =
        useState("");

    const [discount, setDiscount] =
        useState("");

    const result =
        calculateDiscount(
            price,
            discount
        );

    function clearAll() {

        setPrice("");

        setDiscount("");

    }

    async function copyResult() {

        if (!result) return;

        await navigator.clipboard.writeText(

`Original Price : ₹${result.originalPrice}

Discount : ${result.discount}%

Discount Amount : ₹${result.discountAmount}

Final Price : ₹${result.finalPrice}`

        );

toast.success(
    "Result copied successfully!"
);

    }

    return (

        <ConverterLayout
            title="Discount Calculator"
        >

            <div className="input-group">

                <label>

                    Original Price

                </label>

                <input
                    type="number"
                    placeholder="Enter price"
                    value={price}
                    onChange={(e)=>
                        setPrice(
                            e.target.value
                        )
                    }
                />

            </div>

            <div className="input-group">

                <label>

                    Discount %

                </label>

                <input
                    type="number"
                    placeholder="Enter discount"
                    value={discount}
                    onChange={(e)=>
                        setDiscount(
                            e.target.value
                        )
                    }
                />

            </div>

            {

                result && (

                    <div className="discount-card">

                        <h2>

                            Discount Summary

                        </h2>

                        <div>

                            <span>

                                Original Price

                            </span>

                            <strong>

                                ₹{result.originalPrice}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Discount

                            </span>

                            <strong>

                                {result.discount}%

                            </strong>

                        </div>

                        <div>

                            <span>

                                Discount Amount

                            </span>

                            <strong>

                                ₹{result.discountAmount}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Final Price

                            </span>

                            <strong>

                                ₹{result.finalPrice}

                            </strong>

                        </div>

                        <div className="saved">

                            🎉 You Save ₹{result.savings}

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

export default DiscountCalculator;