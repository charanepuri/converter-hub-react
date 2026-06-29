import {
    FaRuler,
    FaWeight,
    FaTemperatureHigh,
    FaGlobe,
    FaCube,
    FaClock,
    FaTachometerAlt,
} from "react-icons/fa";

const unitConverters = [
    {
        id: 1,
        title: "Length",
        icon: FaRuler,
        path: "/length",
    },
    {
        id: 2,
        title: "Weight",
        icon: FaWeight,
        path: "/weight",
    },
    {
        id: 3,
        title: "Temperature",
        icon: FaTemperatureHigh,
        path: "/temperature",
    },
    {
        id: 4,
        title: "Area",
        icon: FaGlobe,
        path: "/area",
    },
    {
        id: 5,
        title: "Volume",
        icon: FaCube,
        path: "/volume",
    },
    {
        id: 6,
        title: "Time",
        icon: FaClock,
        path: "/time",
    },
    {
        id: 7,
        title: "Speed",
        icon: FaTachometerAlt,
        path: "/speed",
    },
];

export default unitConverters;