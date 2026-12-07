import { MiniCharacter, Relationship } from "@/app/models/types/structure/Relationship";

export const generateLabel = (i: Relationship, gender: boolean | "F"  | "M" | "Non-Binary", mini: MiniCharacter): string => {
  console.log("Generating...", i);
  
  console.log(mini);
  
  
  // FRIENDSHIP
  if (i.type === "Friendship") {
    if (i.kindOfFriendship === "Best Friend") return "Best Friend";
    if (i.kindOfFriendship === "Close") return "Close Friend";
    if (i.kindOfFriendship === "Father Figure") return "Father Figure"; 
    return "Friend";
  }

  if (i.type === "Romantic") {
    if (i.romantic === "Ex-Boyfriend/Ex-Girlfriend") {
        if (gender === "F") return "Ex-Girlfriend";
        if (gender === "M") return "Ex-Boyfriend";
    }
    if (i.romantic === "Girlfriend/Boyfriend") {
        if (gender === "F") return "Girlfriend";
        if (gender === "M") return "Boyfriend";
    }
    if (i.romantic === "Crush") {
        if (i.ended) return "Former Crush"

        return "Crush";
    } 
    if (i.romantic === "Hook-Up") return "Hook-Up";
    if (i.romantic === "Fiancé") return "Fiancé";
    if (i.romantic === "Ex-Fiancé") return "Ex-Fiancé";
    if (i.romantic === "Kissed") return "Kissed";
    if (i.romantic === "Dated") return "Dated";
    if (i.romantic === "One Date") return "One Date";
    if (i.romantic === "Affair") return "Affair";

    if (i.romantic === "Wife/Husband") {
        if (gender === "F") return "Wife";
        if (gender === "M") return "Husband";

        return "Spouse"
    }
    if (i.romantic === "Ex-Wife/Ex-Husband") {
        if (gender === "F") return "Ex-Wife";
        if (gender === "M") return "Ex-Husband";

        return "Spouse"
    }
  }

  // FAMILY
  if (i.type === "Family") {
    // SIBLING
    if (i.family === "Sibling") {
      const base = gender === "F" ? "Sister" : gender === "M" ? "Brother" : "Sibling";

        if (i.typeOfFamily) {
          if (i.typeOfFamily === "Step")  return `Step ${base}`
          if (i.typeOfFamily === "Adoptive") return `Adoptive ${base}`
          if (i.typeOfFamily === "God") return `God ${base}`
          if (i.typeOfFamily ===  "In-Law") return `${base} In Law`
        }

        mini.older === true ? `Older ${base}`: `Younger ${base}`
      return base;
    }
    if (i.family === "Parent/Child") {
      const parent =
        gender === "F" ? "Mother" : gender === "M" ? "Father" : "Parent";

      const child =
        gender === "F" ? "Daughter" : gender === "M" ? "Son" : "Parent";

      const base = 
        mini.older === true ? parent 
        : mini.older === false ? child
        : "Parent/Child"
      


        if (i.typeOfFamily) {
          if (i.typeOfFamily === "Biological" && i.adopted)  return `Birth ${base}`
          if (i.typeOfFamily === "Step")  return `Step ${base}`
          if (i.typeOfFamily === "Adoptive") return `Adoptive ${base}`
          if (i.typeOfFamily === "God") return `God ${base}`
          if (i.typeOfFamily ===  "In-Law") return `${base} In Law`
        }
     
    
      return base;
    }

    if (i.family === "Grandparent/Grandchild") {
      const grandparent =
        gender === "F" ? "Grand-Mother" 
         : gender === "M" ? "Grand-Father" 
         : "Grandparent";

      const grandChild = 
        gender === "F" ? "Grand-Daughter" 
         : gender === "M" ? "Grand-Son"
         : "Grandchild"

      const base =
        mini.older === true ? grandparent :
        mini.older === false ? grandChild :
        ""
        

        if (i.typeOfFamily) {
          if (i.typeOfFamily === "Biological" && i.adopted)  return `Birth ${base}`
          if (i.typeOfFamily === "Step")  return `Step ${base}`
          if (i.typeOfFamily === "Adoptive") return `Adoptive ${base}`
          if (i.typeOfFamily === "God") return `God ${base}`
          if (i.typeOfFamily ===  "In-Law") return `${base} In Law`
        }
     
    
      return base;
    }

    return "Family";
  }

  return "";
};

    