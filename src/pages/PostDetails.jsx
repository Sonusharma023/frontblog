import { BiEdit } from "react-icons/bi"
import Navbar from "../components/Navbar"
import { MdDelete } from "react-icons/md"
import { useContext, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import { URL } from "../url"
import { UserContext } from "../context/userContext"


const PostDetails = () => {

  const postId = useParams().id
  // console.log(postId);
  const [post, setPost] = useState({})
  const { user } = useContext(UserContext)
  const [comments, setComments] = useState([])
  const [comment, setComment] = useState("")
  const [loader, setLoader] = useState(false)
  const navigate = useNavigate()

  const fetchPost = async () => {
    try {
      const res = await axios.get(URL + "/api/posts/" + postId)
      //   console.log(res.data)
      setPost(res.data)
    }
    catch (err) {
      console.log(err)
    }
  }
  const handleDeletePost = async () => {

    try {
      const res = await axios.delete(URL + "/api/posts/" + postId, { withCredentials: true })
      console.log(res.data)
      navigate("/")

    }
    catch (err) {
      console.log(err)
    }

  }
  const fetchPostComments = async () => {
    setLoader(true)
    try {
      const res = await axios.get(URL + "/api/comments/post/" + postId)
      setComments(res.data)
      setLoader(false)

    }
    catch (err) {
      setLoader(true)
      console.log(err)
    }
  }
  useEffect(() => {
    fetchPost()
  }, [postId])

  useEffect(() => {
    fetchPostComments()

  }, [postId])

  const postComment = async (e) => {
    e.preventDefault() 
    try {
      const res = await axios.post(URL + "/api/comments/create",
        { comment: comment, author: user.username, postId: postId, userId: user._id },
        { withCredentials: true })

      fetchPostComments()
      setComment("")
      // window.location.reload(true)

    }
    catch (err) {
      console.log(err)
    }
  }
  const deleteComment = async (id) => {
    try {
      const res = await axios.delete(URL + "/api/comments/" + id, { withCredentials: true })
      // window.location.reload(true)
      fetchPostComments()

    }
    catch (err) {
      console.log(err)
    }
  }
  return (

    <>
      <Navbar />
      <div className="px-4 sm:px-8 md:px-[100px] lg:px-[150px] mt-8">
        <div className="flex flex-col items-start  sm:flex-row sm:justify-between sm:items-center">
          <h1 className="text-2xl mb-2 font-bold text-black md:text-3xl">{post.title}</h1>
          {user?._id === post?.userId && <div className="flex items-center justify-center space-x-2">
            <p className="cursor-pointer" onClick={() => navigate("/edit/" + postId)} ><BiEdit /></p>
            <p className="cursor-pointer" onClick={handleDeletePost}><MdDelete /></p>
          </div>}
        </div>
        <div className="flex text-sm items-center justify-between mt-2 md:mt-4">
          <p>@{post.username}</p>
          <div className="flex space-x-2">
            <p>{new Date(post.updatedAt).toString().slice(0, 15)}</p>
            <p>{new Date(post.updatedAt).toString().slice(15, 21)}</p>
          </div>
        </div>
        <img src={post.photo} className="w-full mx-auto mt-8" alt="" />
        <p className="mx-auto mt-8">{post.desc}</p>
        <div className="flex items-center mt-8 space-x-4 font-semibold">
          <p>Categories:</p>
          <div className="flex justify-center items-center space-x-2">
            {post.categories?.map((c, i) => (
              
                <div key={i} className="bg-gray-300 rounded-lg px-3 py-1">{c}</div>
              

            ))}
          </div>
        </div>
        <div className="flex flex-col mt-4">
          <h3 className="mt-6 mb-4 font-semibold">Comments:</h3>
          {/* comment */}
          {comments?.map((c) => (

            <div key={c._id} className="px-2 py-2 bg-gray-200 rounded-lg my-2">
              <div className="flex md:items-center gap:2 justify-between flex-col md:flex-row">
                <h3 className="font-bold text-gray-600">@{c.author}</h3>
                <div className="flex justify-between md:justify-center items-center gap-4">
                  <p className="text-sm md:text-base">{new Date(c.updatedAt).toString().slice(0, 15)}</p>
                  <p className="text-sm md:text-base">{new Date(c.updatedAt).toString().slice(16, 24)}</p>
                  {user?._id === c?.userId ?
                    <div className="flex items-center justify-center space-x-2">
                      <p className="cursor-pointer" onClick={() => deleteComment(c._id)}><MdDelete /></p>
                    </div> : ""}

                </div>
              </div>
              <p className="px-2 md:px-4 mt-2 text-base">{c.comment}</p>

            </div>

          ))}

        </div>
        {/* write a comment */}
        <div className="w-full flex flex-col mt-4 md:flex-row">
          <input onChange={(e) => setComment(e.target.value)} value={comment} type="text" placeholder="Write a comment" className="md:w-[80%] outline-none py-2 px-4 mt-4 md:mt-0 bg-gray-100 rounded-md" />
          <button onClick={postComment} className="bg-black text-sm text-white px-2 py-2 md:w-[20%] mt-4 md:mt-0">Add Comment</button>
        </div>
      </div>

    </>
  )
}

export default PostDetails