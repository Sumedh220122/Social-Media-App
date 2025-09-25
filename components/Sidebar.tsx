"use client";

import React from 'react'

import { 
    BellIcon, 
    HashtagIcon,
    BookmarkIcon,
    UserIcon,
    HomeIcon,
    EnvelopeIcon,
    RectangleStackIcon,
    EllipsisHorizontalIcon
} from '@heroicons/react/16/solid'
import SidebarRow from './SidebarRow'
import { signIn, signOut, useSession } from 'next-auth/react'


function Sidebar() {
  const {data: session} = useSession();

  return (
    <div className='flex flex-col col-span-2 items-center px-4
    md:items-start'>
      <img 
      src = "https://static.vecteezy.com/system/resources/previews/018/930/745/original/twitter-logo-twitter-icon-transparent-free-free-png.png"
      className = "m-3 h-10 w-10"
      />

      <SidebarRow Icon = {HomeIcon} title = "Home"/>
      <SidebarRow Icon = {HashtagIcon} title = "Explore"/>
      <SidebarRow Icon = {BellIcon} title = "Notifications"/>
      <SidebarRow Icon = {EnvelopeIcon} title = "Messages"/>
      <SidebarRow Icon = {BookmarkIcon} title = "Bookmarks"/>
      <SidebarRow Icon = {RectangleStackIcon} title = "Lists"/>
      <SidebarRow 
        onClick={session ? signOut: signIn} 
        Icon = {UserIcon} title = {session ? 'Sign Out': 'Sign In'}/>
      <SidebarRow Icon = {EllipsisHorizontalIcon} title = "More"/>
    </div>
  )
}

export default Sidebar
