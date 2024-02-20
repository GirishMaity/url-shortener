const URL = require("../models/url");

async function handleGenerateShortUrl(req, res) {
  const body = req.body;

  if (!body.url) return res.status(400).json({ error: "URL is required" });

  const url = new URL({
    url: body.url,
  });

  try {
    await url.save();
    return res.json({ hash: url._id }); // Return the base64 encoded hash
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to generate short URL" });
  }
}

async function handleShortIdRedirect(req, res) {
  const hash = req.params.shortId;

  try {
    const entry = await URL.findOne({ _id: hash });
    if (!entry) {
      return res.status(404).json({ error: "URL not found" });
    }
    return res.redirect(entry.url);
  } catch (error) {
    return res.status(400).json({ error: "Invalid hash" });
  }
}

async function handleGetAnalytics(req, res) {
  // Analytics not implemented yet
  return res.status(501).json({ error: "Not implemented" });
}

module.exports = {
  handleGenerateShortUrl,
  handleShortIdRedirect,
  handleGetAnalytics,
};
