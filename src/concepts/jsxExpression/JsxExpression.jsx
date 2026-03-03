const JsxExpression=()=>{
    // jsx experession is used to access the js variables or functions inside the jsx|html
    //syntax-->{}
    //NOTE:inside the jsx expression is not possible to declare a variable
    //but initialization is possible
    //how to use js function || how to call js function
    // if a function is returning a jsx element(like a div )then we call it as a components
    // if its not returning any jsx elements then it is a js function 
    // in sysnthetic event no need to call variable/function explicitly i.e no need to use demo() react will automatically do that unlike html
    // also in synthetic events no need to use camelcase
    // inside a jsx expression if i want to iterate any array we will use arr.map and in order to do control statement we need to use ternary operator
    // we use map instead of foreach beacuse only map returns something its not possible to write directly on ui of browser
    // map method(child element) here will take one val from array put it inside h1 tag return to the parent element
     let username="sundari"
     let arr=["sundari","sheela","mala"]
     let demo=()=>{
        console.log("demo function")
     }
    let is_active=true
    if(is_active==true){
       console.log("true block")
    }else{
        console.log("false block")
    }
         
    return(
       
        // <div>
        //     <h1>{username}</h1>
        //     {username="leela"}
        //     <br/>
        //     {username}
        //     {
                
        //     }
        // </div> //component

       // {username} function
       <div>
       <button onClick={demo}>Click</button>
       {
        is_active?<h1>i am safe</h1>:<h1>i am dead</h1>
       }
       {
        arr.map((user)=>{
            return(
                <h1>{user}</h1>
            )
        })
       }
       <hr />
       {
        arr.map((ele)=>{
            return <h1>{ele}</h1>
        })
         }  
       </div>
    )
}
export default JsxExpression