"use client"

import { Tweet, Comment, CommentBody} from '@/typings';
import React, { useEffect, useState } from 'react'
import TimeAgo from 'react-timeago';

import {
    HeartIcon,
    ArrowsRightLeftIcon,
    ArrowUpTrayIcon,
    ChatBubbleLeftRightIcon
} from '@heroicons/react/16/solid';
import { fetchComments } from '@/utils/fetchComments';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';

interface Props{
    tweet: Tweet
}

function TweetComponent({tweet}: Props) {

  const [comments, setComments] = useState<Comment[]>([])

  const {data: session} = useSession()

  const [input, setInput] = useState<string>('');

  const refreshComments = async () => {
    const comments: Comment[] = await fetchComments(tweet._id)

    setComments(comments);
  }

  useEffect(() => {
    refreshComments();
  }, [])

  const [commentBoxisOpen, setCommentBoxisOpen] = useState<boolean>();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) =>{
      e.preventDefault();

      const commentInfo: CommentBody = {
            comment: input,
            tweetId: tweet._id,
            username: session?.user?.name || 'Unknown User',
            profileImg: session?.user?.image || 'https://links.papareact.com/gll',
        }

        const result = await fetch(`/api/comments`, {
            body: JSON.stringify(commentInfo),
            method: 'POST',
        })

        const json = await result.json();

        const newComments = await fetchComments(tweet._id);

        setComments(newComments)

        setInput('')
        setCommentBoxisOpen(false)
        refreshComments()

        toast('Comment added')

        return json;      
  } 

  return (
    <div key = {tweet._id} className='flex flex-col space-x-3 border-y p-5 border-gray-100'>
      <div className='flex space-x-3'>
          <img 
            className='h-10 w-10 rounded-full object-cover'
            src = {tweet.profileImg}
          />

          <div>
              <div className='flex items-center space-x-1'>
                  <p className='mr-1 font-bold'>{tweet.username}</p>
                  <p className='hidden text-sm text-gray-500 sm:inline'>
                    @{tweet.username.replace(/\s+/g, '').toLowerCase()}.
                  </p>

                  <TimeAgo
                    date = {tweet._createdAt}
                  />
              </div>

              <p>{tweet.text}</p>

              {tweet.image && <img 
                  src ={tweet.image} alt = "" 
                  className='m-5 ml-0 mb-1 max-h-60 rounded-lg object-cover shadow-sm'
                  />
              }
          </div>
      </div>

      <div className='mt-5 flex justify-between'>
        <div className='flex cursor-pointer items-center space-x-3 text-gray-400'>
          <ChatBubbleLeftRightIcon onClick = {() => session && setCommentBoxisOpen(!commentBoxisOpen)} className='h-5 w-5'/>
          <p>{comments.length}</p>
        </div>
        
        <div className='flex cursor-pointer items-center space-x-3 text-gray-400'>
          <ArrowsRightLeftIcon className='h-5 w-5'/>
        </div>

        <div className='flex cursor-pointer items-center space-x-3 text-gray-400'>
          <HeartIcon className='h-5 w-5'/>
        </div>

        <div className='flex cursor-pointer items-center space-x-3 text-gray-400'>
          <ArrowUpTrayIcon className='h-5 w-5'/>
        </div>
      </div>

      {commentBoxisOpen && (
          <form className="mt-3 flex space-x-3" onSubmit={handleSubmit}>
          <input value={input} onChange={(e) => setInput(e.target.value)}
            className="flex-1 rounded-lg bg-gray-100 p-2 outline-none"
            type="text"
            placeholder="Write a comment..."
          />
          <button disabled={!input}
            className="text-blue-300 disabled:text-gray-200 cursor-pointer"
            type="submit">
            Post
          </button>
        </form>
      )}

      {comments?.length > 0 && (
        <div className='my-2 mt-5 max-h-44 space-y-5 overflow-y-scroll border-t
                        border-gray-100 p-5'>
          {
            comments.map(comment => (
              <div key = {comment._id} className='relative flex space-x-2'>
                <hr className='absolute left-3 top-10 h-8 border-x border-gray-300'/>
                <img src = {comment.profileImg}
                className='mt-2 h-7 w-7 object-cover rounded-full'/>
                
                <div>
                  <div className='flex items-center space-x-1'>
                    <p className='mr-1 font-bold'>{comment.username}</p>
                    <p className='hidden text-sm text-gray-500 lg:inline'>
                      @{comment.username.replace(/\s+/g, '').toLowerCase()}.</p>
                    <TimeAgo
                      date={comment._createdAt}
                    />
                  </div>
                <p>{comment.comment}</p>
                </div>
              </div>
            ))
          }
        </div>
      )}
    </div>
  )
}

export default TweetComponent;