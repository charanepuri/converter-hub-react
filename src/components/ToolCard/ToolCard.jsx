import { useNavigate } from "react-router-dom";

import "./ToolCard.css";

function ToolCard({ tool }) {

    const navigate = useNavigate();

    const Icon = tool.icon;

    return (

        <div
            className="tool-card"
            onClick={() => navigate(tool.path)}
        >

            <Icon size={35} />

            <h3>

                {tool.title}

            </h3>

        </div>

    );

}

export default ToolCard;