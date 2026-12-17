# Lampa Landing Ratings

A Lampa plugin that shows IMDb and Rotten Tomatoes Popcornmeter ratings beneath movie and TV posters on the home screen. Each badge displays its source, score and vote count when available. Both ratings come from MDBList, using your personal MDBList API key.

## Installation

1. Open **Settings → Extensions → Add plugin** in Lampa.
2. Enter this URL.

   ~~~text
   https://nemo15.github.io/lampa-landing-ratings/lampa-landing-ratings.js
   ~~~

3. Open **Settings → Poster Ratings → MDBList API key** and enter your personal key from [MDBList Preferences](https://mdblist.com/preferences/#api).
4. Return to the home screen. Ratings load for visible posters as you browse.

IMDb and Popcornmeter can be toggled independently in **Poster Ratings**. The key is stored in the device's IndexedDB. To remove it, clear the key field and save it.

## How it works

- Matches movies and TV shows by TMDB ID and media type.
- Displays the IMDb score on its 0–10 scale and the Rotten Tomatoes audience score as a percentage. Vote counts appear when MDBList provides them.
- Colors scores green at 75% or higher, yellow at 60–74.9%, orange at 40–59.9%, and red below 40%. IMDb scores use the equivalent 0–10 thresholds.
- Caches successful results for six days and missing ratings for one day. Cached entries remain available for up to seven days if a refresh fails.
- Groups visible titles by media type and sends one request at a time. When batch requests are unavailable, it falls back to sequential single-title requests.
- Respects API rate limits and omits ratings that are unavailable.

MDBList's free tier currently allows 1,000 requests per day. Limits apply to the account and are shared across its keys and integrations. See the [MDBList API documentation](https://docs.mdblist.com/docs/api) and [usage rules](https://docs.mdblist.com/docs/api_usage).

## Troubleshooting

- **Poster Ratings is missing.** Check that the extension is enabled and its URL loads, then restart Lampa.
- **The key is rejected.** Check the key in MDBList Preferences and enter it again in Poster Ratings.
- **A rating is missing.** Check the display toggle. MDBList may not have a score for that title.
- **A second IMDb badge appears.** Another installed extension may be adding its own poster rating. Check that extension's display settings.
- **Ratings stop updating.** Check the internet connection and your MDBList quota. Previously cached ratings remain available until they expire.

## Local verification

Serve the repository directory and open the test page in a private browser window.

~~~sh
node --check lampa-landing-ratings.js
python3 -m http.server 8765 --bind 127.0.0.1
~~~

Open http://127.0.0.1:8765/poster-ratings-test.html. The test uses mock responses and does not consume MDBList requests.

Ratings data via [MDBList](https://mdblist.com). IMDb logo artwork is from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IMDb_Logo_Rectangle.svg).
