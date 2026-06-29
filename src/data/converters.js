import {
    FaRuler,
    FaWeight,
    FaTemperatureHigh,
    FaGlobe,
    FaCube,
    FaClock,
    FaTachometerAlt,
    FaHeartbeat,
    FaPercentage,
} from "react-icons/fa";

const converters = [
    {
        id: 1,
        title: "Length",
        icon: FaRuler,
        color: "#3B82F6",
        path: "/length",
    },
    {
        id: 2,
        title: "Weight",
        icon: FaWeight,
        color: "#10B981",
        path: "/weight",
    },
    {
        id: 3,
        title: "Temperature",
        icon: FaTemperatureHigh,
        color: "#F97316",
        path: "/temperature",
    },
    {
        id: 4,
        title: "Area",
        icon: FaGlobe,
        color: "#8B5CF6",
        path: "/area",
    },
    {
        id: 5,
        title: "Volume",
        icon: FaCube,
        color: "#06B6D4",
        path: "/volume",
    },
    {
        id: 6,
        title: "Time",
        icon: FaClock,
        color: "#F43F5E",
        path: "/time",
    },
    {
        id: 7,
        title: "Speed",
        icon: FaTachometerAlt,
        color: "#FACC15",
        path: "/speed",
    },
    {
        id: 8,
        title: "BMI",
        icon: FaHeartbeat,
        color: "#EF4444",
        path: "/bmi",
    },
    {
        id: 9,
        title: "Percentage",
        icon: FaPercentage,
        color: "#14B8A6",
        path: "/percentage",
    },
];

export default converters;