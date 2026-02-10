import React, {useEffect, useState} from 'react'
import appwriteService from "../appwrite/config";
import {Container, PostCard} from '../components'

function Home() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])
  
    if (posts.length === 0) {
        return (
            <div className="w-full py-12">
                <Container>
                    <div className="mx-auto max-w-3xl rounded-2xl border border-[color:var(--border)] bg-[var(--surface)] p-8 text-center shadow-[var(--card-shadow)]">
                        <h1 className="text-3xl font-semibold text-[var(--text)]">Welcome to the feed</h1>
                        <p className="mt-3 text-sm text-[var(--muted)]">Login to start reading and sharing posts.</p>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-10'>
            <Container>
                <div className='mx-auto w-full max-w-3xl'>
                    <div className='flex flex-col gap-6'>
                        {posts.map((post) => (
                            <PostCard key={post.$id} {...post} />
                        ))}
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Home