import { generateId } from "@/app/functions/generateID";
import { Cindy_Name, Eli_Name, Keith_Name, Lee_Name, Logan_Name, Parker_Name, Veronica_Name } from "../commonPeople";
import { generateLabel } from "@/app/functions/generateLabel";

export var VeronicaMars_Label = Veronica_Name + " Mars";
export var VeronicaMarsShow_ID = generateId(VeronicaMars_Label + " series" );

export var Casablancas_Name = "Casablancas"

// Seasons 
   // Season 1
      export var VeronicaMarsS1_Title = VeronicaMars_Label + ", Season 1";
      export var VeronicaMarsS1_ID = generateId(VeronicaMarsS1_Title);
   
    // Season 2
        export var VeronicaMarsS2_Title = VeronicaMars_Label + ", Season 2";
        export var VeronicaMarsS2_ID = generateId(VeronicaMarsS2_Title);
   
   // Season 3
        export var VeronicaMarsS3_Title = VeronicaMars_Label + ", Season 3";
        export var VeronicaMarsS3_ID = generateId(VeronicaMarsS3_Title);

   // Season 4    
        export var VeronicaMarsS4_Title = VeronicaMars_Label + ", Season 4";
        export var VeronicaMarsS4_ID = generateId(VeronicaMarsS4_Title);

// Main Characters
    // Veronica
        export var VeronicaMarsChar_ID = generateId(VeronicaMars_Label + " Character");

    // Wallace
        export var WallaceFennel_FirstName = "Wallace";
        export var WallaceFennel_LastName = "Fenell";
        export var WallaceFennel_FullName = generateLabel(WallaceFennel_FirstName, WallaceFennel_LastName);
        export var WallaceFennel_ID = generateId(WallaceFennel_FullName!);

    // Duncan
       export var DuncanKane_FirstName = "Duncan";
       export var DuncanKane_LastName = "Kane";
       export var DuncanKane_FullName = generateLabel(DuncanKane_FirstName, DuncanKane_LastName);
       export var DuncanKane_ID = generateId(DuncanKane_FullName!);

    // Logan
       export var LoganEcholls_LastName = "Echolls";
       export var LoganEcholls_FullName = generateLabel(Logan_Name, LoganEcholls_LastName);
       export var LoganEcholls_ID = generateId(LoganEcholls_FullName!);

    // Eli
       export var EliNavarro_LastName = "Navarro";
       export var EliNavarro_FullName = generateLabel(Eli_Name, EliNavarro_LastName);
       export var EliNavarro_ID = generateId(EliNavarro_FullName!);

    // Keith 
       export var KeithMars_FullName = Keith_Name + " Mars" 
       export var KeithMars_ID = generateId(KeithMars_FullName);

    // Dick
       export var DickCasablancas_FirstName = "Dick";
       export var DickCasablancas_FullName = generateLabel(DickCasablancas_FirstName, Casablancas_Name);
       export var DickCasablancas_ID = generateId(DickCasablancas_FullName!);
    
    // Beaver
       export var BeaverCasablancas_FirstName = "Cassidy";
       export var BeaverCasablancas_FullName = generateLabel(BeaverCasablancas_FirstName, Casablancas_Name);
       export var BeaverCasablancas_ID = generateId(BeaverCasablancas_FullName!);
    
    // Jack 
       export var JackieCook_FirstName = "Jackie";
       export var JackieCook_LastName = "Kane";
       export var JackieCook_FullName = generateLabel(DuncanKane_FirstName, DuncanKane_LastName);
       export var JackieCook_ID = generateId(DuncanKane_FullName!);

    // Mac
       export var MacMackenzie_LastName = "MacKenzie";
       export var MacMackenzie_FullName = generateLabel(Cindy_Name, MacMackenzie_LastName);
       export var MacMackenzie_ID = generateId(MacMackenzie_FullName!);

    // Don
       export var DonLamb_FirstName = "Don";
       export var DonLamb_LastName = "Lamb";
       export var DonLamb_FullName = generateLabel(DonLamb_FirstName, DonLamb_LastName);
       export var DonLamb_ID = generateId(DonLamb_FullName!);

    // Parker
       export var ParkerLee_FullName = generateLabel(Parker_Name, Lee_Name);
       export var ParkerLee_ID = generateId(ParkerLee_FullName!)

    // Gia
       export var GiaGoodman_FirstName = "Gia";
       export var GiaGoodman_LastName = "Goodman";
       export var GiaGoodman_FullName = generateLabel(GiaGoodman_FirstName, GiaGoodman_LastName);
       export var GiaGoodman_ID = generateId(GiaGoodman_FullName!);
    
   // Piz
       export var Piz_FirstName = "Stosh";
       export var Piz_LastName = "Piznarski";
       export var Piz_FullName = generateLabel(Piz_FirstName, Piz_LastName);
       export var Piz_ID = generateId(Piz_FullName!);
