"use client"
import { findImageByPageId, relationshipImages } from "@/app/models/objects/images";
import { ModalComponent } from "@/app/models/objects/ModalComponent";
import { Image } from "@/app/models/types/structure/Image";
import type { Relationship } from "@/app/models/types/structure/Relationship";
import type { Show } from "@/app/models/types/structure/Show";
import { useParams } from "next/navigation";
import { useState } from "react";

type Props = {
  item: Relationship;
  show: Show;
};

export const ShipCardImg = ({ item, show }: Props) => {
      const [isModalOpen, setIsModalOpen] = useState(false);
      const [chosenImage, setChosenImage] = useState("");
      const { id } = useParams();

      const character = show.mainCharacters.find((i) => i.id === id);

      if (character === undefined || item.id === undefined) return null;

    
      const relationshipGallery = relationshipImages(show.relationships); 

       const relationshipImage = findImageByPageId(relationshipGallery, item.id)
         ?? (item.imgUrl?.src.trim() ? item.imgUrl : undefined);
     
       if (relationshipImage === undefined) {
         console.error("No image found for relationship", item.id);
         return null;
       }
       
       
       const characterPoster = character.posterUrl ?? character.imageUrl;
       const modalImages: Image[] = [
         ...(relationshipImage ? [relationshipImage] : []),
         ...relationshipImages(show.relationships ?? []),
         ...(characterPoster ? [characterPoster] : []),
       ].filter(
         (image, index, images) =>
           Boolean(image.src) &&
           images.findIndex((candidate) => candidate.src === image.src) === index,
       );
    
       const openModal = () => {
         if (!relationshipImage?.src) {
           console.error("Couldn't find relationship image", item.id);
           return;
         }
     
         setChosenImage(relationshipImage.src);
         setIsModalOpen(true);
       };
     
       const shipImg = item.imgUrl?.card
         ? relationshipImage.src
         : (item.imgUrl?.src ?? relationshipImage.src);
       
    
    return <>
     <section className="w-1/3 flex items-center relative">
        {relationshipImage?.src ? (
          <button
            type="button"
            className="absolute inset-0 cursor-pointer"
            onClick={openModal}
            aria-label={`View image of ${item.name ?? "relationship"}`}
          >
            <img
              className="object-cover object-center h-full w-full md:w-max right-0"
              src={shipImg}
              alt={relationshipImage.alt || `Image of ${item.name ?? "relationship"}`}
            />
          </button>
        ) : null}
      </section>

      {isModalOpen && relationshipImage ? (
        <ModalComponent
          title={`${character.firstName ?? character.label ?? ""} ${character.lastName ?? ""}`.trim() || item.name || "Relationship"}
          imgUrl={chosenImage}
          onClose={() => setIsModalOpen(false)}
          images={modalImages}
          toggleImage={setChosenImage}
          id={item.id ?? item.name ?? "relationship"}
          type="Relationship"
        />
      ) : null} 
      </>
}