import "./UnitSelect.css";

function UnitSelect({
    value,
    onChange,
    options
}) {
    return (
        <select
            className="unit-select"
            value={value}
            onChange={onChange}
        >
            {options.map((unit) => (
                <option
                    key={unit.value}
                    value={unit.value}
                >
                    {unit.label}
                </option>
            ))}
        </select>
    );
}

export default UnitSelect;