function Button(props){
    return <button 
    onClick={()=>{
        props.setScreen(props.value)
        
    }}
    className={`
    ${!props.isSelected ? "bg-fuchsia-500":"bg-fuchsia-700"}
    rounded-3xl
    border
    border-black
    ${!props.isSelected ? "hover:bg-fuchsia-400":"hover:bg-fuchsia-600"}
    active:bg-fuchsia-600
    p-4
    `}
    
    >
        <p className="text-4xl font-bold">
           {props.text} 
        </p>
    </button>    
    
}

export default Button;