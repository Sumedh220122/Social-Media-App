"use client"

import React from 'react'

import {MagnifyingGlassIcon} from '@heroicons/react/16/solid';

import TimelineEmbed from './TimelineEmbed';

function Widgets() {
  return (
    <div className='px-2 mt-2 col-span-2 hidden lg:inline'>
        {/* Search */}
        <div className='flex items-center space-x-2 bg-gray-100 p-3
        rounded-full mt-2'>
            <MagnifyingGlassIcon className='h-5 w-5 text-gray-400'/>
            <input type ="text" placeholder='Search Twitter'
            className='flex-1 outline-none bg-transparent'/>
        </div>

        <TimelineEmbed
        />


    </div>
  )
}

export default Widgets