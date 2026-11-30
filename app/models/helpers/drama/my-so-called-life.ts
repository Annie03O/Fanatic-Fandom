import { generateId } from "@/app/functions/generateID";
import { generateLabel } from "@/app/functions/generateLabel";
import { Brian_Name, Chase_Name, Chuck_Name, Graham_Name, Sharon_Name, Wood_Name } from "../commonPeople";

export var mscl_Title = "My So Called Life";
export var mscl_ID = generateId(mscl_Title);


// Characters
   // Main Characters
       // The Chase Family
        // Patty
            export var PattyChase_FirstName = "Patricia";
            export var PattyChase_FullName = generateLabel("Patty", Chase_Name);
            export var PattyChase_ID = generateId(PattyChase_FullName!);
   
        // Angela
            export var AngelaChase_FirstName = "Angela";
            export var AngelaChase_FullName = generateLabel(AngelaChase_FirstName, Chase_Name);
            export var AngelaChase_ID = generateId(AngelaChase_FullName!);
   
       // Danielle
            export var DanielleChase_FirstName = "Danielle";
            export var DanielleChase_FullName = generateLabel(DanielleChase_FirstName, Chase_Name);
            export var DanielleChase_ID = generateId(DanielleChase_FullName!);
   
       // Graham
            export var GrahamChase_FullName = generateLabel(Graham_Name, Chase_Name);
            export var GrahamChase_ID = generateId(DanielleChase_FullName!);
   
   
     // Rickie
         export var RickieVasquez_FirstName = "Enrique";
         export var RickieVasquez_FullName = generateLabel("Rickie", Chase_Name);
         export var RickieVasquez_ID = generateId(RickieVasquez_FullName!);
   
   
     // Brian
         export var BrianKrakow_LastName = "Krakow";
         export var BrianKrakow_FullName = generateLabel(Brian_Name, BrianKrakow_LastName);
         export var BrianKrakow_ID = generateId(BrianKrakow_FullName!);
   
     // Rayanne
         export var RayanneGraff_FirstName = "Rayanne";
         export var RayanneGraff_LastName = "Graff";
         export var RayanneGraff_FullName = generateLabel(RayanneGraff_FirstName, RayanneGraff_LastName);
         export var RayanneGraff_ID = generateId(RayanneGraff_FullName!);
         
     // Jordan
         export var JordanCatalano_FirstName = "Jordan";
         export var JordanCatalano_LastName = "Catalano";
         export var JordanCatalano_FullName = generateLabel(JordanCatalano_FirstName, JordanCatalano_LastName);
         export var JordanCatalano_ID = generateId(JordanCatalano_FullName!);
       
     // Sharon
         export var SharonCherski_LastName = "Cherski";
         export var SharonCherski_FullName = generateLabel(Sharon_Name, SharonCherski_LastName);
         export var SharonCherski_ID = generateId(SharonCherski_FullName!);
   
   // Recurring
     // Camille
         export var CamilleCherski_FullName = generateLabel("Camille", SharonCherski_LastName);
         export var CamilleCherski_ID = generateId(CamilleCherski_FullName!);
 
    // Kyle
        export var KyleVinnovich_FirstName = "Kyle";
        export var KyleVinnovich_LastName = "Vinnovich";
        export var KyleVinnovich_FullName = generateLabel(KyleVinnovich_FirstName, KyleVinnovich_LastName);
        export var KyleVinnovich_ID = generateId(KyleVinnovich_FullName!);

    // Hallie
        export var HallieLowenthal_FirstName = "Hallie";
        export var HallieLowenthal_LastName = "Lowenthal";
        export var HallieLowenthal_FullName = generateLabel(HallieLowenthal_FirstName, HallieLowenthal_LastName);
        export var HallieLowenthal_ID = generateId(HallieLowenthal_FullName!);

    // Mr. Katimski
        export var MrKatimski_FirstName = "Richard";
        export var MrKatimski_LastName = "Katimski";
        export var MrKatimski_FullName = generateLabel(MrKatimski_FirstName, MrKatimski_LastName);
        export var MrKatimski_ID = generateId(MrKatimski_FullName!);

    // Amber
        export var AmberVallone_FirstName = "Amber";
        export var AmberVallone_LastName = "Vallone";
        export var AmberVallone_FullName = generateLabel(AmberVallone_FirstName, AmberVallone_LastName);
        export var AmberVallone_ID = generateId(AmberVallone_FullName!);

    // Neil
        export var NeilChase_FirstName = "Neil";
        export var NeilChase_LastName = "Chase";
        export var NeilChase_FullName = generateLabel(NeilChase_FirstName, NeilChase_LastName);
        export var NeilChase_ID = generateId(NeilChase_FullName!);

    // Delia
        export var DeliaFisher_FirstName = "Delia";
        export var DeliaFisher_LastName = "Fisher";
        export var DeliaFisher_FullName = generateLabel(DeliaFisher_FirstName, DeliaFisher_LastName);
        export var DeliaFisher_ID = generateId(DeliaFisher_FullName!);

    // Ms.
        export var MsKrzyzanowski_FirstName = "Ms.";
        export var MsKrzyzanowski_LastName = "Krzyzanowski";
        export var MsKrzyzanowski_FullName = generateLabel(MsKrzyzanowski_FirstName, MsKrzyzanowski_LastName);
        export var MsKrzyzanowski_ID = generateId(MsKrzyzanowski_FullName!);

    // Vivian 
       export var VivianWood_FullName = generateLabel("Vivian", Wood_Name);
       export var VivianWood_ID = generateId(VivianWood_FullName!); 

    // Chuck 
       export var ChuckWood_FullName = generateLabel(Chuck_Name, Wood_Name);
       export var ChuckWood_ID = generateId(ChuckWood_FullName!); 
    
// Episodes
