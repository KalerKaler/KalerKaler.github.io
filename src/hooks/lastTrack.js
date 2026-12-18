import { useState, useEffect } from 'react';

export function useLastTrack(username) {
  const [lastTrack, setLastTrack] = useState(null);

  useEffect(() => {
    async function musicFetch() {
      const baseUrl = `https://api.listenbrainz.org/1/user/${encodeURIComponent(username)}`;
      try {
        const [now, last] = await Promise.all([
          fetch(`${baseUrl}/playing-now`),
          fetch(`${baseUrl}/listens?count=1`)
        ])
  
        const track = (await now.json()).payload.listens?.[0]?.track_metadata || (await last.json()).payload.listens[0].track_metadata;
        const isNowPlaying = !!now;
        const itunesQuery = encodeURIComponent(`${track.track_name}  ${track.artist_name}`);
        const image = await fetch(`/api/getAlbumArt?query=${itunesQuery}`);
        const itunesImage = await image.json();
        setLastTrack({
            artist: track.artist_name,
            name: track.track_name,
            url: `https://www.last.fm/music/${encodeURIComponent(track.artist_name)}/_/${encodeURIComponent(track.track_name)}`,
            isNowPlaying: isNowPlaying,
            albumArt: itunesImage?.image || "fallbackAlbumCover.png",
        });
      } catch (error) {
        console.error(error);
        setLastTrack({ error: true });
      }
    }
    musicFetch();
  }, [username]);

  return lastTrack;
}