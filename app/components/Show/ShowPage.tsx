"use client"
import { CharacterPortals } from "../Characters/CharactersPortals";
import { useParams } from "next/navigation";
import { SeasonsPortals } from "../Seasons/SeasonsPortals";
import { ShowInfobox as Infobox } from "./ShowInfobox"; 
import { Show } from "../../models/types/structure/Show";
import SoundtrackPortals from "../Music/SoundtrackPortals";
import RelatedPortal from "../RelatedPortal";
import { useMemo, useState } from "react";
import { SoundtrackBreakDown } from "../Music/SoundtrackBreakdown";
import { MoviePortal } from "../Movies/MoviePortal";
import { EpisodeBreakdownComponent } from "@/app/models/objects/EpisodeBreakdownComponent";
import { slugCatalog } from "@/app/models/objects/slugCatalog";
import { EMPTY_EPISODES } from "../Seasons/Season";

type ShowPageProps = {
    genre:  Genre;
}

const ShowPage = ({genre}: ShowPageProps) => {
    const {slug} = useParams<{slug: string}>();
    const [showEpisodes, setShowEpisodes ] = useState(false);
    const [showSoundtrack, setShowSoundtrack ] = useState(false);
    const [selectedEpisode, setSelectedEpisode] = useState<number | null>(null);
    const [expand, setExpand] = useState(false);
    
    
    let series: Show | undefined;
    
    slugCatalog.map((i) => {
        if (genre === i.genre) {
            series = i.item.items.find((s) => s.slug === slug)
        }
    })
    
    if (series === undefined) return null;
    
    const relatedShow = series?.related?.[0] as { title?: string; id?: string } | undefined;
    
    const seasons = series?.seasons ?? [];
    const season = seasons.find((s) => s.id);
    if (seasons === undefined) {
        console.error("Season is undefined");
        return null;
    }
    
    const movies = series?.movies ?? [];
    
    if (!series) return <section>Series not found</section>

    if (season === undefined)return console.error("Season not found");
    
    
    document.title = series.title;
    
    const episodeBreakdownList = season.episodeBreakdown ?? EMPTY_EPISODES;

    const episodes = useMemo(() => {
      const episodeNumbers = episodeBreakdownList.flatMap((episode) =>
        Array.isArray(episode.episodeNumber)
          ? episode.episodeNumber
          : [episode.episodeNumber],
      );
      return Array.from(new Set(episodeNumbers)).sort((a, b) => a - b);
    }, [episodeBreakdownList]);
    
    const visibleEpisodes = useMemo(() => {
       if (selectedEpisode === null) return episodeBreakdownList;
       return episodeBreakdownList.filter((episode) =>
         Array.isArray(episode.episodeNumber)
           ? episode.episodeNumber.includes(selectedEpisode)
           : episode.episodeNumber === selectedEpisode,
       );
  }, [episodeBreakdownList, selectedEpisode]);


    
    return (
        <main className="flex flex-col ">
            <article className=" text-[#d1c3e3] md:w-full p-1 flex flex-col">            
                
                <h1 className="text-4xl">{series.title}</h1>
                <section className="flex flex-col-reverse md:flex-row w-full ml-2">
                    <section className="grid grid-cols-12 col-start-1 col-span-12 row-start-1 row-span-10  h-fit  w-full border">
                       <section className="col-start-1 md:row-start-1 col-span-10 border">
                          <h2 className="text-3xl">Plot</h2>
                          <span className="block">{series.plot}</span>
                       </section>
                       <section className={
                        `
                           lg:row-start-3 
                           lg:row-span-5  
                           col-span-10 
                           ${seasons.length > 1 ? "lg:col-span-6" : "col-start-2"}  
                           w-full 
                           flex 
                           flex-col 
                           justify-center 
                           items-center 
                           gap-3
                        `
                        }>
                          <CharacterPortals genre={genre} show={series} page={false}/>
                           {seasons.length > 1 && series.related ? <SoundtrackPortals genre={genre} page={false} type="soundtrack" show={series} /> : ""}
                       </section>
                              <section className="col-span-10 col-start-1 lg:col-start-7 lg:row-start-3 lg:row-span-5  lg:col-span-6 w-full">
                                  {seasons.length === 1 ? series.related ? (
                                      <>
                                          <RelatedPortal title={relatedShow?.title ?? relatedShow?.id ?? ""} show={series} page={true} />
                                      </>
                                  ) : null : (
                                    <section className="flex flex-col">
                                      {seasons.length > 0 ?  <SeasonsPortals show={series} page={false} genre={genre}/> : movies.length > 0 ? <MoviePortal show={series} page={false} genre={genre}/> : ""}
                                      {series.related ? <RelatedPortal title={relatedShow?.title ?? relatedShow?.id ?? ""} show={series} page={true} /> : <SoundtrackPortals genre={genre} page={false} type="soundtrack" show={series} />}
                                    </section>
                                  )}
                              </section>
                       
                {seasons.length === 1 && season?.episodeBreakdown ? season.episodeBreakdown.length > 0 && (
                    <section className="col-span-10 col-start-1 lg:row-start-8 h-[1000px]">
                        <span className="flex gap-3 items-center">
                            <h1 className="text-3xl ml-2">Episodes</h1>
                            {
                              visibleEpisodes.length > 1 ? 
                                 showEpisodes === true 
                                   ? <button className="text-blue-300 underline" onClick={() =>setShowEpisodes(false)}>Collapse</button> 
                                   : <button className="tex<t-blue-300 underline" onClick={() =>setShowEpisodes(true)}>Expand</button> 
                              : null}

                        </span>
                        <section className={`${showEpisodes === false && visibleEpisodes.length > 1 ? " h-1/3 overflow-y-scroll" : "block"} border-b`}>
                                                              <select
                                    className="w-fit rounded-md border bg-[#f2e8ff] px-3 py-2 text-black"
                                    value={selectedEpisode ?? ""}
                                    onChange={(e) => {
                                      const v = e.target.value;
                                      setSelectedEpisode(v === "" ? null : Number(v))
                                    }}
                                  >
                                    <option value="">All Episodes</option>
                                    {
                                      episodes.map((ep) => (
                                        <option value={Number(ep)} key={Number(ep)}>
                                          Episode {ep}
                                        </option>
                                      ))
                                    }
                                  </select>

                            {visibleEpisodes.map((episode, index) => (
                                <EpisodeBreakdownComponent
                                  key={`${season.id}-${episode.id || "episode"}-${index}`}
                                  episode={episode}
                                  slug={slug}
                                />
                            ))}
                        </section>
                        <span className="flex gap-3 items-center">
                            <h1 className="text-3xl ml-2">Soundtrack</h1>
                            {
                              showSoundtrack === true 
                              ? <button 
                                  className="text-blue-300 underline" 
                                  onClick={
                                    () => setShowSoundtrack(false)
                                  }
                                >
                                    Collapse
                                </button> 
                              : <button 
                                 className="tex<t-blue-300 underline" 
                                 onClick={
                                    () =>setShowSoundtrack(true)
                                    }
                                >
                                  Expand
                                </button> 
                               }
                        </span>
                        <section className={
                            `
                              ${
                                 showSoundtrack === false && series.soundtrack.length > 1 
                                 ? " h-1/6 overflow-y-scroll" 
                                 : "block"
                                } 
                                border-b
                                `
                              }
                              >
                            {
                              series.soundtrack !== undefined 
                              ? series.soundtrack.map((s) => (
                                <SoundtrackBreakDown key={s.id} songs={s.songs}/>
                            )) : undefined}
                        </section>

                    </section>
                ) : null}
                    </section>
                    <section className="md:w-[50%] lg:w-[27%] border border-white border-4 mr-3">
                        <Infobox show={series} type="Show" posterUrl={series.posterUrl.src}/>
                    </section>
                       
                </section>
                <section>
                    <h1>Cast</h1>
                    <ul className="list-circle">
                        {series.mainCharacters.map((c) => (
                            <li key={String(c.actor)}>{c.actor} as {
                                c.goesByNickname === true && c.nickname !== undefined 
                                ? c.nickname[0] + " " + c.lastName 
                                : c.firstName + " " + c.lastName
                              }
                            </li>
                        ))}
                    </ul>
                </section>
            </article>

        </main>
    )
}
export default ShowPage;