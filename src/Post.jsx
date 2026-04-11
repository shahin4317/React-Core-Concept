export default function Post({post}) {
    return(
        <div className="card1">
            <h1>{post.id}</h1>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <p>{post.title}</p>
            
        </div>
    )
}