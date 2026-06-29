import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {
    calculateBMI,
    getBMICategory,
} from "../../utils/bmiCalculator";

import "./BMI.css";

function BMI() {

    const [weight, setWeight] = useState("");

    const [height, setHeight] = useState("");

    const bmi = calculateBMI(
        weight,
        height
    );

    const category =
        getBMICategory(bmi);

    function clearAll() {
        setWeight("");
        setHeight("");
    }

    async function copyResult() {

        try {

            await navigator.clipboard.writeText(
                `BMI : ${bmi} (${category})`
            );

            alert("Copied!");

        } catch {

            alert("Unable to copy");

        }

    }

    return (

        <ConverterLayout
            title="BMI Calculator"
        >

            <div className="input-group">

                <label>

                    Weight (kg)

                </label>

                <input
                    type="number"
                    value={weight}
                    onChange={(e)=>
                        setWeight(
                            e.target.value
                        )
                    }
                />

            </div>

            <div className="input-group">

                <label>

                    Height (cm)

                </label>

                <input
                    type="number"
                    value={height}
                    onChange={(e)=>
                        setHeight(
                            e.target.value
                        )
                    }
                />

            </div>

            <div className="bmi-card">

                <h2>

                    BMI

                </h2>

                <h1>

                    {bmi || "--"}

                </h1>

                <p>

                    {category}

                </p>

            </div>

            <ActionButtons
                onCopy={copyResult}
                onClear={clearAll}
            />

        </ConverterLayout>

    );

}

export default BMI;