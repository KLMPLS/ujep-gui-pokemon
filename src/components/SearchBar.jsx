function SearchBar(props){
    return <div className="bg-gray-100  rounded-full justify-center items-center flex m-3 p-3         transition-transform duration-100 ease-out
        hover:rotate-20">
        <h1 className="
        mx-3
        font-bold
        text-2xl

        ">
            Search: 
        </h1>
        <input
        className="
        border-2
        rounded-4xl
        p-4
        flex-1
        focus:outline-none
        focus:border-red-500
        transition-transform duration-5000
        hover:translate-x-1000
        bg-blue-50
        "
        placeholder="Pokemon Name"
        value={props.value}
        onChange={()=>{props.setSearch(event.target.value)}}
        />

    </div>
}
export default SearchBar;