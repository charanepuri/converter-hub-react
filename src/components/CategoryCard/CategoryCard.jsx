import { useNavigate } from "react-router-dom";
import "./CategoryCard.css";

function CategoryCard({ converter }) {
    const navigate = useNavigate();

    const Icon = converter.icon;

    return (
        <div
            className="card"
            onClick={() => navigate(converter.path)}
        >
            <Icon
                size={40}
                color={converter.color}
            />

            <h3>{converter.title}</h3>
        </div>
    );
}

export default CategoryCard;