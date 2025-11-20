import React from 'react'
import { Link } from "react-router-dom"
import Login from './login.jsx'
import { useForm } from 'react-hook-form'

function Signup() {
  const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm()
  
    const onSubmit = (data) => console.log('signup',data)

  return (
    <>
      <div className=' min-h-screen flex items-center justify-center bg-transparent'>
        <div id="my_modal_3" className="relative border-[2xl] shadow-md p-5 rounded-md w-[500px]">
  <div className="">
    <form onSubmit={handleSubmit(onSubmit)} method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <Link to="/" className="absolute right-2 top-2 btn btn-sm btn-ghost">✕</Link>
    </form>
    <h3 className="font-bold text-lg">Signup</h3>
    {/* Name */}
    <div className='mt-4 space-y-2'>
        <span>Name</span>
        <br />
        <input 
        type='text' 
        placeholder='Enter your fullname' 
        className='w-80 px-3 py-1 border rounded-md outline-none'
        
        >
        </input>
        
    </div>
    {/* Email */}
    <div className='mt-4 space-y-2'>
        <span>Email</span>
        <br />
        <input 
        type='email' 
        placeholder='Enter your Email' 
        className='w-80 px-3 py-1 border rounded-md outline-none'
        {...register("email", { required: true })}
        >
        </input>
        <br />
        {errors.email && <span>This field is required</span>}
    </div>
    {/* Password */}
    <div className='mt-4 space-y-2'>
        <span>Password</span>
        <br />
        <input 
        type='password' 
        placeholder='Password' 
        className='w-80 px-3 py-1 border rounded-md outline-none'
        {...register("password", { required: true })}
        >
        </input>
        <br />
        {errors.password && <span>This field is required</span>}
    </div>
    {/* Button */}
    <div className='flex justify-around mt-4'>
        <button type="submit" className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200"
        >
            Signup
        </button>
        <p className='text-xl'>Have Account! <Link to="/"
        className='underline text-blue-500 hover:text-blue-600 cursor-pointer'
        onClick={() => document.getElementById("my_modal_3")?.showModal()
        }
        >Login</Link>
        <Login/>
        </p>
    </div>
  </div>
</div>
      </div>
    </>
  )
}

export default Signup
