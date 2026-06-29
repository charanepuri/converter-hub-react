import { useState } from "react";

import toast from "react-hot-toast";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import { getTextStats } from "../../utils/textUtils";

import {

    reverseText,

    reverseWords,

    reverseCharactersInWords,

} from "../../utils/reverseTextUtils";

import "./ReverseText.css";

function ReverseText() {

    const [text, setText] = useState("");

    const stats = getTextStats(text);

    function handleReverseText() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(reverseText(text));

        toast.success("Text Reversed");

    }

    function handleReverseWords() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(reverseWords(text));

        toast.success("Word Order Reversed");

    }

    function handleReverseCharacters() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(
            reverseCharactersInWords(text)
        );

        toast.success("Characters Reversed");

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

        link.download =
            "reversed-text.txt";

        link.click();

        URL.revokeObjectURL(url);

        toast.success("Download Started");

    }

    return (

        <ConverterLayout
            title="Reverse Text"
        >

            <textarea

                className="text-area"

                placeholder="Type or paste your text..."

                value={text}

                onChange={(e)=>

                    setText(e.target.value)

                }

            />

            <div className="button-group">

                <button
                    onClick={handleReverseText}
                >

                    Reverse Text

                </button>

                <button
                    onClick={handleReverseWords}
                >

                    Reverse Words

                </button>

                <button
                    onClick={handleReverseCharacters}
                >

                    Reverse Characters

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

export default ReverseText;