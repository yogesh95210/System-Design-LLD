import { useState } from 'react';
import './Autocomplete.css';

function Autocomplete({data,onSelect}) {

    const [inputValue,setInputValue]= useState("")
    function Suggestions({data, onClick}){

        function handleClick(val){
            return ()=>{
              onClick(val)
            }
        }
      return <div>
        {data?.map(d=>{
            return <button onClick={handleClick(d)} key= {d}>{d}</button>
        })}
      </div>
    }

    function handleChange(e){
     const value= e?.target?.value
     setInputValue(value)
    }

    const suggestionData=  inputValue && data.filter(d=> d.toLowerCase().includes(inputValue.toLowerCase()))

    function handleClear(){
        setInputValue("")
    }

    function onOptionSelect(value){
    //console.log(value)
    onSelect(value)
    setInputValue(value)
    }
  return (
    <div>
        <input type='text' onChange={handleChange} value={inputValue}/>
       {inputValue &&  <button onClick={handleClear}>clear</button>}
       <Suggestions onClick={onOptionSelect} data= {suggestionData || []}/>
    </div>
  )
}

export default Autocomplete