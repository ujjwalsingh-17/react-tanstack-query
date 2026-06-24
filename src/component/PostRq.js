import { useState } from 'react';
import { useQuery, useMutation, QueryClientContext } from '@tanstack/react-query';
import axios from 'axios';
import {Link} from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';

const fetchPosts = async () => {
    return await axios.get("http://localhost:4000/posts");
}

const addPost = async (post) => {
    return await axios.post("http://localhost:4000/posts", post);
}

const PostRq = () => {

    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    const queryClient = useQueryClient();

    const { data, isLoading, isError, error, isFetching, refetch } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts
    })

    const {mutate: addPostMutation} = useMutation({
        mutationFn: addPost,
        onSuccess:(newData) => {
            // queryClient.invalidateQueries("posts")
            queryClient.setQueryData("posts", (oldQueryData) =>{
                return {
                    ...oldQueryData,
                    data: [...oldQueryData.data, newData.data]
                }
            })
        }
    })

    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log({title, body})
        addPostMutation({title, body});
        setTitle("");
        setBody("");
    }

    if (isLoading) {
        return <div>Page is Loading....</div>
    }

    if (isError) {
        return <div>{error.message}</div>
    }


    return (
        <div className='post-list'>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Enter Title' value={title} onChange={(e) => setTitle(e.target.value)} />
                <input type="text" placeholder='Enter Body' value={body} onChange={(e) => setBody(e.target.value)} />
                <button type='submit'>Post</button>
            </form>
            {data?.data.map(post => (
                <Link key={post.id} to={`/rq-posts/${post.id}`}>
                    <div className='post-item'>
                        <h3 className='post-title'>{post.title}</h3>
                        <p className='post-body'>{post.body}</p>
                    </div>
                </Link>
            ))}
            <button onClick={refetch} disabled={isFetching}>Fetch Posts</button>
        </div>
    );
}


export default PostRq;