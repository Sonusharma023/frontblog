import { BsSearch } from "react-icons/bs"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { FaBars } from 'react-icons/fa'
import { useContext, useState } from "react"
import Menu from './Menu'
import { UserContext } from "../context/userContext"

const Navbar = () => {
  const [menu, setMenu] = useState(false)
  const [prompt, setPrompt] = useState("")
  const [msg, setMsg] = useState("");
  const navigate = useNavigate()
  const [searchBoxVisibility, SetSearchBoxVisibility] = useState(false)
  const path = useLocation().pathname
  // console.log(prompt);
  const showMenu = () => {
    setMenu(!menu)
  }
  const { user } = useContext(UserContext)
  const handleSearchWrite = (e) => {
    setPrompt(e.target.value)



  }
  const handleSearch = () => {
    navigate("?search=" + prompt)
    setMsg(prompt)
    setPrompt("")
    SetSearchBoxVisibility(false)
  }



  return (
    <>
      <div className="flex items-center justify-between px-6 md:px-[100px] lg:px-[150px] py-4">
        <h1 className=" whitespace-nowrap block item-center text-lg md:text-xl font-extrabold"><Link to="/">Blog Market</Link></h1>

          {path === "/" &&
            <>
              <div className={"absolute bg-white w-full left-0 top-12 mt-0.5 border-b border-grey py-4 px-[5vw] md:border-0 md:block md:relative md:inset-0 md:p-0 md:w-auto md:show " + (searchBoxVisibility ? "show" : "hide")}>
                <input
                  type="text"
                  placeholder="Search"
                  value={prompt}
                  onChange={handleSearchWrite}
                  className="w-full md:w-auto bg-gray-100 p-4 pl-6 pr-[12%] md:pr-6 rounded-full placeholder:text-dark-grey md:pl-12" />
                <p onClick={handleSearch}><BsSearch className="absolute right-[10%]  md:left-5 top-1/2 -translate-y-1/2  z-50" /></p>
              </div>

            </>
          }
          <div className=" flex items-center justify-end">
            <div className="hidden md:flex items-center justify-center space-x-2 md:space-x-4">
              {user ? <h3><Link to="/write">Write</Link></h3> : <h3><Link to="/login">Login</Link></h3>}
              {user ? <div onClick={showMenu}>
                <p className="cursor-pointer relative"><FaBars /></p>
                {menu && <Menu />}
              </div> : <h3><Link to="/register">Register</Link></h3>}
            </div>
            <div onClick={showMenu} className="md:hidden text-lg">
              <p className="cursor-pointer relative"><FaBars /></p>
              {menu && <Menu />}
            </div>
          <button className="md:hidden w-12 h-12 rounded-full flex items-center justify-center text-xl" onClick={() => SetSearchBoxVisibility(currentVal => !currentVal)}>
            <p className="cursor-pointer"><BsSearch /></p>
          </button>
        </div>

      </div>
    </>
  )
}

export default Navbar