function SearchBar(props){

  	const handleChange = (event) => {
    	props.setSearchValue(event.target.value)
 	};

	return (
		<div className="bg-gray-50 rounded-3xl p-4 m-3">
		<label htmlFor="name-input">Search: </label>
		<input
			className="stroke-0 p-5
			w-max
			rounded-3xl	
			"
			id="name-input"
			type="text"
			value={props.searchValue}
			onChange={handleChange}
			placeholder="Pokemon Name"
		/>
		</div>
	);
}
export default SearchBar