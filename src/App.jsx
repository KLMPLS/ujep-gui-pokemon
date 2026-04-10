import { useState } from "react";
import "./App.css";
import Button from "./components/Button"
import PokemonDisplay from "./components/PokemonDisplay";
function App() {
    const [currentScreen, setScreen] = useState(1);
    const buttonsDescription =[{
        value:1,
        text:"Generation I"
    },
    {
        value:2,
        text:"Generation II"
    },
    {
        value:3,
        text:"Generation III"
    },
    {
        value:4,
        text:"Generation IV"
    },
    {
        value:5,
        text:"Generation V"
    },
    {
        value:6,
        text:"Generation VI"
    },
    {
        value:7,
        text:"Generation VII"
    },
    {
        value:8,
        text:"Generation VIII"
    },
    {
        value:9,
        text:"Generation IX"
    },
    {
        value:10,
        text:"Favorite"
    }
    ]
    
    return (
        <div className="bg-blue-300 w-screen h-screen">
            <div className="grid grid-cols-5 gap-4 p-4">
                {buttonsDescription.map((buttonDesc)=>{
                    const isSelected = buttonDesc.value === currentScreen;
                    return <Button text={buttonDesc.text} setScreen={setScreen} value={buttonDesc.value} isSelected={isSelected}></Button>
                })}
            </div>
            <PokemonDisplay></PokemonDisplay>
        </div>
    );
}

export default App;
