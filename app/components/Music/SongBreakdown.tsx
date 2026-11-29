import { capitalizeFirstLetter } from "@/app/functions/Format/capitalizeFirstLetter"
import { Song } from "@/app/models/types/music/Song"

type Props = {
    song: Song;
    songIndex: number;
}

export const SongBreakdown = ({song, songIndex}: Props) => {

    return <section key={`${song.id ?? `${song.title}-${song.artist}`}-${songIndex}`} className="flex w-full ">
                        <section className="w-1/2  flex  justify-center items-center">  
                          <span className="w-full text-center flex  justify-center items-center border-b border-gray-500 p-2">
                            {capitalizeFirstLetter(song.title)}
                          </span>
                        </section>
                        <section className="w-1/2 flex  justify-center items-center">
                          <span className="w-full text-center flex  justify-center items-center border-b border-gray-500 p-2">
                              {capitalizeFirstLetter(song.artist)}
                          </span>
                        </section>
                      </section>
}