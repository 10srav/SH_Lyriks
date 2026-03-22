import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { Error, Loader, SongCard, ArtistCard } from '../components';
import { useGetSongsBySearchQuery } from '../redux/services/shazamCore';

const Search = () => {
  const { searchTerm } = useParams();
  const { activeSong, isPlaying } = useSelector((state) => state.player);
  const { data, isFetching, error } = useGetSongsBySearchQuery(searchTerm);

  const songs = data?.tracks?.hits;
  const artists = data?.artists?.hits;

  if (isFetching) return <Loader title={`Searching for "${searchTerm}"...`} />;
  if (error) return <Error />;

  return (
    <div className="flex flex-col">
      <h2 className="font-bold text-3xl text-white text-left mt-4 mb-10">
        Showing results for <span className="font-black">"{searchTerm}"</span>
      </h2>

      {songs?.length > 0 && (
        <>
          <h3 className="font-bold text-2xl text-white text-left mt-4 mb-4">Songs</h3>
          <div className="flex flex-wrap sm:justify-start justify-center gap-8 mb-10">
            {songs.map((element, i) => (
              <SongCard
                key={element.track?.key}
                song={element.track}
                isPlaying={isPlaying}
                activeSong={activeSong}
                data={data}
                i={i}
              />
            ))}
          </div>
        </>
      )}

      {artists?.length > 0 && (
        <>
          <h3 className="font-bold text-2xl text-white text-left mt-4 mb-4">Artists</h3>
          <div className="flex flex-wrap sm:justify-start justify-center gap-8">
            {artists.map((element, i) => (
              <ArtistCard
                key={element.artist?.adamid}
                track={element.artist}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Search;
