const searchService = require("../service/search.service");

const searchLocation = async (req, res) => {
  try {
    const { location } = req.body;

    const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;

    const result = await searchService.saveSearch(location, ip);

    res.json({
      message: "Location saved",
      data: result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { searchLocation };
