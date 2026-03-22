import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

const Searchbar = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) navigate(`/search/${searchTerm}`);
  };

  return (
    <div className="w-full flex items-center sm:flex-row flex-col mt-4 mb-2 px-4">
      <form
        className="p-2 text-gray-400 focus-within:text-cyan-400 flex flex-row items-center bg-white/10 backdrop-blur-sm rounded-full w-full md:w-auto"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <FiSearch className="w-5 h-5 ml-2 mr-1" />
        <input
          className="bg-transparent outline-none placeholder-gray-500 text-white text-xs sm:text-base p-2 w-full"
          placeholder="What do you want to listen to?"
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </form>
    </div>
  );
};

export default Searchbar;
