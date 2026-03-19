import { ChevronRight } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { changePage } from '../features/post/postSlice'

const MAX_VISIBLE_PAGES = 3

const Pagination = () => {
  const dispatch = useDispatch()
  const { allPost, currentPage, postPerPage } = useSelector((state) => state.post)
  const totalPages = Math.ceil(allPost.length / postPerPage)

  // Show a window of MAX_VISIBLE_PAGES around currentPage
  const getPageNumbers = () => {
    let start = Math.max(1, currentPage - 1)
    let end = Math.min(totalPages, start + MAX_VISIBLE_PAGES - 1)
    if (end - start < MAX_VISIBLE_PAGES - 1) {
      start = Math.max(1, end - MAX_VISIBLE_PAGES + 1)
    }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  }

  const pageNumbers = getPageNumbers()

  return (
    <div className='flex items-center gap-2 mt-2'>
      {pageNumbers.map((page) => (
        <button
          key={page}
          onClick={() => dispatch(changePage(page))}
          className={`w-9 h-9 rounded-full text-sm font-medium transition-colors ${currentPage === page
              ? 'bg-white text-gray-800 shadow'
              : 'bg-gray-300 text-gray-500 hover:bg-gray-200'
            }`}
        >
          {page}
        </button>
      ))}

      {currentPage < totalPages && (
        <button
          onClick={() => dispatch(changePage(currentPage + 1))}
          className='w-9 h-9 rounded-full bg-gray-300 text-gray-500 hover:bg-gray-200 flex items-center justify-center'
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  )
}

export default Pagination
