import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { Error, Loader, SongBar } from '../components';
import { setActiveSong, playPause } from '../redux/features/playerSlice';
import { useGetTopChartsQuery } from '../redux/services/shazamCore';

const TopCharts = () => {
  const dispatch = useDispatch();
  const { activeSong, isPlaying } = useSelector((state) => state.player);
  const { data, isFetching, error } = useGetTopChartsQuery();

  const handlePauseClick = () => dispatch(playPause(false));

  const handlePlayClick = (song, i) => {
    dispatch(setActiveSong({ song, data: data?.tracks?.hits, i }));
    dispatch(playPause(true));
  };

  if (isFetching) return <Loader title="Loading top charts..." />;
  if (error) return <Error />;

  return (
    <div className="flex flex-col">
      <h2 className="font-bold text-3xl text-white text-left mt-4 mb-10">
        Top Charts
      </h2>
      <div className="mb-10">
        {data?.tracks?.hits?.map((element, i) => (
          <SongBar
            key={`${element.track?.key}-${i}`}
            song={element.track}
            i={i}
            isPlaying={isPlaying}
            activeSong={activeSong}
            handlePauseClick={handlePauseClick}
            handlePlayClick={() => handlePlayClick(element.track, i)}
          />
        ))}
      </div>
    </div>
  );
};

export default TopCharts;
