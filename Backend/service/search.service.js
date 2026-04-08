const Search = require("../modal/search.model");

const saveSearch = async (location, ipAddress) => {
  const search = new Search({
    location,
    ipAddress,
  });

  return await search.save();
};

module.exports = { saveSearch };
