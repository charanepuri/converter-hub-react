import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import { getTextStats } from "../../utils/textUtils";

import toast from "react-hot-toast";

import "./UpperLower.css";

function UpperLower() {

    const [text, setText] = useState("");

    const stats = getTextStats(text);

    function convertUpper() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(text.toUpperCase());

        toast.success("Converted to UPPERCASE");

    }

    function convertLower() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(text.toLowerCase());

        toast.success("Converted to lowercase");

    }

    async function copyText() {

        if (!text.trim()) {

            toast.error("Nothing to copy");

            return;

        }

        await navigator.clipboard.writeText(text);

        toast.success("Copied Successfully");

    }

    function clearText() {

        setText("");

        toast.success("Text Cleared");

    }

    function downloadText() {

        if (!text.trim()) {

            toast.error("Nothing to download");

            return;

        }

        const blob = new Blob(
            [text],
            {
                type: "text/plain",
            }
        );

        const url =
            URL.createObjectURL(blob);

        const link =
            document.createElement("a");

        link.href = url;

        link.download = "text.txt";

        link.click();

        URL.revokeObjectURL(url);

        toast.success("Download Started");

    }

    return (

        <ConverterLayout
            title="Uppercase / Lowercase"
        >

            <textarea

                className="text-area"

                placeholder="Type or paste your text here..."

                value={text}

                onChange={(e)=>

                    setText(

                        e.target.value

                    )

                }

            />

            <div className="button-group">

                <button
                    onClick={convertUpper}
                >
                    UPPERCASE
                </button>

                <button
                    onClick={convertLower}
                >
                    lowercase
                </button>

            </div>

            <div className="stats">

                <div>

                    <h3>

                        {stats.characters}

                    </h3>

                    <p>

                        Characters

                    </p>

                </div>

                <div>

                    <h3>

                        {stats.words}

                    </h3>

                    <p>

                        Words

                    </p>

                </div>

                <div>

                    <h3>

                        {stats.lines}

                    </h3>

                    <p>

                        Lines

                    </p>

                </div>

            </div>

            <ActionButtons

                onCopy={copyText}

                onClear={clearText}

            />

            <button

                className="download-btn"

                onClick={downloadText}

            >

                Download TXT

            </button>

        </ConverterLayout>

    );

}

export default UpperLower;