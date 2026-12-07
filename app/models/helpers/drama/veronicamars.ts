import { generateId } from "@/app/functions/generateID";
import { Aaron_Name, Celeste_Name, Cindy_Name, Cook_Name, Eli_Name, Hannah_Name, Jake_Name, Keith_Name, Kendall_Name, Lee_Name, Lilly_Name, Logan_Name, Lynn_Name, Parker_Name, Richard_Name, Trina_Name, Veronica_Name } from "../commonPeople";
import { generateLabel } from "@/app/functions/generateLabel";

export var Mars_Name = "Mars";

export var VeronicaMars_Label = Veronica_Name + " " + Mars_Name;
export var VeronicaMarsShow_ID = generateId(VeronicaMars_Label + " series" );

export var Casablancas_Name = "Casablancas"
export var Echolls_Name = "Echolls";
export var Kane_Name = "Kane";
   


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
       export var DuncanKane_FullName = generateLabel(DuncanKane_FirstName, Kane_Name);
       export var DuncanKane_ID = generateId(DuncanKane_FullName!);

    // Logan
       export var LoganEcholls_FullName = generateLabel(Logan_Name, Echolls_Name);
       export var LoganEcholls_ID = generateId(LoganEcholls_FullName!);

    // Eli
       export var EliNavarro_LastName = "Navarro";
       export var EliNavarro_FullName = generateLabel(Eli_Name, EliNavarro_LastName);
       export var EliNavarro_ID = generateId(EliNavarro_FullName!);

    // Keith 
       export var KeithMars_FullName = Keith_Name + " " + Mars_Name 
       export var KeithMars_ID = generateId(KeithMars_FullName);
   
    // Dick
       export var DickCasablancas_FirstName = "Dick";
       export var DickCasablancas_FullName = generateLabel(DickCasablancas_FirstName, Casablancas_Name);
       export var DickCasablancas_ID = generateId(DickCasablancas_FullName!);
    
    // Beaver
       export var BeaverCasablancas_FirstName = "Cassidy";
       export var BeaverCasablancas_FullName = generateLabel(BeaverCasablancas_FirstName, Casablancas_Name);
       export var BeaverCasablancas_ID = generateId(BeaverCasablancas_FullName!);
    
    // Jackie 
       export var JackieCook_FirstName = "Jackie";
       export var JackieCook_LastName = Cook_Name;
       export var JackieCook_FullName = generateLabel(JackieCook_FirstName, Cook_Name);
       export var JackieCook_ID = generateId(JackieCook_FullName!);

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

// Recurring
    // Lilly
       export var LillyKane_FullName = generateLabel(Lilly_Name, Kane_Name);
       export var LillyKane_ID = generateId(LillyKane_FullName!);
   
   // Jake
       export var JakeKane_FullName = generateLabel(Jake_Name, Kane_Name);
       export var JakeKane_ID = generateId(JakeKane_FullName!);

   // Celeste
       export var CelesteKane_FullName = generateLabel(Celeste_Name, Kane_Name);
       export var CelesteKane_ID = generateId(CelesteKane_FullName!);


   // Aaron
       export var AaronEcholls_FullName = generateLabel(Aaron_Name, Echolls_Name);
       export var AaronEcholls_ID = generateId(AaronEcholls_FullName!);

   // Lynn
       export var LynnEcholls_FullName = generateLabel(Lynn_Name, Echolls_Name);
       export var LynnEcholls_ID = generateId(LynnEcholls_FullName!);

   // Trina
       export var TrinaEcholls_FullName = generateLabel(Trina_Name, Echolls_Name);
       export var TrinaEcholls_ID = generateId(TrinaEcholls_FullName!);

   // Richard
       export var RichardCasablancas_FullName = generateLabel(Richard_Name, Casablancas_Name);
       export var RichardCasablancas_ID = generateId(RichardCasablancas_FullName!);
    
   // Kendall
       export var KendallCasablancas_FullName = generateLabel(Kendall_Name, Casablancas_Name);
       export var KendallCasablancas_ID = generateId(KendallCasablancas_FullName!);

   // Lianne
      export var LianneReynolds_FullName = "Lianne " + "Reynolds";
      export var LianneReynolds_ID = generateId(LianneReynolds_FullName!);

   // Hannah
      export var HannahGriffith_LastName =  "Griffith";
      export var HannahGriffith_FullName = Hannah_Name + " " + HannahGriffith_LastName;
      export var HannahGriffith_ID = generateId(HannahGriffith_FullName!);

        
// Seasons
   // Season 1
      export var vmS1Ep15_Title = "Ruskie Business"
      export var vmS1Ep18_Title = "Weapons of Class Destruction"
      export var vmS1Ep22_Title = "Leave it to Beaver"

   // Season 2
      export var vmS2Ep1_Title = "Normal is the Watchword";
      export var vmS2Ep2_Title = "Driver Ed"
      export var vmS2Ep11_Title = "Donut Run"
      export var vmS2Ep12_Title = "Rashard and Wallace Go to White Castle"
      export var vmS2Ep13_Title = "Ain't No Magic Mountain High Enough"
      export var vmS2Ep16_Title = "The Rapes of Graff"
      export var vmS2Ep21_Title = "Happy Go Lucky"
      export var vmS2Ep22_Title = "Not Pictured"
   // Season 3
       export var vmS3Ep1_Title = "Welcome Wagon"
       export var vmS3Ep9_Title = "Spit & Eggs"

   // Season 4
      export var vmS4_Label = VeronicaMars_Label + ", Season 1";
      export var vmS4_ID = generateId(vmS4_Label)

         // Ep 2
          export var vmS4Ep2_Title = "Chino and the Man"
          export var vmS4Ep2_ID = generateId(vmS4Ep2_Title);
          export var vmS4Ep8_Title = "Years, Continents, Bloodshed"
