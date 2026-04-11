
import './App.css'
import Counter from './counter'
import BatsMan from './BatsMan'
import Boller from './Boller'
import Users from './Users'
import { Suspense } from 'react'
import Friends from './Friends'
import Posts from './Posts'


// async await
const fetchPosts = async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return res.json();
  

}

const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())

const fetchFriend = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())



function App() {
  // posts promise
const postsPromise = fetchPosts();




  function handelClick(){
    alert("I am clicked")
  }
  const handelClick3 = () =>{
    alert("ha re hoyse ")
  }

  const handelAdd5 = (num) => {
    const newNum = num + 50 ;
    alert(newNum)
  }

  return (
    <>

    <h3>React + Vite</h3>
    <br />

    <Suspense fallback={<h3>PoST ARE COMMINg... </h3>}>
      <Posts postsPromise={postsPromise}></Posts>
    </Suspense>


    <br />


    <Suspense fallback={<h3>Loding Friend .....</h3>}>
      <Friends fetchFriend ={fetchFriend}></Friends>
    </Suspense>
    <br />



    <Suspense fallback={<h3>loding.....</h3>}>
      <Users fetchUsers ={fetchUsers}></Users>
    </Suspense>
    
    <Counter></Counter>
    <br />
    <BatsMan></BatsMan>
    <br />
    <Boller></Boller>


    <button onClick={handelClick}>Click Me</button>
    <button onClick={handelClick3}>Click Me 3</button>
    <button onClick={() => handelAdd5(10)}>Click Me 4</button>

    </>
  )
}

export default App
