import { useState } from "react"

export default function BatsMan(){

    const [run, setRuns] = useState(0);
    const handelsingle=()=>{
        const Single= run +1 ;
        setRuns (Single)
    }
    const handelFour =()=>{
        const four= run +4;
        setRuns (four)
    }
    const handelSix = ()=>{
        const six = run +6;
        setRuns(six)
    }
    const Style={
        border: '10px solid red'
    }
    return(
        <div style={Style}>
            <h3>BatsMan: Indian</h3>
            {
                
                run > 50 && <p>half encuri</p>
            }
            <h4>Score : {run}</h4>
            <button onClick={handelsingle}>Single</button>
            <button onClick={handelFour}>Four</button>
            <button onClick={handelSix}>Six</button>
        </div>
    )

}