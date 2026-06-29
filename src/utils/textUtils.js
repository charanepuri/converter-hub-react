export function getTextStats(text) {

    const characters = text.length;

    const words =
        text.trim() === ""
            ? 0
            : text
                  .trim()
                  .split(/\s+/).length;

    const lines =
        text === ""
            ? 0
            : text.split("\n").length;

    return {

        characters,

        words,

        lines,

    };

}