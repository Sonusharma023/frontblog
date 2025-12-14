import axios from "axios"
import HomePosts from "../components/HomePosts"
import Navbar from "../components/Navbar"
import { URL } from "../url"
import { useContext, useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import Loader from "../components/Loader"
import { UserContext } from "../context/userContext"


const Home = () => {
  const { search } = useLocation()
  // console.log(search)
  const [posts, setPosts] = useState([])
  const [loader, setLoader] = useState(false)
  const [noResults, setNoResults] = useState(false)
  const { user } = useContext(UserContext)


  const fetchPosts = async () => {
    setLoader(true)
    try {
      const res = await axios.get(URL + "/api/posts/" + search)
      setPosts(res.data)
      if (res.data.length === 0) {
        setNoResults(true)
      }
      else {
        setNoResults(false)
      }
      setLoader(false)
    }
    catch (err) {
      console.log(err)
      setLoader(true)
    }
  }

  useEffect(() => {
    fetchPosts()

  }, [search])

  return (

    <>
      <Navbar />
      <div className="px-4 sm:px-8 md:px-[100px] lg:px-[150px] min-h-[80vh]">

        {loader ? <div className="h-[40vh] flex justify-center items-center"><Loader /></div>
          : !noResults ? posts.map((post,i) => (
            <Link key={i} to={user ? `/posts/post/${post._id}` : "/login"}>
              <HomePosts  post={post} />
            </Link>
          )) : <h3 className="text-center font-bold mt-16">No posts available</h3>}
      </div>
    </>

  )
}

export default Home