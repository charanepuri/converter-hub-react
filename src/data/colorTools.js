import {
    FaPalette,
    FaTint,
    FaFillDrip,
    FaEyeDropper,
} from "react-icons/fa";

const colorTools = [
    {
        id: 1,
        title: "HEX ↔ RGB",
        icon: FaPalette,
        color: "#2563EB",
        path: "/hex-rgb",
    },
    {
        id: 2,
        title: "RGB ↔ HSL",
        icon: FaTint,
        color: "#10B981",
        path: "/rgb-hsl",
    },
    {
        id: 3,
        title: "RGB ↔ CMYK",
        icon: FaFillDrip,
        color: "#F59E0B",
        path: "/rgb-cmyk",
    },
    {
        id: 4,
        title: "Color Picker",
        icon: FaEyeDropper,
        color: "#EC4899",
        path: "/color-picker",
    },
];

export default colorTools;