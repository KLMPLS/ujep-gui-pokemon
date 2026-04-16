function Button(props){
    const isSelected = props.screenValue === props.value
    return <>
        <button className={`
        ${isSelected?
            "bg-green-300":
            "bg-blue-200"
        }
        p-3 
        rounded-3xl
        border-2
        hover:bg-blue-300
        active:bg-amber-700`}
        onClick={()=>{props.setScreen(props.value)}}>{props.text}</button>
    </>
}
export default Button