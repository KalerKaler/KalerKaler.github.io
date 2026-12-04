import { useState, useEffect } from "react";
import { fetchLastFm } from "./fetchLastFm";

export default function useUserInfo(isDesktop){
    const [userInfo, setUserInfo] = useState(null);
    const api_key = import.meta.env.VITE_LASTFM_API_KEY;
    const username = 'cwxesx';

    useEffect(() => {
        if (!isDesktop) return;
        async function getInfo(){
            try{
                const api = `https://ws.audioscrobbler.com/2.0/?method=user.getinfo&user=${username}&api_key=${api_key}&format=json`;
                const dat = await fetchLastFm(api);
                const playHours = (dat.user.playcount * 4) / 60;
                setUserInfo({
                    trackCount: dat.user.track_count,
                    artistCount: dat.user.artist_count,
                    playTime: playHours.toFixed(0),
                })
            }catch (error){
                console.log(error);
                return null;
            }
        }
        getInfo();
    }, [isDesktop])
    return userInfo;
}