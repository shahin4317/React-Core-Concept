import { use } from "react"
export default function Friends({fetchFriend}){
    const datas = use(fetchFriend)

    

    const Styles={
        border: "3px solid white",
        padding: "25px",
      
    }
  
    return(
        <div className="card1">
            <h3>Friends React Work.{datas.length}</h3>
        </div>
    )
}