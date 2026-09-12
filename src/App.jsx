import './App.css'
import Autocomplete from './component'

const data= ["Apple","Kiwi","Mango","Grapes"]
function App() {
   return (
    <>
     <h2>System Design LLD</h2> 
       <Autocomplete data={data} onSelect= {(value)=>{console.log("user Selected",value)}}/>
    </>
  )
}

export default App
