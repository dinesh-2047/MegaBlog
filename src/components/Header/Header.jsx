import React from 'react'
import {Container, Logo, LogoutBtn } from '../index'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'


const Header = () => {
 
  const authStatus = useSelector((state)=> state.auth.status)

  const navigate = useNavigate()


  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
  },
  {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ]


  return (
    <div>
      <header className='glass-nav sticky top-0 z-40'>
          <Container>
            <nav className='flex items-center gap-4 py-3'>
              <div className='mr-2 flex items-center gap-3'>
                <Link to='/' className='flex items-center gap-3'>
                  <Logo width='70px'/>
                  <span className='hidden text-lg font-semibold tracking-tight text-[var(--text)] md:inline'>MegaBlog</span>
                </Link>
              </div>
      
        <ul className='flex flex-wrap items-center gap-2 ml-auto'>
            {navItems.map((item)=>
                  item.active ? (
                    <li key={item.name}>
                      <button
                        onClick={() => navigate(item.slug)}
                        className='inline-flex items-center rounded-full px-4 py-2 text-sm font-medium text-[var(--muted)] transition hover:bg-[color:var(--accent-soft)] hover:text-[var(--text)]'
                      >
                        {item.name}
                      </button>
                    </li>
                  ) : null
            )}


            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}


        </ul>
            </nav>
          </Container>
      </header>
    </div>
  )
}

export default Header
Header