import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getPost } from './features/post/postSlice'
import Page from './components/Page'

const App = () => {
  const dispatch = useDispatch()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    dispatch(getPost())
    const timer = setTimeout(() => setIsLoading(false), 5000)
    return () => clearTimeout(timer)
  }, [dispatch])

  if (isLoading) {
    return (
      <div className='min-h-screen bg-[#e8edf2] flex items-center justify-center'>
        <p className='text-2xl font-semibold text-gray-500'>Loading...</p>
      </div>
    )
  }

  return (
    <>
            <nav className='bg-red-500 flex items-center justify-center text-black text-2xl font-semibold w-full'>Task</nav>

    <div className='min-h-screen bg-[#e8edf2] flex flex-col items-center py-10 px-4'>
      <Page />
    </div>
    </>
  )
}

export default App
