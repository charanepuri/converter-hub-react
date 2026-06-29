import { useState } from "react";

import toast from "react-hot-toast";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";

import ActionButtons from "../../components/ActionButtons/ActionButtons";

import { calculateGPA } from "../../utils/gpaCalculator";

import "./GPACalculator.css";

function GPACalculator() {

    const [subjects, setSubjects] =

        useState([

            {

                credits: "",

                grade: "",

            },

        ]);

    const result =

        calculateGPA(subjects);

    function handleChange(

        index,

        field,

        value

    ) {

        const updated = [...subjects];

        updated[index][field] = value;

        setSubjects(updated);

    }

    function addSubject() {

        setSubjects([

            ...subjects,

            {

                credits: "",

                grade: "",

            },

        ]);

    }

    function removeSubject(index) {

        if (

            subjects.length === 1

        ) {

            toast.error(

                "At least one subject is required."

            );

            return;

        }

        const updated =

            subjects.filter(

                (_, i) =>

                    i !== index

            );

        setSubjects(updated);

    }

    async function copyResult() {

        await navigator.clipboard.writeText(

`Total Credits : ${result.totalCredits}

Total Grade Points : ${result.totalPoints}

GPA : ${result.gpa.toFixed(2)}`

        );

        toast.success(

            "Copied Successfully"

        );

    }

    function clearAll() {

        setSubjects([

            {

                credits: "",

                grade: "",

            },

        ]);

        toast.success(

            "Cleared Successfully"

        );

    }

    return (

        <ConverterLayout

            title="GPA Calculator"

        >

            {

                subjects.map(

                    (

                        subject,

                        index

                    ) => (

                        <div

                            className="subject-row"

                            key={index}

                        >

                            <input

                                type="number"

                                placeholder="Credits"

                                value={subject.credits}

                                onChange={(e)=>

                                    handleChange(

                                        index,

                                        "credits",

                                        e.target.value

                                    )

                                }

                            />

                            <input

                                type="number"

                                placeholder="Grade"

                                value={subject.grade}

                                onChange={(e)=>

                                    handleChange(

                                        index,

                                        "grade",

                                        e.target.value

                                    )

                                }

                            />

                            <button

                                className="remove-btn"

                                onClick={()=>

                                    removeSubject(

                                        index

                                    )

                                }

                            >

                                Remove

                            </button>

                        </div>

                    )

                )

            }

            <button

                className="add-btn"

                onClick={addSubject}

            >

                + Add Subject

            </button>

            <div className="result-card">

                <div>

                    <span>

                        Total Credits

                    </span>

                    <strong>

                        {result.totalCredits}

                    </strong>

                </div>

                <div>

                    <span>

                        Total Grade Points

                    </span>

                    <strong>

                        {result.totalPoints}

                    </strong>

                </div>

                <div>

                    <span>

                        GPA

                    </span>

                    <strong>

                        {result.gpa.toFixed(2)}

                    </strong>

                </div>

            </div>

            <ActionButtons

                onCopy={copyResult}

                onClear={clearAll}

            />

        </ConverterLayout>

    );

}

export default GPACalculator;