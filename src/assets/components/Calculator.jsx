import React, { useState } from 'react'
import './Cal.css'

const Calculator = () => {
    const[input,setInput]=useState('');
    const[result,setResult]=useState(0);
    const handler=(e)=>{
        setInput(e.target.value);
    }

  return (
    <div className='container'>
        <div className='content'>
            <input type='text' value={input} onChange={handler}/>
        </div>
     <button onClick={()=>setResult(eval(input))}>Result</button>
     <h4>result is : {result}</h4>
     <div>
<button onClick={()=>setInput(input+'1')}>1</button>
<button onClick={()=>setInput(input+'2')}>2</button>
<button onClick={()=>setInput(input+'3')}>3</button>
<button onClick={()=>setInput(input+'4')}>4</button>
<button onClick={()=>setInput(input+'5')}>5</button><br/>
<button onClick={()=>setInput(input+'6')}>6</button>
<button onClick={()=>setInput(input+'7')}>7</button>
<button onClick={()=>setInput(input+'8')}>8</button>
<button onClick={()=>setInput(input+'9')}>9</button>
<button onClick={()=>setInput(input+'0')}>0</button><br/>
<button onClick={()=>setInput(input+'+')}>+</button>
<button onClick={()=>setInput(input+'-')}>-</button>
<button onClick={()=>setInput(input+'*')}>*</button>
<button onClick={()=>setInput(input+'/')}>/</button>
<button onClick={()=>setInput('')}>Clr</button><br/>
    </div>
    </div>


  );
};

export default Calculator;