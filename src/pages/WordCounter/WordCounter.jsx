import { useState } from "react";

import toast from "react-hot-toast";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import { getWordStatistics } from "../../utils/wordCounterUtils";

import "./WordCounter.css";



function WordCounter() {

    const [text, setText] = useState("");

    const stats = getWordStatistics(text);

    async function copyStats() {

        const report = `

Words : ${stats.words}

Characters : ${stats.characters}

Characters (No Spaces) : ${stats.charactersWithoutSpaces}

Sentences : ${stats.sentences}

Paragraphs : ${stats.paragraphs}

Lines : ${stats.lines}

Reading Time : ${stats.readingTime} min

Speaking Time : ${stats.speakingTime} min

`;

        await navigator.clipboard.writeText(report);

        toast.success("Statistics Copied");

    }

    function clearText() {

        setText("");

        toast.success("Text Cleared");

    }

    function downloadReport() {

        const report = `

Word Counter Report

-----------------------

Words : ${stats.words}

Characters : ${stats.characters}

Characters (No Spaces) : ${stats.charactersWithoutSpaces}

Sentences : ${stats.sentences}

Paragraphs : ${stats.paragraphs}

Lines : ${stats.lines}

Reading Time : ${stats.readingTime} min

Speaking Time : ${stats.speakingTime} min

`;

        const blob = new Blob(

            [report],

            {

                type: "text/plain",

            }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "word-counter-report.txt";

        link.click();

        URL.revokeObjectURL(url);

        toast.success("Report Downloaded");

    }

    return (

        <ConverterLayout
            title="Word Counter"
        >

            <textarea

                className="text-area"

                placeholder="Type or paste your text..."

                value={text}

                onChange={(e)=>
                    setText(e.target.value)
                }

            />

            <div className="stats-grid">

                <div>

                    <h3>{stats.words}</h3>

                    <p>Words</p>

                </div>

                <div>

                    <h3>{stats.characters}</h3>

                    <p>Characters</p>

                </div>

                <div>

                    <h3>{stats.charactersWithoutSpaces}</h3>

                    <p>No Spaces</p>

                </div>

                <div>

                    <h3>{stats.sentences}</h3>

                    <p>Sentences</p>

                </div>

                <div>

                    <h3>{stats.paragraphs}</h3>

                    <p>Paragraphs</p>

                </div>

                <div>

                    <h3>{stats.lines}</h3>

                    <p>Lines</p>

                </div>

                <div>

                    <h3>{stats.readingTime}</h3>

                    <p>Reading (min)</p>

                </div>

                <div>

                    <h3>{stats.speakingTime}</h3>

                    <p>Speaking (min)</p>

                </div>

            </div>

            <ActionButtons

                onCopy={copyStats}

                onClear={clearText}

            />

            <button

                className="download-btn"

                onClick={downloadReport}

            >

                Download Report

            </button>

        </ConverterLayout>

    );

}

export default WordCounter;