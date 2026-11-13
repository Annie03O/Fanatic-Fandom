"use client";

import ShowPortal from "../components/Show/ShowPortal";
import { seriesBetaWithSlug } from "../functions/dramaSeriesTop50WithSlug";



export const TeenPage = () => {
  return (
      <article className="flex flex-wrap w-[90%] p-2 gap-10 items-center justify-center">
     
      {seriesBetaWithSlug.items
        .map((i) => {
        
          return <ShowPortal key={i.slug} show={i} genre={i.genre} title={i.slug}/>
        })}
    </article>
  );
};

export default TeenPage;