"use client";

import { useState } from "react";
import { ModalComponent } from "@/app/models/objects/ModalComponent";
import type { Image } from "@/app/models/types/structure/Image";
import type { Relationship } from "@/app/models/types/structure/Relationship";
import type { Show } from "@/app/models/types/structure/Show";
import { generateLabel } from "@/app/functions/Format/generateLabels";
import { generateLabel as createName } from "@/app/functions/generateLabel";
import { findImageByPageId, findSecondPageId, relationshipImages, toImage } from "@/app/models/objects/images";
import { useParams } from "next/navigation";
import { ShipCardImg } from "./ShipCardImg";

type Props = {
  item: Relationship;
  show: Show;
};

export const ShipCard = ({ item, show }: Props) => {
  const {id} = useParams();
  
  console.log("ShipCard:", item);
  

  const character = show.mainCharacters.find((i) => i.id === id);

  if (character === undefined) return console.error("Character not found.");
  

  const showCharacters = [...show.mainCharacters, ...(show.recurring ?? [])];

  console.log("characterList: ", item.characters);
  

  if (item.characters === undefined) return console.error("Characterlist not found.");
  

  const miniCharacter = item.characters.find((i) => i.content.id !== id)


  
  if (item.characters === undefined) return null;
  if (miniCharacter === undefined) {
    console.error("Character for relationship was not found", item.id);
    return null;
  }

  const secondCharacterFound = findSecondPageId(item.characters, miniCharacter)

  
  const secondCharacter = showCharacters.find((i) => i.id === secondCharacterFound?.content.id);

  console.log(showCharacters);
  


  if (secondCharacter === undefined) {
    console.error("Second character not found", item.id);
    return null;
  }

  const isGender = (g: unknown): g is "F" | "M" | "Non-Binary" =>
    g === "F" || g === "M" || g === "Non-Binary";

  // Prefer the show's character record, fall back to the gender set on the relationship entry
  const secondCharacterGender = isGender(secondCharacter.gender)
    ? secondCharacter.gender
    : isGender(secondCharacterFound?.content.gender)
      ? secondCharacterFound.content.gender
      : false;


  if (item.id === undefined) return console.error("Id not found");
  


  

  return (
    <section className="flex bg-[#f2e8ff] text-black min-h-[310px] h-fit w-full relative mr-1 inset-shadow-sm inset-shadow-gray-600 shadow-md shadow-gray-600 ring-2 ring-[#d1c3e3] rounded-xl overflow-hidden">
      <section 
        className={
          `
            flex 
            flex-col 
            ${
              item.imgUrl !== undefined 
                ? "w-2/3" 
                : "w-full"
              } 
            p-2
          `
        }
      >
        <section className="flex flex-col gap-2 border-b border-gray-400">
          <h1 className="text-2xl">
            {
              secondCharacter.label ? secondCharacter.label 
              : secondCharacter.goesByNickname === true && secondCharacter.nickname 
              ? createName(secondCharacter.nickname[0], secondCharacter.lastName) 
              : createName(secondCharacter.firstName, secondCharacter.lastName)
          }
          </h1>
        </section>
        <section>
          <header className="text-lg">{generateLabel(item, secondCharacterGender, miniCharacter)}</header>
          <span>{item.shortDesc}</span>
        </section>
      </section>
      {item.imgUrl !== undefined ?
       <ShipCardImg item={item} show={show} />
       : null
      }


    </section>
  );
};
