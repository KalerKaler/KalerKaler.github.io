import { useState, useEffect } from "react";

export default function useTopSong(){
    const username = 'cwxesx';
    const api = `https://api.listenbrainz.org/1/stats/user/${username}/recordings?range=month&count=1`

    const [topTrack, setTopTrack] = useState(null);

    useEffect(() => {
        async function getTopTrack(){
            try{
                const dat = await (await fetch(api)).json();
                const itunesQuery = encodeURIComponent(`${dat.payload.recordings['0'].track_name}  ${dat.payload.recordings['0'].artist_name}`);
                const image = await fetch(`/api/getAlbumArt?query=${itunesQuery}`);
                const itunesImage = await image.json();
                setTopTrack({
                    name: dat.payload.recordings['0'].track_name,
                    image: itunesImage?.image || "fallbackAlbumCover.png",
                    url: `https://www.last.fm/music/${encodeURIComponent(dat.payload.recordings[0].artist_name)}/_/${encodeURIComponent(dat.payload.recordings[0].track_name)}`
                })
            }catch (error){
                console.log(error);
                return null;
            }
        }
        getTopTrack();
    }, [username])

    return topTrack;
}