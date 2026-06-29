import {
    FaDatabase,
    FaHdd,
    FaWifi,
    FaClock,
    FaDesktop,
} from "react-icons/fa";

const digitalTools = [
    {
        id: 1,
        title: "Bit ↔ Byte",
        icon: FaDatabase,
        color: "#2563EB",
        path: "/bit-byte",
    },
    {
        id: 2,
        title: "Data Storage",
        icon: FaHdd,
        color: "#10B981",
        path: "/data-storage",
    },
    {
        id: 3,
        title: "Internet Speed",
        icon: FaWifi,
        color: "#F59E0B",
        path: "/internet-speed",
    },
    {
        id: 4,
        title: "Data Transfer Time",
        icon: FaClock,
        color: "#EF4444",
        path: "/data-transfer-time",
    },
    {
        id: 5,
        title: "DPI ↔ PPI",
        icon: FaDesktop,
        color: "#8B5CF6",
        path: "/dpi-ppi",
    },
];

export default digitalTools;