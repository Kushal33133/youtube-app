import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleMenu } from '../utils/appSlice';
import { YOUTUBE_SEARCH_API } from '../utils/constant';

import { cacheResults } from '../utils/searchSlice';

const Head = () => {

  const searchCahce = useSelector((store)=>store.search)
  const [searchQuery,setSearchQuery] = React.useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const dispatch = useDispatch();

  
  useEffect(()=>{
    //API Call


    // make an api call afetr every key press
    //but if the difference between two key press is less than 200ms
    // then we should not make an api call

    const timer = setTimeout(()=>{
      if(searchCahce[searchQuery]){
        setSuggestions(searchCahce[searchQuery])
      }else{
        getSearchSuggestions();
      }
    },200)

    return () => 
      {clearTimeout(timer);} //explaain this line : if the user types within 200ms
                            // then the previous timer will be cleared
                            // and a new timer will be set

  },[searchQuery]);

  const getSearchSuggestions = async () => {
      const data = await  fetch(YOUTUBE_SEARCH_API+searchQuery);
      const json = await data.json()
      console.log(json[1]);
      setSuggestions(json[1]);

      //update the cache

      dispatch(cacheResults({
        [searchQuery]:json[1]
      }))
  }
    const toggleMenuHandler = () =>{
        dispatch(toggleMenu())
    }
  return (
    <div className='grid grid-flow-col p-5 m-2 shadow-lg'>
     <div className='flex col-span-1 ' >
        <img onClick={toggleMenuHandler} className='h-8 cursor-pointer' alt= 'menu' src='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/1200px-Hamburger_icon.svg.png'/>
       <a href='/'>
       <img  className='h-12 mx-2' alt= 'youtube-logo' src='https://logos-world.net/wp-content/uploads/2020/06/YouTube-Logo-500x281.png'/>
       </a> 
     </div>
  <div className="col-span-10 flex flex-col items-center relative mt-5">
  {/* Search Bar */}
  <div className="flex w-1/2 shadow-md rounded-full overflow-hidden border border-gray-300">
    <input
      className="flex-1 px-4 py-2 outline-none rounded-l-full text-gray-700"
      type="text"
      placeholder="Search..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      onFocus={() => setShowSuggestions(true)}
      onBlur={() => setShowSuggestions(false)}

    />
    <button className="bg-blue-500 text-white px-5 py-2 hover:bg-blue-600 transition">
      🔍
    </button>
  </div>


  {showSuggestions
   && (
    <div className="absolute top-14 w-1/2 bg-white border border-gray-200 shadow-lg rounded-lg z-10">
      <ul className="divide-y divide-gray-100">
        {suggestions.map((s, index) => (
          <li
            key={index}
            className="px-4 py-2 cursor-pointer hover:bg-gray-100 flex items-center"
          >
            <span className="mr-2">🔍</span> {s}
          </li>
        ))}
      </ul>
    </div>
  )}
</div>

     <div className='col-span-1'>

        <img className='h-8' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm9GzTlYccwnEuuK7rE-X4mRuo-A6ere51_g&s' alt="user icon"/>
        
     </div>
    </div>
  )
}

export default Head