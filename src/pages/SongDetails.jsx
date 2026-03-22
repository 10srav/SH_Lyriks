import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

import { setActiveSong, playPause } from '../redux/features/playerSlice';
import { useGetSongDetailsQuery, useGetSongRelatedQuery } from '../redux/services/shazamCore';
import { DetailsHeader, Error, Loader, RelatedSongs } from '../components';

const SongDetails = () => {
  const dispatch = useDispatch();
  const { songid } = useParams();
  const { activeSong, isPlaying } = useSelector((state) => state.player);

  const { data: songData, isFetching: isFetchingDetails } = useGetSongDetailsQuery(songid);
  const { data: relatedSongs, isFetching: isFetchingRelated } = useGetSongRelatedQuery(songid);

  const handlePauseClick = () => dispatch(playPause(false));

  const handlePlayClick = (song, i) => {
    dispatch(setActiveSong({ song, data: relatedSongs, i }));
    dispatch(playPause(true));
  };

  if (isFetchingDetails || isFetchingRelated) return <Loader title="Searching song details..." />;

  return (
    <div className="flex flex-col">
      <DetailsHeader artistId="" songData={songData} />

      <div className="mb-10">
        <h2 className="text-white text-3xl font-bold">Lyrics:</h2>
        <div className="mt-5">
          {songData?.sections?.[1]?.type === 'LYRICS'
            ? songData?.sections?.[1]?.text?.map((line, i) => (
                <p key={i} className="text-gray-400 text-base my-1">{line}</p>
              ))
            : <p className="text-gray-400 text-base my-1">Sorry, no lyrics found!</p>
          }
        </div>
      </div>

      <RelatedSongs
        data={Array.isArray(relatedSongs) ? relatedSongs : relatedSongs?.tracks}
        isPlaying={isPlaying}
        activeSong={activeSong}
        handlePauseClick={handlePauseClick}
        handlePlayClick={handlePlayClick}
      />
    </div>
  );
};

export default SongDetails;
