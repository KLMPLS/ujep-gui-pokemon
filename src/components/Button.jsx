function Button(props) {
    return (
        <button
            onClick={() => {
                props.setScreen(props.value);
            }}
            className={`
                    rounded-3xl cursor-pointer truncate active:bg-blue-500 p-2
                    ${!props.isSelected ? "bg-blue-600" : "bg-amber-400"}
                    ${!props.isSelected ? "hover:bg-blue-700" : "hover:bg-amber-500"}
                `}
        >
            <p className="text-3xl font-bold">{props.text}</p>
        </button>
    );
}

export default Button;
