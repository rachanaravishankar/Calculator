import React from 'react'
import {useState} from 'react'

const Calculator = () => {
    const[num,setValue]=useState("")

    function calculate(e)
    {
        const temp = e.target.innerText;
        if(temp == "AC")
        {
            setValue("")
        }
        else if(temp == "DELETE")
        {
            setValue(num.slice(0,num.length-1))
        }
        else if(temp == "=")
        {
            setValue(eval(num))
        }
        else
        {
            setValue(num+temp)
        }
    }
  return (
    <div>
        <div className='w-100 h-150 border-2 ml-110 mt-10'>
            <div className='w-100 h-150 grid grid-cols-4 grid-rows-6'>
                
                <div  className='bg-gray-300 col-span-4 border-2 text-center p-8'>{num}</div>
                <button onClick={calculate} className='bg-gray-300 col-span-2 border-2 text-center p-8'>AC</button>
                <button onClick={calculate} className='bg-gray-300 col-span-2 border-2 text-center p-8'>DELETE</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>1</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>2</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>3</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>+</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>4</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>5</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>6</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>-</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>7</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>8</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>9</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>*</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>0</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>.</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>=</button>
                <button onClick={calculate} className='bg-gray-300 col-span-1 border-2 text-center p-8'>/</button>
                </div> 
        </div> 
       
    </div> 
  )
}

export default Calculator
