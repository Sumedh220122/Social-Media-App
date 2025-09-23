"use client"

import { Tweet, Comment} from '@/typings';
import React, { useEffect, useState } from 'react'
import TimeAgo from 'react-timeago';

import {
    HeartIcon,
    ArrowsRightLeftIcon,
    ArrowUpTrayIcon,
    ChatBubbleLeftRightIcon
} from '@heroicons/react/16/solid';
import { fetchComments } from '@/utils/fetchComments';

interface Props{
    tweet: Tweet
}

function TweetComponent({tweet}: Props) {

  const [comments, setComments] = useState<Comment[]>([])

  const refreshComments = async () => {
    const comments: Comment[] = await fetchComments(tweet._id)
    setComments(comments);
  }

  useEffect(() => {
    refreshComments();
  }, [])

  return (
    <div className='flex flex-col space-x-3 border-y p-5 border-gray-100'>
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
          <ChatBubbleLeftRightIcon className='h-5 w-5'/>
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

      {comments?.length > 0 && (
        <div>
          {
            comments.map(comment => (
              <div key = {comment._id}>
                <img src = {comment.profileImg}
                className='h-7 w-7 object-cover rounded-full'/>
                
                <div>
                  <p>{comment.username}</p>
                  <p>
                    @{comment.username.replace(/\s+/g, '').toLowerCase()}.
                  </p>

                  <TimeAgo
                    date={comment._createdAt}
                  />
                </div>
                <p>{comment.comment}</p>
              </div>
            ))
          }
        </div>
      )}
    </div>
  )
}

export default TweetComponent;