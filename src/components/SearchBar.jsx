function SearchBar(props) {
    const handleChange = (event) => {
        props.setSearchValue(event.target.value);
    };

    return (
        <div className="bg-gray-100 rounded-3xl p-4 m-3 flex items-center gap-3">
            <label htmlFor="name-input" className="font-extrabold text-2xl">
                Search:
            </label>
            <input
                className={`
					flex-1
					p-5
					rounded-3xl
					bg-white
					transition-colors
					duration-150
					border-2
					focus:outline-none
					focus:border-blue-600
					focus:ring-0
					text-2xl
				`}
                id="name-input"
                type="text"
                value={props.searchValue}
                onChange={handleChange}
                placeholder="Pokemon Name"
            />
        </div>
    );
}
export default SearchBar;
