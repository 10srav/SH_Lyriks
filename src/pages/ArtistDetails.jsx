import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

import { setActiveSong, playPause } from '../redux/features/playerSlice';
import { useGetArtistDetailsQuery, useGetArtistTopSongsQuery } from '../redux/services/shazamCore';
import { DetailsHeader, Error, Loader, RelatedSongs } from '../components';

const ArtistDetails = () => {
  const dispatch = useDispatch();
  const { id: artistId } = useParams();
  const { activeSong, isPlaying } = useSelector((state) => state.player);

  const { data: artistData, isFetching: isFetchingDetails } = useGetArtistDetailsQuery(artistId);
  const { data: artistSongs, isFetching: isFetchingSongs } = useGetArtistTopSongsQuery(artistId);

  const handlePauseClick = () => dispatch(playPause(false));

  const handlePlayClick = (song, i) => {
    dispatch(setActiveSong({ song, data: artistSongs, i }));
    dispatch(playPause(true));
  };

  if (isFetchingDetails || isFetchingSongs) return <Loader title="Loading artist details..." />;
  if (!artistData) return <Error />;

  return (
    <div className="flex flex-col">
      <DetailsHeader artistId={artistId} artistData={artistData} />

      <RelatedSongs
        data={artistSongs?.data}
        artistId={artistId}
        isPlaying={isPlaying}
        activeSong={activeSong}
        handlePauseClick={handlePauseClick}
        handlePlayClick={handlePlayClick}
      />
    </div>
  );
};

export default ArtistDetails;
