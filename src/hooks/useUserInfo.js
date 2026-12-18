import { useState, useEffect } from "react";

export default function useUserInfo(isDesktop){
    const [userInfo, setUserInfo] = useState(null);
    const api_key = import.meta.env.VITE_LASTFM_API_KEY;
    const username = 'cwxesx';

    useEffect(() => {
        if (!isDesktop) return;
        async function getInfo(){
            try{
                const api = `https://api.listenbrainz.org/1`;
                const userName = encodeURIComponent("cwxesx");
                const countRes = await (await fetch(`${api}/user/${userName}/listen-count`)).json()
                const playHours = (countRes.payload.count * 4) / 60;
                console.log(countRes);
                setUserInfo({
                    trackCount: countRes.payload.count,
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