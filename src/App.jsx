import Watches from "./components/Watches";
import Mobiles from "./components/Mobiles";
import { useState } from "react";
function App()
{
  // let[student,setStudent]=useState("Sara Akka"); 
  // let[age,setAge]=useState("Jessica");
  // function Change()
  {
    // setStudent("is simply iconic");
    // setAge("19");
  }
  return(
    <>  
      {/* <h1>
        {student}
      </h1> */}
      <Watches/>
      <Mobiles/>
      {/* <h1>
        {age}
      </h1> */}
      
      {/* <button onClick={Change}>describe her</button> */}
    </>
  )
}

export default App;