import { useState } from "react";

import toast from "react-hot-toast";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import { getTextStats } from "../../utils/textUtils";

import {

    removeExtraSpaces,

    removeAllSpaces,

    removeEmptyLines,

    trimText,

} from "../../utils/removeSpacesUtils";

import "./RemoveSpaces.css";

function RemoveSpaces() {

    const [text, setText] = useState("");

    const stats = getTextStats(text);

    function handleExtraSpaces() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(removeExtraSpaces(text));

        toast.success("Extra spaces removed");

    }

    function handleAllSpaces() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(removeAllSpaces(text));

        toast.success("All spaces removed");

    }

    function handleEmptyLines() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(removeEmptyLines(text));

        toast.success("Empty lines removed");

    }

    function handleTrim() {

        if (!text.trim()) {

            toast.error("Enter some text");

            return;

        }

        setText(trimText(text));

        toast.success("Trim completed");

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
            "clean-text.txt";

        link.click();

        URL.revokeObjectURL(url);

        toast.success("Download Started");

    }

    return (

        <ConverterLayout
            title="Remove Spaces"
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
                    onClick={handleExtraSpaces}
                >
                    Extra Spaces
                </button>

                <button
                    onClick={handleAllSpaces}
                >
                    All Spaces
                </button>

            </div>

            <div className="button-group">

                <button
                    onClick={handleEmptyLines}
                >
                    Empty Lines
                </button>

                <button
                    onClick={handleTrim}
                >
                    Trim Text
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

export default RemoveSpaces;