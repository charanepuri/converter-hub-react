export function getWordStatistics(text) {

    const trimmed = text.trim();

    const words = trimmed
        ? trimmed.split(/\s+/).length
        : 0;

    const characters = text.length;

    const charactersWithoutSpaces =
        text.replace(/\s/g, "").length;

    const sentences = trimmed
        ? trimmed
              .split(/[.!?]+/)
              .filter(sentence => sentence.trim() !== "")
              .length
        : 0;

    const paragraphs = trimmed
        ? trimmed
              .split(/\n\s*\n/)
              .filter(paragraph => paragraph.trim() !== "")
              .length
        : 0;

    const lines = text
        ? text.split("\n").length
        : 0;

    const readingTime = Math.ceil(words / 200);

    const speakingTime = Math.ceil(words / 130);

    return {

        words,

        characters,

        charactersWithoutSpaces,

        sentences,

        paragraphs,

        lines,

        readingTime,

        speakingTime,

    };

}