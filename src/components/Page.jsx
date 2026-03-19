import Card from './Card'
import Pagination from './Pagination'
import { useDispatch, useSelector } from 'react-redux'
import { removePost } from '../features/post/postSlice'

const Page = () => {
    const dispatch = useDispatch()
    const { allPost, currentPage, postPerPage } = useSelector((state) => state.post)

    const start = (currentPage - 1) * postPerPage
    const visiblePosts = allPost.slice(start, start + postPerPage)

    return (
        <div className='w-full max-w-4xl flex flex-col items-center gap-6'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 w-full'>
                {visiblePosts.map((post) => (
                    <Card
                        key={post.id}
                        post={post}
                        onDelete={(id) => dispatch(removePost(id))}
                    />
                ))}
            </div>
            <Pagination />
        </div>
    )
}

export default Page
