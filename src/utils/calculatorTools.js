import {
    FaFileInvoiceDollar,
    FaUniversity,
    FaChartBar,
    FaGraduationCap,
    FaMoneyCheckAlt,
} from "react-icons/fa";

const calculatorTools = [

    {
        id: 1,
        title: "GST Calculator",
        icon: FaFileInvoiceDollar,
        color: "#F59E0B",
        path: "/gst-calculator",
    },

    {
        id: 2,
        title: "EMI Calculator",
        icon: FaUniversity,
        color: "#2563EB",
        path: "/emi-calculator",
    },

    {
        id: 3,
        title: "Average Calculator",
        icon: FaChartBar,
        color: "#10B981",
        path: "/average-calculator",
    },

    {
        id: 4,
        title: "GPA Calculator",
        icon: FaGraduationCap,
        color: "#8B5CF6",
        path: "/gpa-calculator",
    },

    {
        id: 5,
        title: "Loan Calculator",
        icon: FaMoneyCheckAlt,
        color: "#EC4899",
        path: "/loan-calculator",
    },

];

export default calculatorTools;