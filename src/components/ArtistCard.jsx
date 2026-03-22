import React from 'react';
import { Link } from 'react-router-dom';

const ArtistCard = ({ track }) => (
  <div
    className="flex flex-col w-[250px] p-4 bg-white/5 bg-opacity-80 backdrop-blur-sm animate-slideright rounded-3xl cursor-pointer"
  >
    <Link to={`/artists/${track?.artists[0]?.adamid}`}>
      <img
        alt="artist"
        src={track?.images?.coverart}
        className="w-full h-56 rounded-2xl object-cover"
      />
      <p className="mt-4 font-semibold text-lg text-white truncate">
        {track?.subtitle}
      </p>
      <p className="text-sm text-gray-300 mt-1 truncate">Artist</p>
    </Link>
  </div>
);

export default ArtistCard;
