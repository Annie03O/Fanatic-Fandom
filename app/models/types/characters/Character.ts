import { CharacterArc } from "./CharacterArc";
import { EpisodeBreakdown } from "../seasons/episode/EpisodeBreakdown";
import { Relationship } from "../structure/Relationship";
import { Image } from "./Image";
import { Place } from "./Place";

export type Character = {
    id: string;
    firstName?: string;
    middleName?: string;
    label?: string;
    lastName?: string;
    posterUrl?: Image;
    imageUrl?: Image;
    nickname?: string[]
    actor?: string | string[];
    birthday?: string; 
    status?: "Alive" | "Deceased";
    dateOfDeath?: string;
    causeOfDeath?: string;
    eyeColor?: string;
    hairColor?: string[] | string;
    gender: "M" | "F" | "Non-Binary";
    married?: boolean;
    single?: boolean;
    residence: Pick<Place, "place" | "started" | "hasEnded" | "ended" | "wasBornHere">[];
    occupation?: Place[];
    education?: Place[]; 
    nationality?: string;
    goesByNickname?: boolean;
    personality?: string;
    relationships?: Relationship[];
    minorRelationships?: Relationship[];
    promo?: boolean;
    number?: number; 
    firstEpisode?: string;
    lastEpisode?: string;
    everyEpisode?: boolean;
    firstAndLast?: boolean;
    episodeCount?: string | number;
    generation?: 1 | 2 | 3;
    classOf?: "2006" | "2007" | "2008" | "2011" | "2013" | "2014" |"2015" | "2016" | "2017" |"2020" | "Other";
    characterArc?: CharacterArc[];
    seasons?: string[];
}