import Soundtrack from "@/app/components/Music/Soundtrack";
import { Song } from "./Song";

export type Soundtrack = {
    id: string;
    type: "soundtrack" | "album";
    songs: EpisodeSongInfo[]; 
    imgUrl?: string;
    noSeason?: number;
    noImage: boolean;
}

export type EpisodeSongInfo = {
    id: string;
    episodeTitle?: string;
    song?: Song[];
}