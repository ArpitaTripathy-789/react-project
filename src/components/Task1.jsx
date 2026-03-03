const Task1=()=>{
    let users=[
        {
            username:"sunadri",
            gender:"female",
            img_url:"https://i.pinimg.com/736x/10/bb/8b/10bb8bde0b2325897f6fd2792b3f5932.jpg"
        },
        {
            username:"tinku",
            gender:"male",
             img_url:"https://i.pinimg.com/736x/0e/cb/98/0ecb98f8f8636be2e9530f4aca450e66.jpg"
        },
        {
            username:"mala",
            gender:"female",
             img_url:"https://i.pinimg.com/736x/07/3a/6e/073a6eea373e248e28fdd0372ff388a9.jpg"
        }
    ]
    return(
        <div>
            {
           users.map((u)=>{
            return <div className="card">
              <div className="img">
            <img src={u.img_url} alt={u.username} />
    
     </div>
                <div className="text">
                    <h2>{u.username}</h2>
                    <p>{u.gender}</p>
                </div>
            </div>
           })
           }
        </div>

    )
}
export default Task1