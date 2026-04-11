import { useState } from "react"

export default function Boller(){
    const [ball, setBall]= useState(0)
    const handelRight =()=>{
        const right = ball +1;
        setBall(right)
    }
    const handelNo =()=>{
        const no = ball -1;
        setBall(no)

    }
    const handelwaight =()=>{
        const waight = ball =1;
        setBall(waight)
    }

    const StyleCSS ={
        border: "3px solid green",
        background: 'orange'
    }
    return(
        <div style={StyleCSS}>
            <h2>BollerCount</h2>
            <h3>Ball: {ball} </h3>
            <button onClick={handelRight}>Right ball:{ball} </button>
            <br />
            <button onClick={handelNo}>No ball</button>
            <br />
            <button onClick={handelwaight}>Waight ball:{handelwaight}</button>

        </div>
        

    )
}