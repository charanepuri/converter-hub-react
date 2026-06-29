export function reverseText(text) {

    return text
        .split("")
        .reverse()
        .join("");

}

export function reverseWords(text) {

    return text
        .trim()
        .split(/\s+/)
        .reverse()
        .join(" ");

}

export function reverseCharactersInWords(text) {

    return text
        .split(" ")
        .map(word =>

            word
                .split("")
                .reverse()
                .join("")

        )
        .join(" ");

}