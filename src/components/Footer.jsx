

const Footer = () => {
  return (
    <>
      <div className="mt-8 w-full bg-black px-8  mg:px-[100] lg:px-[150px] flex md:flex-row flex-col space-y-6 md:space-y-0 items-start md:justify-between text-sm md:text-md py-8 ">
       <div className="flex flex-col gap-1 text-white">
         <p className="hover:underline cursor-pointer">Featured Blogs</p>
         <p className="hover:underline cursor-pointer">Most viewed</p>
         <p className="hover:underline cursor-pointer">Readers Choice</p>
       </div>

       <div className="flex flex-col gap-1 text-white">
         <p className="hover:underline cursor-pointer">Forum</p>
         <p className="hover:underline cursor-pointer">Support</p>
         <p className="hover:underline cursor-pointer">Recent Posts</p>
       </div>

       <div className="flex flex-col gap-1 text-white">
         <p className="hover:underline cursor-pointer">Privacy Policy</p>
         <p className="hover:underline cursor-pointer">About Us</p>
         <p className="hover:underline cursor-pointer">Terms & Conditions</p>
         <p className="hover:underline cursor-pointer">Terms of Service</p>
       </div>
    </div>
    <hr className="w-full bg-gray" />
    <p className="py-2 pb-6 text-center text-white bg-black text-sm">All rights reserved @Blog Market 2023</p>
    </>
    
  )
}

export default Footer