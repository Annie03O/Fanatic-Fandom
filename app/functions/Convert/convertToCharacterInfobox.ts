import { Show } from "@/app/models/types/structure/Show";
import { Character } from "../../models/types/characters/Character";
import { InfoField } from "../../models/types/structure/InfoboxCategory";
import { MiniCharacter, Relationship } from "../../models/types/structure/Relationship";
import { formatFamilyShip } from "../Format/formatFamilyShip";
import { formatFriendship } from "../Format/formatFriendShip";
import { formatMaritalStatus } from "../Format/formatMaritalStatus";
import { formatRomance } from "../Format/formatRomance";
import { seriesBetaWithSlug } from "\.\./WithSlug/allSeriesWithSlug";
import { getCharacterRelationships } from "@/app/models/objects/images";

const isInfoField = (x: InfoField | null): x is InfoField => x !== null;

export function convertToCharacterInfobox(show: Show, character: Character) {
  const relatedCharacters = (relationship: Relationship) =>
    relationship.characters?.flatMap((group) => group?.content ?? []) ?? [];

  const rels = [
    ...(show.relationships ?? []).filter((relationship) =>
      relatedCharacters(relationship).some((person) => person.id === character.id)
    ),
    ...getCharacterRelationships(character),
  ]
    .filter((relationship): relationship is Relationship => Boolean(relationship))
    .map((relationship) => ({
      ...relationship,
      name:
        relationship.name ??
        relatedCharacters(relationship).find((person) => person.id !== character.id)?.label,
    }))
    .filter((relationship, index, relationships) => {
      const keyOf = (r: Relationship) => r.id ?? [
        r.type,
        r.family,
        r.typeOfFamily,
        r.half,
        r.romantic,
        r.kindOfFriendship,
        r.name,
        r.gender,
        r.older,
        relatedCharacters(r).map((person) => person.id).sort().join(","),
      ].join("|");

      const key = keyOf(relationship);
      return relationships.findIndex((candidate) => keyOf(candidate) === key) === index;
    });

    type KindOfFriendship = "Normal" | "Close" | "Best Friend" | "Mentor" | "Father Figure";

    const friendshipRank: Record<KindOfFriendship, number> = {
       "Father Figure": 0,
       "Mentor": 1,
       "Best Friend": 2,
       "Close": 3,
       "Normal": 4,
     };


    const rankOf = (r: Relationship) =>
      r.kindOfFriendship ? friendshipRank[r.kindOfFriendship] : Number.MAX_SAFE_INTEGER;

    const relsFriends = [...rels].sort((a, b) => rankOf(a) - rankOf(b));
    
    

  const friends = relsFriends
    .map((relationship) => formatFriendship(relationship))
    .filter((f): f is string => Boolean(f));
  
  type Family = "Parent/Child" | "Sibling" | "Cousin" | "Grandparent/Grandchild" | "Pibling/Nibling" | "Spouse";

  type TypeOfFamily = "Biological" | "Adoptive" | "Step" | "In-Law" | "God" | "Half" | "Foster";
  
  const familyRank: Record<Family, number> = {
    "Parent/Child": 1, 
    "Sibling": 2, 
    "Cousin": 3, 
    "Grandparent/Grandchild": 4, 
    "Pibling/Nibling": 5,
    "Spouse": 0
  }

  const typeOfFamilyRank: Record<TypeOfFamily, number> = {
    "Biological": 0,
    "Half": 1,
    "Adoptive": 2,
    "Foster": 3,
    "Step": 4,
    "In-Law": 5,
    "God": 6
  }

  const rankOfType = (r: Relationship) => 
    r.typeOfFamily ? typeOfFamilyRank[r.typeOfFamily] : Number.MIN_SAFE_INTEGER

  
  const rankOfFam = (r: Relationship) =>
    r.family ? familyRank[r.family] : Number.MIN_SAFE_INTEGER;
  
  const relsFamily = [...rels].sort((a, b) => rankOfFam(a) - rankOfFam(b))
  
  const typesOfFamily = [...relsFamily].sort((a,b) => rankOfType(a) - rankOfType(b))


  const family = typesOfFamily
    .map((relationship) => {
      const relationshipGender =
        relatedCharacters(relationship).find((person) => person.id !== character.id)?.gender ??
        relationship.gender ??
        character.gender;

      // Major relationships list the other character in `characters`.
      // Minor relationships have no `characters`, so build one from the relationship itself.
      const miniCharacter: MiniCharacter | undefined =
        relationship.characters?.find(
          (person) => person?.content && person.content.id !== character.id
        ) ??
        (relationship.characters?.length
          ? undefined
          : {
              content: {
                id: relationship.id ?? relationship.name ?? "",
                label: relationship.name ?? "",
                gender: relationshipGender,
              },
              older: relationship.older,
            });

      if (!miniCharacter) return null;

      
      

      return formatFamilyShip(relationship, relationshipGender, miniCharacter);
    })
    .filter((s): s is string => Boolean(s));

    type Romance = "Girlfriend/Boyfriend" | "Dated" | "Fling" | "Crush" | "Ex-Boyfriend/Ex-Girlfriend" | "Wife/Husband" | "Ex-Wife/Ex-Husband" | "Hook-Up" | "Fiancé" | "Ex-Fiancé" | "Kissed" | "One Date" | "Affair";

     const romanceRank: Record<Romance, number> = {
       "Girlfriend/Boyfriend": 2, 
       "Dated" : 7, 
       "Fling": 8, 
       "Crush": 10, 
       "Ex-Boyfriend/Ex-Girlfriend": 5, 
       "Wife/Husband": 0, 
       "Ex-Wife/Ex-Husband": 3, 
       "Hook-Up": 9, 
       "Fiancé": 1,
       "Ex-Fiancé": 4, 
       "Kissed": 11, 
       "One Date": 12,
        "Affair": 6
     }

      const rankOfRomance = (r: Relationship) => 
        r.romantic ? romanceRank[r.romantic] : Number.MIN_SAFE_INTEGER

    const relsRomance = [...rels].sort(
      (a, b) => rankOfRomance(a) - rankOfRomance(b) 
    );

  const romance = relsRomance
    .map((ship) => {
      
      const otherGender =
        relatedCharacters(ship).find((person) => person.id !== character.id)?.gender ??
        ship.gender;

      // Saknas kön: visa ändå romansen, formatRomance faller tillbaka på neutral etikett (Partner/Spouse/Ex)
      return formatRomance(ship, otherGender ?? "Non-Binary");
    })
    .filter((s): s is string => Boolean(s));


  const fullName =
    character.firstName?.length && character.lastName?.length
      ? `${character.firstName} ${character.lastName}`
      : null;
  

  const maritalStatus = formatMaritalStatus(character);

  const allFields: InfoField[] = [
    fullName ? { label: "Full Name", info: fullName,
      category: "Biography"
     } : null,
    character.nickname?.length 
      ? { 
        label: "Nicknames", 
        info: character.nickname 
      } 
      : null,
    character.birthday?.length 
    ? { 
      label: "Born", 
      info: character.birthday, category: "Biography" 
    } 
      : null,
    character.dateOfDeath?.length 
    ? {
      label: "Deceased",
      info: character.dateOfDeath,
      category: "Biography"
    } : null,
    character.causeOfDeath?.length 
    ? {
      label: "Cause of Death",
      info: character.causeOfDeath
    } : null,
    character.status?.length 
    ? {
      label: "Status",
      info: character.status === "Deceased" ? "Deceased" 
       : "Alive", 
       category: "Biography"
    } : null,
    character.hairColor?.length
     ? {
       label: "Hair Color", 
       info: character.hairColor,
       category: "Appearances"
      } 
       : null,
    character.eyeColor?.length 
    ? { 
      label: "Eye Color", 
      info: character.eyeColor, 
       category: "Appearances"
    } 
      : null,
    character.residence?.length 
    ? {
      label: "Residence",
      info: character.residence
    } : null,
     character.occupation?.toString().length
     ? { 
      label: "Occupation", 
      info: character.occupation, category: "Career" 
     } 
     : null,
    character.education?.toString().length 
    ? { 
      label: "Education", 
      info: character.education 
    } 
    : null,
    
    maritalStatus 
    ? { 
      label: "Marital Status", 
      info: maritalStatus 
    } 
      : null,
    family.length 
    ? { 
      label: "Family", 
      info: family, 
      category: "Relationships" 
    } 
      : null,
    friends.length 
    ? { 
      label: "Friends", 
      info: friends,
      category: "Relationships" 
    } 
    : null,
    romance.length 
    ? { 
      label: "Romance", 
      info: romance,
      category: "Relationships" 
    } 
    : null,
    
    character.everyEpisode === true || String(character.episodeCount ?? "").trim().length > 0
    ? {
      label: "Episode Count",
      info: character.everyEpisode === true
        ? String(show.numberOfEpisodes)
        : String(character.episodeCount),  category: "Backstage"
    } 
    : null,
  ];

  const fields = allFields.filter(isInfoField);

  return {
    ...character,
    infobox: [
      {
        name: character.firstName,
        posterSrc: character.posterUrl,
        fields
      },
    ],
  };
}

export const dramaSeriesWithInfobox = {
  items: seriesBetaWithSlug.items.map((show) => ({
    ...show,
    characters: (show.mainCharacters ?? []).map((character) =>
      convertToCharacterInfobox(show, character)
    ),
  })),
};
