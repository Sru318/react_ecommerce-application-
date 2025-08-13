
import { Link } from 'react-router-dom'
import snapicon from '../assets/snapdeal.svg'
function Nav() {
  return (
    <div className='flex justify-between items-center bg-red-500 px-5 py-6 '>
      <Link to="/"><img src={snapicon} alt="Snap Deal" className='w-26' /></Link>
      <div className='flex gap-4 items-center text-white font-semibold'>
        <Link to='/' className='text-md hover:bg-black hover:cursor-pointer px-4 py-2 rounded-md'>Home</Link>
        <div className='text-md  hover:bg-black  hover:cursor-pointer px-4 py-2 rounded-md'>Login</div>      

      </div>
    </div>
  )
}

export default Nav
