import { X } from 'lucide-react'
import cardImage from '../assets/images.jpg'

const Card = ({ post, onDelete }) => {
  return (
    <div className='bg-white relative p-4 rounded-2xl flex flex-col gap-2 shadow-sm'>
      <button
        onClick={() => onDelete(post.id)}
        className='absolute top-3 right-3 text-red-500 hover:text-red-400'
        aria-label="Remove post"
      >
        <X size={20} strokeWidth={2.5} />
      </button>

      <h3 className='font-bold text-base pr-6 leading-snug line-clamp-2'>
        {post.title}
      </h3>
      <p className='text-sm text-gray-600 line-clamp-2'>{post.body}</p>
      <p className='text-xs text-gray-400'>Mon, 21 Dec 2020 14:57 GMT</p>

      <img
        className='rounded-xl mt-1 h-[160px] w-full object-cover'
        src={cardImage}
        alt={post.title}
      />
    </div>
  )
}

export default Card
