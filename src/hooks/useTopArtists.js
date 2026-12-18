import { useState, useEffect } from "react";

export default function useTopArtists(){
    const limit = 4;
    const username = 'cwxesx';
    const url = `https://api.listenbrainz.org/1/stats/user/${encodeURIComponent(username)}/artists?range=month&count=${limit}`;
    const [topartists, setTopArtists] = useState(null);

    useEffect(() => {
        async function artists(){
            try{
                const data = await (await fetch(url)).json();
                const artists = await Promise.all(
                    data.payload.artists.map(async (artist) => ({
                    name: artist.artist_name,
                    link: artist?.url,
                    image: (await (await fetch(`/api/getDeezerImage?artistName=${encodeURIComponent(artist.artist_name)}`)).json()).image,
                    link: (artist.artist_mbid && `https://listenbrainz.org/artist/${artist.artist_mbid}`) || `https://www.last.fm/music/${encodeURIComponent(artist.artist_name)}`
                })));

                setTopArtists(artists);
            }catch (error) {
                console.error(error);
            }

        }
        artists();
    }, [username]);
    return topartists;
}
