import { useEffect, useState } from "react";
import { fetchLastFm } from "./fetchLastFm";

export default function useTrackInfo(track){

    const [playCount, setPlayCount] = useState(null);
    const api_key = import.meta.env.VITE_LASTFM_API_KEY;
    useEffect(() => {
        if (!track || track.error) return;
        async function fetcher(){
            try {
                const url = `https://ws.audioscrobbler.com/2.0/?method=track.getInfo&api_key=${api_key}&artist=${track.artist}&track=${track.name}&format=json&user=cwxesx`;
                const dat = await fetchLastFm(url);
                setPlayCount(dat.track.userplaycount);
            }catch (error){
                console.log(error);
            }
        }
        fetcher();
    }, [track])
    return playCount;
}