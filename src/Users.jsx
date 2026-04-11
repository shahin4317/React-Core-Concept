import { use } from "react"
export default function Users({fetchUsers}){
    const users = use(fetchUsers);
    console.log(users);
    
    const StyleCSS ={
        border: "3px solid green",
        background: 'green'

    }
    return(
        <div style={StyleCSS}>
            <h3>Users: {users.length} </h3>
        </div>
    )
}



