import { useEffect, useState } from "react";

export default function useTrackInfo(track){

    const [playCount, setPlayCount] = useState(null);
    const url = "https://raw.githubusercontent.com/kalerkaler/listenBrainzPlayCount/main/data/listenbrainz-counts.json"
    const key = (artist, name) => `${artist}|${name}`.toLowerCase().trim();

    useEffect(() => {
        if (!track || track.error) return;
        async function fetcher(){
            try {
                const listens = await (await fetch(url)).json();
                setPlayCount(listens.tracks[key(track.artist, track.name)] || 0);
            }catch (error){
                console.log(error);
            }
        }
        fetcher();
    }, [track])
    return playCount;
}