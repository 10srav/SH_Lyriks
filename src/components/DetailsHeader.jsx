import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoMdArrowRoundBack } from 'react-icons/io';

const DetailsHeader = ({ artistId, artistData, songData }) => {
  const navigate = useNavigate();

  const artist = artistData?.data?.[0]?.attributes;

  return (
    <div className="relative w-full flex flex-col">
      <div
        className="w-full bg-gradient-to-l from-transparent to-black sm:h-48 h-28"
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%), url(${artistId ? artist?.artwork?.url?.replace('{w}', '500').replace('{h}', '500') : songData?.images?.coverart})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      />
      <div className="absolute inset-0 flex flex-row items-center">
        <IoMdArrowRoundBack
          className="w-6 h-6 text-white ml-6 cursor-pointer"
          onClick={() => navigate(-1)}
        />
        <div className="ml-6">
          <p className="font-bold sm:text-3xl text-xl text-white">
            {artistId ? artist?.name : songData?.title}
          </p>
          {!artistId && (
            <p className="text-base text-gray-400 mt-2">
              {songData?.subtitle}
            </p>
          )}
          {artistId && (
            <p className="text-base text-gray-400 mt-2">
              {artist?.genreNames?.[0]}
            </p>
          )}
        </div>
        {!artistId && (
          <div className="sm:ml-8 ml-4">
            <img
              className="sm:w-48 w-28 sm:h-48 h-28 rounded-full object-cover shadow-xl"
              src={songData?.images?.coverart}
              alt="art"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsHeader;
