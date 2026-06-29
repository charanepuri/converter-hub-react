import {
    FaRulerCombined,
    FaHeartbeat,
    FaCalculator,
    FaMoneyBillWave,
    FaLaptopCode,
    FaCalendarAlt,
    FaPalette,
    FaKeyboard,
} from "react-icons/fa";

const categories = [
    {
        id: 1,
        title: "Unit Converter",
        description: "7 Conversion Tools",
        icon: FaRulerCombined,
        color: "#2563EB",
        path: "/unit-converter",
    },
    {
        id: 2,
        title: "Color",
        description: "4 Color Tools",
        icon: FaPalette,
        color: "#EC4899",
        path: "/color",
    },
    {
        id: 3,
        title: "Calculator",
        description: "Percentage & More",
        icon: FaCalculator,
        color: "#10B981",
        path: "/calculator",
    },
    {
        id: 4,
        title: "Finance",
        description: "7 Finance Tools",
        icon: FaMoneyBillWave,
        color: "#F59E0B",
        path: "/finance",
    },
    {
        id: 5,
        title: "Digital",
        description: "Coming Soon",
        icon: FaLaptopCode,
        color: "#8B5CF6",
        path: "/digital",
    },
    {
        id: 6,
        title: "Text",
        description: "5 Text Tools",
        icon: FaKeyboard,
        color: "#0EA5E9",
        path: "/text",
    },
    ];

export default categories;