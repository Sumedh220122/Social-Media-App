"use client";

import React, { useState } from 'react'

import {
    CalendarIcon,
    MapPinIcon,
    PhotoIcon,
    FaceSmileIcon,
    MagnifyingGlassCircleIcon
} from '@heroicons/react/16/solid';

function TweetBox() {
  const [input, setInput] = useState<string>('')

  return (
    <div className='flex space-x-2 p-5'>
        <img 
        src = "https://pbs.twimg.com/media/G0T1twCXgAAUlBE?format=jpg&name=small"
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
                        <PhotoIcon className='h-5 w-5 cursor-pointer
                        transition-transform duration-150 ease-out hover:scale-150'/>
                        <MagnifyingGlassCircleIcon className='h-5 w-5'/>
                        <FaceSmileIcon className='h-5 w-5'/>
                        <CalendarIcon className='h-5 w-5'/>
                        <MapPinIcon className='h-5 w-5'/>
                    </div>

                    <button disabled={!input}
                    className='bg-blue-500 px-5 py-2 font-bold
                     text-white rounded-full disabled:opacity-40'>
                        Tweet
                    </button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default TweetBox