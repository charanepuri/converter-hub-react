import {
    FaFont,
    FaTextHeight,
    FaExchangeAlt,
    FaEraser,
    FaCalculator,
} from "react-icons/fa";

const textTools = [

    {
        id: 1,
        title: "Uppercase / Lowercase",
        icon: FaFont,
        color: "#2563EB",
        path: "/upper-lower",
    },

    {
        id: 2,
        title: "Capitalize Text",
        icon: FaTextHeight,
        color: "#10B981",
        path: "/capitalize",
    },

    {
        id: 3,
        title: "Reverse Text",
        icon: FaExchangeAlt,
        color: "#F59E0B",
        path: "/reverse-text",
    },

    {
        id: 4,
        title: "Remove Spaces",
        icon: FaEraser,
        color: "#EF4444",
        path: "/remove-spaces",
    },

    {
        id: 5,
        title: "Word Counter",
        icon: FaCalculator,
        color: "#8B5CF6",
        path: "/word-counter",
    },

];

export default textTools;