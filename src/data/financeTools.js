import {
    FaMoneyBillWave,
    FaTags,
    FaPercentage,
    FaChartLine,
    FaHandHoldingUsd,
    FaUniversity,
    FaCoins,
} from "react-icons/fa";

const financeTools = [
    {
        id: 1,
        title: "Currency Converter",
        icon: FaMoneyBillWave,
        color: "#2563EB",
        path: "/currency-converter",
    },
    {
        id: 2,
        title: "Discount Calculator",
        icon: FaTags,
        color: "#10B981",
        path: "/discount-calculator",
    },
    {
        id: 3,
        title: "Percentage Calculator",
        icon: FaPercentage,
        color: "#F59E0B",
        path: "/percentage",
    },
    {
        id: 4,
        title: "Profit / Loss",
        icon: FaChartLine,
        color: "#EF4444",
        path: "/profit-loss",
    },
    {
        id: 5,
        title: "Tip Calculator",
        icon: FaHandHoldingUsd,
        color: "#8B5CF6",
        path: "/tip-calculator",
    },
    {
        id: 6,
        title: "Compound Interest",
        icon: FaUniversity,
        color: "#06B6D4",
        path: "/compound-interest",
    },
    {
        id: 7,
        title: "Simple Interest",
        icon: FaCoins,
        color: "#F97316",
        path: "/simple-interest",
    },
];

export default financeTools;