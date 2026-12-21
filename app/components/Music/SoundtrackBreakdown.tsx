"use client"

import { capitalizeFirstLetter } from "@/app/functions/Format/capitalizeFirstLetter"
import { Song } from "@/app/models/types/music/Song";
import { EpisodeSongInfo } from "@/app/models/types/music/Soundtrack"
import { SongBreakdown } from "./SongBreakdown";

type Props = {
    songs: EpisodeSongInfo[];
    showSoundtrack: boolean;
}

export const SoundtrackBreakDown = ({songs, showSoundtrack}: Props) => {
    console.log(songs);

    if (songs === undefined) {
        console.error("Songs are undefined");
        return null;
    }
    
    const songInfo = songs.find((i) => i.song?.find((i) => i.id))

    console.log(songInfo);
    

    
    return (
        <section className={
            `bg-[#d1c3e3] text-black text-xl w-[90%] 
            ${ showSoundtrack === false ? "overflow-y-scroll" : ""}`}>
                                        <header className="flex text-center"> 
                                            {songInfo?.episodeTitle !== undefined ? <section className="flex  w-1/3 justify-center items-center ">Episode</section> : null}
                                            <section className={
                                                `
                                                flex 
                                                ${ 
                                                    songInfo?.episodeTitle !== undefined 
                                                      ? "w-2/3" 
                                                        : "w-full"
                                                    } 
                                                    justify-center items-center
                                                `
                                                }
                                            >
                                               <section 
                                                  className={
                                                    `
                                                       flex 
                                                       border-b 
                                                       ${songInfo?.episodeTitle !== undefined ? "w-1/2" : "w-full"} 
                                                       justify-center 
                                                       items-center
                                                    `}>Song</section>
                                               <section 
                                                  className={
                                                    `
                                                       flex 
                                                       border-b 
                                                       ${songInfo?.episodeTitle !== undefined ? "w-1/2" : "w-full"} 
                                                       justify-center 
                                                       items-center
                                                    `}>Artist</section>
                                            </section>                                
                                        </header>
                                        
                                        {songs.map((s, episodeIndex) => (
                                            <section key={`${s.episodeTitle}-${episodeIndex}`} className="flex">
                                                {s.episodeTitle !== undefined && (
                                                    <section className="flex w-1/3 justify-center items-center border-b border-gray-500 p-2">
                                                        {capitalizeFirstLetter(s.episodeTitle)}
                                                    </section>
                                                )}
                                                <section className={`flex flex-col ${s.episodeTitle !== undefined ? "w-2/3" : "w-full"}`}>
                                                    {!s.song
                                                        ? "No songs featured in this episode"
                                                        : s.song.map((i, songIndex) => (
                                                            <SongBreakdown key={`${i.id ?? `${i.title}-${i.artist}`}-${songIndex}`} song={i} songIndex={songIndex}/>
                                                        ))}
                                                </section>
                                            </section>
                                        ))}
                                      </section>
    )
}