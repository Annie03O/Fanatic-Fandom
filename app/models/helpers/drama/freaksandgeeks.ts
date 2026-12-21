import { generateId } from "@/app/functions/generateID"
import { Ben_Name, Cindy_Name, Daniel_Name, Eli_Name, Harris_Name, Jeff_Name, Kelly_Name, Lindsay_Name, Miller_Name, Nick_Name, Sam_Name, Sanders_Name, Sara_Name } from "../commonPeople"
import { generateLabel } from "@/app/functions/generateLabel"

export var fng_Title = "Freaks and Geeks"
export var Weir_Name = "Weir"
export var Schweiber_Name = "Schweiber"
export var Andopolis_Name = "Andopolis"
export var Haverchuck_Name = "Haverchuck"

// Main Characters

   // Lindsay    
      export var LindsayWeir_FullName = generateLabel(Lindsay_Name, Weir_Name);
      export var LindsayWeir_ID = generateId(LindsayWeir_FullName!);

   // Sam    
      export var SamWeir_FullName = generateLabel(Sam_Name, Weir_Name);
      export var SamWeir_ID = generateId(SamWeir_FullName!);

    // Daniel    
      export var DanielDesario_FullName = generateLabel(Daniel_Name, "Desario");
      export var DanielDesario_ID = generateId(DanielDesario_FullName!);
    
    // Neal    
      export var NealSchweiber_FullName = generateLabel("Neal", Schweiber_Name);
      export var NealSchweiber_ID = generateId(NealSchweiber_FullName!);
    
    // Ken    
      export var KenMiller_FullName = generateLabel("Ken", Miller_Name);
      export var KenMiller_ID = generateId(KenMiller_FullName!);
    
    // Nick    
      export var NickAndopolis_FullName = generateLabel(Nick_Name, Andopolis_Name);
      export var NickAndopolis_ID = generateId(NickAndopolis_FullName!);

    // Bill    
      export var BillHaverchuck_FullName = generateLabel("Bill", Haverchuck_Name);
      export var BillHaverchuck_ID = generateId(BillHaverchuck_FullName!);

    // Jean    
      export var JeanWeir_FullName = generateLabel("Jean", Weir_Name);
      export var JeanWeir_ID = generateId(JeanWeir_FullName!);


    // Harold    
      export var HaroldWeir_FullName = generateLabel("Harold", Weir_Name);
      export var HaroldWeir_ID = generateId(HaroldWeir_FullName!);

    // Kim    
      export var KimKelly_FullName = generateLabel("Kim", Kelly_Name);
      export var KimKelly_ID = generateId(KimKelly_FullName!);

// Recurring
  
   // Jeff
      export var JeffRosso_FullName = generateLabel(Jeff_Name, "Rosso");
      export var JeffRosso_ID = generateId(JeffRosso_FullName!);
    
   // Ben
      export var BenFredricks_FullName = generateLabel(Ben_Name, "Fredericks");
      export var BenFredricks_ID = generateId(BenFredricks_FullName!);

   // Cindy
      export var CindySanders_FullName = generateLabel(Cindy_Name, Sanders_Name);
      export var CindySanders_ID = generateId(CindySanders_FullName!);

   // Millie
      export var MillieKentner_FullName = generateLabel("Mille", "Kentner");
      export var MillieKentner_ID = generateId(MillieKentner_FullName!);

   // Harris
      export var HarrisTrinsky_FullName = generateLabel(Harris_Name, "Trinsky");
      export var HarrisTrinsky_ID = generateId(HarrisTrinsky_FullName!);

    // Gordon
      export var GordonCrisp_FullName = "Gordon Crisp";
      export var GordonCrisp_ID = generateId(GordonCrisp_FullName!);

     // Alan
      export var AlanWhite_FullName = "Alan White";
      export var AlanWhite_ID = generateId(AlanWhite_FullName!);

    // Vicki
      export var VickiAppleby_FullName = generateLabel("Vicki", "Appleby");
      export var VickiAppleby_ID = generateId(VickiAppleby_FullName!);

    // Maureen
      export var MaureenSampson_FullName = generateLabel("Maureen", "Sampson");
      export var MaureenSampson_ID = generateId(MaureenSampson_FullName!);

    // Todd
      export var ToddSchellinger_FullName = generateLabel("Todd", "Schellinger");
      export var ToddSchellinger_ID = generateId(ToddSchellinger_FullName!);

    // Amy
      export var AmyAndrews_FullName = generateLabel("Amy", "Andrews");
      export var AmyAndrews_ID = generateId(AmyAndrews_FullName!);

    // Hector
      export var HectorLacovara_FullName = generateLabel("Hector", "Lacovara");
      export var HectorLacovara_ID = generateId(HectorLacovara_FullName!);

    // Cookie
      export var CookieKelly_FullName = generateLabel("Cookie", Kelly_Name);
      export var CookieKelly_ID = generateId(CookieKelly_FullName!);

    // Mr. Andopolis
      export var MrAndopolis_FullName = generateLabel("Mr.", Andopolis_Name);
      export var MrAndopolis_ID = generateId(MrAndopolis_FullName!);

    // Vic
      export var VicSchweiber_FullName = generateLabel("Vic", Schweiber_Name);
      export var VicSchweiber_ID = generateId(VicSchweiber_FullName!);

    // Lydia
      export var LydiaSchweiber_FullName = generateLabel("Lydia", Schweiber_Name);
      export var LydiaSchweiber_ID = generateId(LydiaSchweiber_FullName!);

    // Gloria
      export var GloriaHaverchuck_FullName = generateLabel("Gloria", Haverchuck_Name);
      export var GloriaHaverchuck_ID = generateId(GloriaHaverchuck_FullName!);

    // Eli
      export var Eli_FullName = Eli_Name;
      export var Eli_ID = generateId(fng_Title + " " + Eli_Name);

    // Sara
      export var Sara_FullName = Sara_Name;
      export var Sara_ID = generateId(fng_Title + " " + Sara_Name);

    // Sean
      export var Sean_FullName = "Sean";
      export var Sean_ID = generateId(fng_Title + " " + Sean_FullName);

    // Joel
      export var Joel_FullName = "Joel";
      export var Joel_ID = generateId(fng_Title + " " + Joel_FullName);