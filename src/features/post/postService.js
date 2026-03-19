import axios from "axios"

const api = "https://jsonplaceholder.typicode.com/posts"

const getPostService = async () => {
    const res = await axios.get(api)
    return res.data
}
const postService = { getPostService }
export default postService