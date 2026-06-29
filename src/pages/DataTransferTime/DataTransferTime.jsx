import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";

import fileSizeUnits from "../../data/fileSizeUnits";
import speedUnits from "../../data/speedUnits";

import {
    calculateTransferTime,
} from "../../utils/dataTransferCalculator";

import "./DataTransferTime.css";

function DataTransferTime() {

    const [fileSize, setFileSize] =
        useState("");

    const [fileUnit, setFileUnit] =
        useState("GB");

    const [speed, setSpeed] =
        useState("");

    const [speedUnit, setSpeedUnit] =
        useState("Mbps");

    const result =
        calculateTransferTime(
            fileSize,
            fileUnit,
            speed,
            speedUnit
        );

    return (

        <ConverterLayout
            title="Data Transfer Time"
        >

            <div className="group">

                <label>

                    File Size

                </label>

                <input
                    type="number"
                    value={fileSize}
                    onChange={(e)=>
                        setFileSize(
                            e.target.value
                        )
                    }
                />

                <select
                    value={fileUnit}
                    onChange={(e)=>
                        setFileUnit(
                            e.target.value
                        )
                    }
                >

                    {
                        fileSizeUnits.map(unit=>(

                            <option
                                key={unit.value}
                                value={unit.value}
                            >
                                {unit.label}
                            </option>

                        ))
                    }

                </select>

            </div>

            <div className="group">

                <label>

                    Internet Speed

                </label>

                <input
                    type="number"
                    value={speed}
                    onChange={(e)=>
                        setSpeed(
                            e.target.value
                        )
                    }
                />

                <select
                    value={speedUnit}
                    onChange={(e)=>
                        setSpeedUnit(
                            e.target.value
                        )
                    }
                >

                    {
                        speedUnits.map(unit=>(

                            <option
                                key={unit.value}
                                value={unit.value}
                            >
                                {unit.label}
                            </option>

                        ))
                    }

                </select>

            </div>

            {

                result && (

                    <div className="result-card">

                        <h2>

                            Estimated Time

                        </h2>

                        <h3>

                            {result.days} Days

                            {" "}

                            {result.hours} Hours

                            {" "}

                            {result.minutes} Minutes

                            {" "}

                            {result.seconds} Seconds

                        </h3>

                        <p>

                            Total Seconds :

                            {" "}

                            {result.totalSeconds}

                        </p>

                    </div>

                )

            }

        </ConverterLayout>

    );

}

export default DataTransferTime;