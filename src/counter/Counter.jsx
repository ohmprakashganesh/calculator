import { useState } from "react";


const Counter = () => {
 
     const[value,setValue]=useState(0);
    return (
        <div className=' w-screen h-screen text-3xl  bg-gray-500 '>
            <div className='w-[60%] h-[50%] mx-auto bg-gray-200'>
                <div className='w-full h-20  mx-auto bg-amber-200 flex justify-center items-center'>
                    <h1>Counter App</h1>
                </div>
                <div className='w-full h-40 bg-amber-200 flex justify-center items-center'>
                    <h1>{value} </h1>
                </div>
                <div className='w-full h-65 bg-amber-200 flex justify-center gap-x-10'>
                    <button onClick={()=>setValue(value+1)} className='h-16 px-2 w-50 bg-green-500'>increment</button>
                    <button className='h-16 px-2 w-50 bg-red-500'>decrement</button>
                    <button className='h-16 px-2 w-50 bg-gray-500'> clear</button>
                </div>

            </div>

        </div>
    )
}

export default Counter
