import React, { useState } from 'react'

const Form = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    // validation checking
    let error = {};
    if (name.trim()) {
      error.name = "name is required";
    }
    if (email.trim()) {
      error.email = "email is required"
    }
    if (address.trim()) {
      error.address = "address is required";
    }

    if (password.trim()) {
      error.password = "password is required"
    }
    //adding the errors in error object
    setErrors(error);
    if (Object.keys(error).length === 0) {
      alert("validation passed");
    }

  }

  return (
    <div className='bg-blue-800 w-screen h-screen flex  items-center'>
      {/* white div of form */}
      <form onSubmit={handleSubmit} className='bg-white lg:w-[40%] sm:w-[80%] w-full rounded-md h-[80%] mx-auto '>
        <h1 className='py-3 text-center text-xl font-bold '>Registration</h1>

        <div className='w-full px-4 flex flex-col gap-y-4'>
          <span>name</span><input value={name} onChange={(e) => setName(e.target.value)} type='text' placeholder='enter the name'
            className='border-black border-1 shadow shadow-black rounded-md px-2 py-1' />
          <span>email</span><input value={email} onChange={(e) => setEmail(e.target.value)} type='email'
            placeholder='enter the email' className='border-black border-1 shadow shadow-black rounded-md px-2 py-1' />
          <span>address</span><input value={address} onChange={(e) => setAddress(e.target.value)} type='text' placeholder='enter the address'
            className='border-black border-1 shadow shadow-black rounded-md px-2 py-1' />
          <span>password</span><input value={password} onChange={(e) => setPassword(e.target.value)} type='password' placeholder='enter the password'
            className='border-black border-1 shadow shadow-black rounded-md px-2 py-1' />
        </div>
        <div className='w-full px-4  flex py-3'>
          <input type='submit' value="Submit" className='bg-blue-600 cursor-pointer py-2 mx-auto px-5 w-[70%] rounded-md text-white font-bold' />
        </div>

        <div className='w-full px-4  py-3'>
          <p className='text-center'>already have an account ?  <span className='text-blue-600 underline'>Login Now</span> </p>
        </div>

      </form>

    </div>
  )
}
export default Form
