import React from 'react'
import {useDispatch}  from 'react-redux'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'

function LogoutBtn() {

     const dispatch = useDispatch();
     const logoutHandler = () => {
        authService.logout().then(()=>{
            dispatch(logout());
        })
     }
  return (
    <div>
      <button className='inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:bg-[color:var(--accent-soft)]'
      onClick={logoutHandler}>Logout</button>
    </div>
  )
}

export default LogoutBtn
