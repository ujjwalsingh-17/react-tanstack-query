import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import axios from 'axios';

const fetchFruits = async (pageId) => {
    return await axios.get(`http://localhost:4000/fruits?_per_page=4&_page=${pageId}`);
}

const PaginatedQueries = () => {

    const [page, setPage] = useState(1);

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['fruits', page],
        queryFn: () => {
            return fetchFruits(page);
        }
    })

    if (isLoading) {
        return <div>Page is Loading....</div>
    }

    if (isError) {
        return <div>{error.message}</div>
    }
    console.log(data)
    return (
        <div className='container'>
            {data?.data?.data?.map(item => (
                <div key={item.id} className='fruit-label'>
                    {item.name}

                </div>
            ))}
            <button onClick={() => setPage(prev => prev - 1)} disabled={page === 1}>
                Prev Page
            </button>
            <button onClick={() => setPage(prev => prev + 1)} disabled={page === 5}>
                Next Page
            </button>
        </div>
    )
}

export default PaginatedQueries;