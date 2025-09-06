import React from 'react'

const VideoCard = ({info}) => {
  
    const {snippet,statistics} = info;
    const {channelTitle,title,thumbnails} = snippet;
     
    return (
    <div className='m-2 p-2 w-72 shadow-lg'>
        <img alt= "" src={thumbnails.medium.url} className='rounded-lg'/>

        <ul >
            <li className='font-bold py-2'>{title}</li>
            <li>{channelTitle}</li>
            <li>{statistics.viewCount} views</li>
        </ul>
    </div>
  )
}

// Higer Order Function - A function which takes a component as input and returns an enhanced component
export const AdVideoCard = ({info}) =>{
    return (
        <div className='border-red-500 border-4 '>
            <VideoCard info={info}/>
            </div>
            

    ) 
    }


export default VideoCard