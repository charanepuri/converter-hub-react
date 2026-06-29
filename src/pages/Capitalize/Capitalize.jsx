import { useState } from "react";

import toast from "react-hot-toast";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import { getTextStats } from "../../utils/textUtils";

import {

    sentenceCase,

    titleCase,

    capitalizeWords,

} from "../../utils/capitalizeUtils";

import "./Capitalize.css";

function Capitalize() {

    const [text, setText] = useState("");

    const stats = getTextStats(text);

    function handleSentenceCase() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(sentenceCase(text));

        toast.success("Converted to Sentence Case");

    }

    function handleTitleCase() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(titleCase(text));

        toast.success("Converted to Title Case");

    }

    function handleCapitalizeWords() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(capitalizeWords(text));

        toast.success("Each Word Capitalized");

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

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "capitalized-text.txt";

        link.click();

        URL.revokeObjectURL(url);

        toast.success("Download Started");

    }

    return (

        <ConverterLayout
            title="Capitalize Text"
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
                    onClick={handleSentenceCase}
                >

                    Sentence Case

                </button>

                <button
                    onClick={handleTitleCase}
                >

                    Title Case

                </button>

                <button
                    onClick={handleCapitalizeWords}
                >

                    Capitalize Words

                </button>

            </div>

            <div className="stats">

                <div>

                    <h3>{stats.characters}</h3>

                    <p>Characters</p>

                </div>

                <div>

                    <h3>{stats.words}</h3>

                    <p>Words</p>

                </div>

                <div>

                    <h3>{stats.lines}</h3>

                    <p>Lines</p>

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

export default Capitalize;