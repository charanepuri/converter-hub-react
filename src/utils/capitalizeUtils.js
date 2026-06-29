export function sentenceCase(text) {

    if (!text.trim()) return "";

    return text
        .toLowerCase()
        .replace(
            /(^\w|[.!?]\s+\w)/g,
            letter => letter.toUpperCase()
        );

}

export function titleCase(text) {

    if (!text.trim()) return "";

    return text
        .toLowerCase()
        .split(" ")
        .map(word =>

            word.charAt(0).toUpperCase() +

            word.slice(1)

        )
        .join(" ");

}

export function capitalizeWords(text) {

    if (!text.trim()) return "";

    return text.replace(
        /\b\w/g,
        char => char.toUpperCase()
    );

}