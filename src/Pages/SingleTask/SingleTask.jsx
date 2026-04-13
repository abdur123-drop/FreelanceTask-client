import React from 'react';
import { useLoaderData } from 'react-router';

const SingleTask = () => {
    const data = useLoaderData()
    return (
        <div>
            i am task {data.title}
        </div>
    );
};

export default SingleTask;