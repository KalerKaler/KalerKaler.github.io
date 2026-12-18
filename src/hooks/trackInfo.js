import { useEffect, useState } from "react";

export default function useTrackInfo(track){

    const [playCount, setPlayCount] = useState(null);
    const api_key = import.meta.env.VITE_LASTFM_API_KEY;
    useEffect(() => {
        if (!track || track.error) return;
        async function fetcher(){
            try {
                setPlayCount(6);
            }catch (error){
                console.log(error);
            }
        }
        fetcher();
    }, [track])
    return playCount;
}