"use client";

import React, { SetStateAction, useRef, useState } from 'react'

import {
    CalendarIcon,
    MapPinIcon,
    PhotoIcon,
    FaceSmileIcon,
    MagnifyingGlassCircleIcon
} from '@heroicons/react/16/solid';
import { useSession } from 'next-auth/react';
import { Tweet, TweetBody } from '@/typings';
import { fetchTweets } from '@/utils/fetchTweets';
import toast from 'react-hot-toast';

interface Props{
    setTweets: React.Dispatch<SetStateAction<Tweet[]>>
}

function TweetBox({setTweets}: Props) {
    const [input, setInput] = useState<string>('')

    const[image, setImage] = useState<string>('');
    
    const imageInputRef = useRef<HTMLInputElement>(null)
    
    const {data: session} = useSession()
    const [imageUrlBoxisOpen, setImageUrlBoxisOpen] = useState<boolean>();

    const postTweet = async() => {
        const tweetInfo: TweetBody = {
            text: input,
            username: session?.user?.name || "Anonymous User",
            profileImg: session?.user?.image || '',
            image: image,
        }

        const result = await fetch(`/api/tweets`, {
            body: JSON.stringify(tweetInfo),
            method: 'POST',
        })

        const json = await result.json();

        const newTweets = await fetchTweets();

        setTweets(newTweets)

        toast('Tweet Posted')

        return json;
    }

    const addImageToTweet = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.preventDefault();

        if(!imageInputRef.current?.value) return;

        setImage(imageInputRef.current.value)

        imageInputRef.current.value = ''

        setImageUrlBoxisOpen(false)
    }

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement, globalThis.MouseEvent>) =>{
        e.preventDefault();

        postTweet();

        setInput('')
        setImage('')
        setImageUrlBoxisOpen(false)
    }

  return (
    <div className='flex space-x-2 p-5'>
        <img 
        src = {session?.user?.image || "https://pbs.twimg.com/media/G0T1twCXgAAUlBE?format=jpg&name=small"}
        className='h-14 w-14 object-cover rounded-full mt-4'
        />

        <div className='flex flex-1 items-center pl-2'>
            <form className="flex flex-1 flex-col" action="">
                <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    type="text" 
                    placeholder="What's happening"
                    className='h-24 w-full text-xl outline-none placeholder:text-xl'
                />
                <div className='flex items-center'>
                    <div className='flex space-x-2 text-blue-500 flex-1'>
                        <PhotoIcon onClick = {() => setImageUrlBoxisOpen(!imageUrlBoxisOpen)}
                        className='h-5 w-5 cursor-pointer
                        transition-transform duration-150 ease-out hover:scale-150'/>
                        <MagnifyingGlassCircleIcon className='h-5 w-5'/>
                        <FaceSmileIcon className='h-5 w-5'/>
                        <CalendarIcon className='h-5 w-5'/>
                        <MapPinIcon className='h-5 w-5'/>
                    </div>

                    <button disabled={!input || !session}
                    onClick={handleSubmit}
                    className='bg-blue-500 px-5 py-2 font-bold
                     text-white rounded-full disabled:opacity-40 cursor-pointer'>
                        Tweet
                    </button>
                </div>

                {imageUrlBoxisOpen && (
                    <form className='mt-5 flex rounded-lg bg-blue-300 py-2 px-4'>
                        <input 
                        ref={imageInputRef}
                        className='flex-1 bg-transparent p-2 text-white outline-none placeholder:text-white'
                        type = "text" placeholder = "Enter Image url"/>
                        <button 
                        type="submit"
                        onClick={addImageToTweet}
                        className='font-bold text-white'>Add Image</button>
                    </form>
                )}

                {image && (
                    <img className="m-4 h-40 w-fit rounded-xl object-contain shadow-lg"src = {image} />
                )}
            </form>
        </div>
    </div>
  )
}

export default TweetBox
