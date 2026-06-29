import "./InputField.css";

function InputField({
    value,
    onChange
}) {
    return (
        <input
            type="number"
            className="input-field"
            value={value}
            onChange={onChange}
            placeholder="Enter value"
        />
    );
}

export default InputField;