
import { BrowserRouter, Routes , Route} from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import PostDetails from './pages/PostDetails'
import CreatePost from './pages/CreatePost'
import EditPost from './pages/EditPost'
import Profile from './pages/Profile'
import Footer from './components/Footer'
import {  UserContextProvider } from './context/userContext'
import MyBlogs from './pages/MyBlogs'
function App() {
  return (
   <>
   <BrowserRouter>
   <UserContextProvider>
     <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/write' element={<CreatePost />} />
      <Route path='/posts/post/:id' element={<PostDetails />} />
      <Route path='/edit/:id' element={<EditPost />} />
      <Route exact path="/myblogs/:id" element={<MyBlogs/>}/>
      <Route path='/profile/:id' element={<Profile />} />
     </Routes>
     <Footer />
     </UserContextProvider>
     </BrowserRouter>
   </>
  )
}

export default App
