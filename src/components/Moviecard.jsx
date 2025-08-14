import React, { useContext } from 'react';
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { WatchListContext } from '../context/WatchListContext';
import Watchlist from '../pages/Watchlist';



    const Moviecard = ({movie}) => {
    const{toggleWatchlist,watchlist} = useContext(WatchListContext);


   const inWatchList = watchlist.some(m =>m.id == movie.id);    
console.log("watchList, watchlist")
  return (
    <div className='bg-gray-800 p-4 rounded-lg shadow-md text-white relative'>
      <img 
      src={`https://media.themoviedb.org/t/p/w440_and_h660_face/${movie.poster_path}`}
      alt={movie.title}
      className='w-full h-80 object-contain rounded-sm'/>
      <h3 className='text-lg font-bold mt-4' >{movie.title}</h3>
      <p className='text-sm text-gray-400 ' >{movie.release_Date}</p>
      <button className='absolute top-2 right-2 text-red-500 text-xl'
      onClick={()=> toggleWatchlist(movie) }
      >
        {inWatchList ? <FaHeart/> : <FaRegHeart/>}
      </button>
    </div>
  )
}

export default Moviecard