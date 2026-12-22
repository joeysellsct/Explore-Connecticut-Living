// Only show town-specific photos after checking the image's location and reuse license.
// Wikimedia Commons file descriptions supply attribution and license information.
export type TownPhoto={title:string;titleEs?:string;file:string;credit:string;license:string;licenseUrl:string};
export const townPhotography:Record<string,TownPhoto[]>={
 // Greenwich: Commons image identity, location, creator and license checked 2026-10-30.
 // https://commons.wikimedia.org/wiki/File:Greenwich_Ave.jpg
 // https://commons.wikimedia.org/wiki/File:Greenwich_Point_Park_4-_beach.jpg
 // https://commons.wikimedia.org/wiki/File:Greenwich,_Connecticut,_USA.jpg
 'greenwich': [
  {"title":"Greenwich Avenue streetscape in winter (2025)","titleEs":"Vista invernal de Greenwich Avenue (2025)","file":"Greenwich Ave.jpg","credit":"Quintin Soloviev","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
  {"title":"Beach at Greenwich Point Park, also called Tod's Point (2013)","titleEs":"Playa del parque Greenwich Point, también llamado Tod's Point (2013)","file":"Greenwich Point Park 4- beach.jpg","credit":"Jllm06","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Aerial view of Greenwich, Connecticut (2025)","titleEs":"Vista aérea de Greenwich, Connecticut (2025)","file":"Greenwich, Connecticut, USA.jpg","credit":"Quintin Soloviev","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Bethel: Commons file identity, location, Magicpiano authorship and CC BY-SA 4.0 checked 2026-10-30.
 // https://commons.wikimedia.org/wiki/File:BethelCT_PTBarnumSquare.jpg
 // https://commons.wikimedia.org/wiki/File:BethelCT_TownHall.jpg
 // https://commons.wikimedia.org/wiki/File:BethelCT_SeelyeHouse.jpg
 'bethel': [
  {"title":"P. T. Barnum Square in Bethel's Greenwood Avenue Historic District (2017)","titleEs":"Plaza P. T. Barnum en el distrito histórico de Greenwood Avenue en Bethel (2017)","file":"BethelCT PTBarnumSquare.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Bethel Town Hall (2017)","titleEs":"Ayuntamiento de Bethel (2017)","file":"BethelCT TownHall.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Historic Seth Seelye House, now the Bethel Public Library (2017)","titleEs":"Casa histórica Seth Seelye, actual biblioteca pública de Bethel (2017)","file":"BethelCT SeelyeHouse.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Stamford: Commons file identity, location, creator and license checked 2026-10-30.
 // https://commons.wikimedia.org/wiki/File:Stamford,_CT.jpg
 // https://commons.wikimedia.org/wiki/File:Stamford_CT_Old_Town_Hall.jpg
 // https://commons.wikimedia.org/wiki/File:2024.04_Stamford-104.jpg
 'stamford': [
  {"title":"Winter aerial view of downtown Stamford and the rail corridor (2025)","titleEs":"Vista aérea invernal del centro de Stamford y del corredor ferroviario (2025)","file":"Stamford, CT.jpg","credit":"Quintin Soloviev","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
  {"title":"Stamford's historic Old Town Hall (2017)","titleEs":"Antiguo ayuntamiento histórico de Stamford (2017)","file":"Stamford CT Old Town Hall.jpg","credit":"John9474","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Downtown Stamford skyline looking west (2024)","titleEs":"Panorama del centro de Stamford mirando al oeste (2024)","file":"2024.04 Stamford-104.jpg","credit":"WikileaksIntern","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},
 ],
 // Bridgeport: Commons file identity, city location, creator and license checked 2026-10-30.
 // https://commons.wikimedia.org/wiki/File:Seaside_Park_1.jpg
 // https://commons.wikimedia.org/wiki/File:Lighthouse_Seaside_Park_Bridgeport_Connecticut_-_panoramio.jpg
 // https://commons.wikimedia.org/wiki/File:James_W._Beardsley_Monument_(1909),_Beardsley_Park,_Bridgeport,_CT_-_April_2016.JPG
 'bridgeport': [
  {"title":"Seaside Park along Long Island Sound in Bridgeport (2016)","titleEs":"Parque Seaside junto a Long Island Sound en Bridgeport (2016)","file":"Seaside Park 1.jpg","credit":"Jllm06","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Lighthouse at Seaside Park in Bridgeport (2008)","titleEs":"Faro del parque Seaside en Bridgeport (2008)","file":"Lighthouse Seaside Park Bridgeport Connecticut - panoramio.jpg","credit":"LennyDotCom","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/"},
  {"title":"James W. Beardsley Monument at the entrance to Beardsley Park (2016)","titleEs":"Monumento a James W. Beardsley en la entrada del parque Beardsley (2016)","file":"James W. Beardsley Monument (1909), Beardsley Park, Bridgeport, CT - April 2016.JPG","credit":"Marty Aligata","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Wolcott: Commons image identity, town location, Magicpiano authorship and CC BY-SA 4.0 verified 2026-10-25.
 // Sources: https://commons.wikimedia.org/wiki/File:WolcottCT_TownGreen.jpg ; https://commons.wikimedia.org/wiki/File:WolcottCT_TownHall.jpg ; https://commons.wikimedia.org/wiki/File:WolcottCT_CongregationalChurch.jpg
 'wolcott': [
  {"title":"Wolcott Town Green in the Wolcott Green Historic District (photographed April 2018)","titleEs":"Plaza Wolcott Town Green en el distrito histórico Wolcott Green (fotografía de abril de 2018)","file":"WolcottCT TownGreen.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Wolcott Town Hall in the Wolcott Green Historic District (photographed April 2018)","titleEs":"Ayuntamiento de Wolcott en el distrito histórico Wolcott Green (fotografía de abril de 2018)","file":"WolcottCT TownHall.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Congregational Church in Wolcott Green Historic District (photographed April 2018)","titleEs":"Iglesia congregacional del distrito histórico Wolcott Green (fotografía de abril de 2018)","file":"WolcottCT CongregationalChurch.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
  // Prospect: Commons image identity, location, creator and CC0 license checked 2026-10-25.
 // Sources: https://commons.wikimedia.org/wiki/File:Prospect,_Connecticut_Town_Green.jpg ; https://commons.wikimedia.org/wiki/File:Prospect,_Connecticut_Town_Hall.jpg ; https://commons.wikimedia.org/wiki/File:Prospect,_CT.jpg
 'prospect': [
  {"title":"Prospect Town Green (photographed October 2020)","titleEs":"Plaza histórica Prospect Town Green (fotografía de octubre de 2020)","file":"Prospect, Connecticut Town Green.jpg","credit":"CosmicKanan (MsCosmicAsh)","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},
  {"title":"Prospect Town Hall (photographed October 2020)","titleEs":"Ayuntamiento de Prospect (fotografía de octubre de 2020)","file":"Prospect, Connecticut Town Hall.jpg","credit":"CosmicKanan (MsCosmicAsh)","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},
  {"title":"Prospect village sign (photographed June 2025)","titleEs":"Letrero de bienvenida a Prospect (fotografía de junio de 2025)","file":"Prospect, CT.jpg","credit":"CTsignhunt","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},
 ],
  // Oxford: Wikimedia Commons file identity, location and author/license verified 2026-10-25.
 // Original files: https://commons.wikimedia.org/wiki/File:Southford_Falls_I.jpg ; https://commons.wikimedia.org/wiki/File:SouthfordFallsSP_IMG_0955.jpg ; https://commons.wikimedia.org/wiki/File:Oxford_Airport.JPG
 // Southford Falls State Park spans Oxford and Southbury; some bridges/trails are closed after 2024 flooding. Photos are historical, not proof of current access.
 'oxford': [
  {"title":"Southford Falls in Oxford (photographed October 2018; park spans Oxford and Southbury)","titleEs":"Cascadas de Southford Falls en Oxford (fotografía de octubre de 2018; el parque abarca Oxford y Southbury)","file":"Southford Falls I.jpg","credit":"Karl Thomas Moore (Karlfonza)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Covered bridge over Eight Mile Brook at Southford Falls State Park (photographed April 2015; Oxford-Southbury border park)","titleEs":"Puente cubierto sobre Eight Mile Brook en el parque estatal Southford Falls (fotografía de abril de 2015; parque entre Oxford y Southbury)","file":"SouthfordFallsSP IMG 0955.jpg","credit":"Morrowlong","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Aerial view of Waterbury-Oxford Airport in Oxford (photograph uploaded November 2007)","titleEs":"Vista aérea del aeropuerto Waterbury-Oxford en Oxford (fotografía publicada en noviembre de 2007)","file":"Oxford Airport.JPG","credit":"Zook024","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // North Branford/Northford Commons location, original author and CC BY-SA license verified 2026-10-25.
 // Original files: https://commons.wikimedia.org/wiki/File:NorthBranfordCT_HowdLinsleyHouse.jpg ; https://commons.wikimedia.org/wiki/File:Northford_Congregational_Church_(1846).JPG ; https://commons.wikimedia.org/wiki/File:Aerial_view_of_Tilcon_Connecticut_quarry_and_Lake_Gaillard,_July_2019.JPG
 'north-branford': [
  {"title":"Howd-Linsley House in North Branford (photographed December 2018)","titleEs":"Casa Howd-Linsley en North Branford (fotografía de diciembre de 2018)","file":"NorthBranfordCT HowdLinsleyHouse.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Northford Community Church in Northford Center Historic District (photographed November 2013)","titleEs":"Iglesia comunitaria de Northford en el distrito histórico Northford Center (fotografía de noviembre de 2013)","file":"Northford Congregational Church (1846).JPG","credit":"Paperchaser29","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Aerial view of Lake Gaillard and Tilcon quarry in North Branford (photographed July 2019)","titleEs":"Vista aérea del lago Gaillard y la cantera Tilcon en North Branford (fotografía de julio de 2019)","file":"Aerial view of Tilcon Connecticut quarry and Lake Gaillard, July 2019.JPG","credit":"Pi.1415926535","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Middlebury location and licenses checked 2026-10-25 against Wikimedia Commons original file pages.
 // Sources: https://commons.wikimedia.org/wiki/File:Larkin_State_Park_Trail_cut,_Middlebury_CT.jpg ; https://commons.wikimedia.org/wiki/File:Quassy_Amusement_Park_-_48334606547.jpg ; https://commons.wikimedia.org/wiki/File:WoodenWarrior.jpg
 'middlebury': [
  {"title":"Larkin State Park Trail rock cut in Middlebury (photographed October 2023)","titleEs":"Trinchera rocosa del sendero Larkin State Park Trail en Middlebury (fotografía de octubre de 2023)","file":"Larkin State Park Trail cut, Middlebury CT.jpg","credit":"John Phelan (Faolin42)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Grand Carousel at Quassy Amusement Park in Middlebury (photographed July 2019)","titleEs":"Carrusel Grand Carousel del parque Quassy en Middlebury (fotografía de julio de 2019)","file":"Quassy Amusement Park - 48334606547.jpg","credit":"Roller Coaster Philosophy (Jeremy Thompson)","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0/"},
  {"title":"Wooden Warrior roller coaster at Quassy in Middlebury (photographed June 2025)","titleEs":"Montaña rusa Wooden Warrior en Quassy, Middlebury (fotografía de junio de 2025)","file":"WoodenWarrior.jpg","credit":"Elvisisalive95","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Waterbury Wikimedia Commons locations, authors, dates and CC BY-SA licenses checked 2026-10-25.
 // Original files: Waterbury City Hall.jpg; PalaceTheater-WaterburyCT-1.jpg; WATERBURY UNION STATION BUILDING.jpg.
 // Gallery crops are adaptations; keep photographer credit, original source and ShareAlike license visible.
 'waterbury': [
  {"title":"Waterbury City Hall on Grand Street (2019 photograph)","titleEs":"Ayuntamiento de Waterbury en Grand Street (fotografía de 2019)","file":"Waterbury City Hall.jpg","credit":"Farragutful","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Palace Theater in downtown Waterbury (2016 photograph)","titleEs":"Teatro Palace en el centro de Waterbury (fotografía de 2016)","file":"PalaceTheater-WaterburyCT-1.jpg","credit":"Koskenart","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Waterbury Union Station clock tower (2022 photograph)","titleEs":"Torre del reloj de Union Station en Waterbury (fotografía de 2022)","file":"WATERBURY UNION STATION BUILDING.jpg","credit":"TRexEditorNJ (Ted Shaffrey)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Woodbridge, Connecticut: Wikimedia Commons town identity and licenses checked 2026-10-25.
 // https://commons.wikimedia.org/wiki/File:Woodbridge-ct-1st-church-of-christ.jpg
 // https://commons.wikimedia.org/wiki/File:WoodbridgeCT_NewEnglandCementCompanyQuarry.jpg
 // https://commons.wikimedia.org/wiki/File:WoodbridgeCT_ChatfieldFarmstead_Barn.jpg
 // Historical capture dates; keep author, license, ShareAlike and crop attribution visible.
 'woodbridge': [
  {"title":"First Church of Christ on the Woodbridge Green (2008 photograph)","titleEs":"Primera Iglesia de Cristo en el centro de Woodbridge (fotografía de 2008)","file":"Woodbridge-ct-1st-church-of-christ.jpg","credit":"Staib","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Historic New England Cement Company Quarry in Woodbridge (2017 photograph)","titleEs":"Antigua cantera de New England Cement Company en Woodbridge (fotografía de 2017)","file":"WoodbridgeCT NewEnglandCementCompanyQuarry.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Chatfield Farmstead barn in Woodbridge (2017 photograph)","titleEs":"Granero de Chatfield Farmstead en Woodbridge (fotografía de 2017)","file":"WoodbridgeCT ChatfieldFarmstead Barn.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Southbury, Connecticut: Commons identity, author and CC license verified 2026-10-25.
 // https://commons.wikimedia.org/wiki/File:Southford_Falls_State_Park_-_Connecticut_-_4965616145.jpg
 // https://commons.wikimedia.org/wiki/File:SouthburyCT_HurleyRoadHD2.jpg
 // https://commons.wikimedia.org/wiki/File:SouthburyCT_RussianVillage_3.jpg
 // Captions identify original capture dates; preserve author, ShareAlike and crop notices.
 'southbury': [
  {"title":"Southford Falls State Park in Southford (2010 photograph)","titleEs":"Parque estatal Southford Falls en Southford (fotografía de 2010)","file":"Southford Falls State Park - Connecticut - 4965616145.jpg","credit":"Dougtone (Doug Kerr)","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
  {"title":"Hurley Road Historic District in Southbury (2016 photograph)","titleEs":"Distrito histórico Hurley Road en Southbury (fotografía de 2016)","file":"SouthburyCT HurleyRoadHD2.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Russian Village Historic District in Southbury (2016 photograph)","titleEs":"Distrito histórico Russian Village en Southbury (fotografía de 2016)","file":"SouthburyCT RussianVillage 3.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
 ],
 // Wallingford, CONNECTICUT Commons source, identity, author and license checked 2026-10-25.
 // https://commons.wikimedia.org/wiki/File:Town_Hall_of_Wallingford.jpg
 // https://commons.wikimedia.org/wiki/File:St_Paul%27s_Episcopal_Church_Wallingford.jpg
 // https://commons.wikimedia.org/wiki/File:Wallingford_station_from_northbound_platform,_December_2017.JPG
 // All captions identify historical capture dates; preserve credits and ShareAlike notices on rendered pages.
 'wallingford': [
  {"title":"Wallingford Town Hall on South Main Street (2012 photograph)","titleEs":"Ayuntamiento de Wallingford en South Main Street (fotografía de 2012)","file":"Town Hall of Wallingford.jpg","credit":"Nancysands1965","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"St. Paul's Episcopal Church in Wallingford (2021 photograph)","titleEs":"Iglesia episcopal de San Pablo en Wallingford (fotografía de 2021)","file":"St Paul's Episcopal Church Wallingford.jpg","credit":"Gloucester1692","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Wallingford Hartford Line station, northbound platform (2017 photograph)","titleEs":"Estación de Hartford Line en Wallingford, andén hacia el norte (fotografía de 2017)","file":"Wallingford station from northbound platform, December 2017.JPG","credit":"Pi.1415926535","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Meriden, Connecticut (not the namesake English village): Commons source and CC terms checked 2026-10-25.
 // https://commons.wikimedia.org/wiki/File:Castle_Craig_Meriden_CT_2.jpg
 // https://commons.wikimedia.org/wiki/File:The_Walking_Bridge_At_The_Hub_Park_In_Meriden_(149365613).jpeg
 // https://commons.wikimedia.org/wiki/File:Hubbard_Park_Festival_of_Silver_Lights_20181229_Big_Cat.jpg
 // Historical dates and cropping/attribution terms must remain visible in rendered bilingual pages.
 'meriden': [
  {"title":"Castle Craig above Meriden (2018 aerial photograph)","titleEs":"Castle Craig sobre Meriden (fotografía aérea de 2018)","file":"Castle Craig Meriden CT 2.jpg","credit":"Hallettx","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Pedestrian bridge at the downtown Hub park, Meriden (2016 photograph)","titleEs":"Puente peatonal en el parque Hub del centro de Meriden (fotografía de 2016)","file":"The Walking Bridge At The Hub Park In Meriden (149365613).jpeg","credit":"Mark Balcher","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/"},
  {"title":"Festival of Silver Lights display in Hubbard Park, Meriden (2018 photograph)","titleEs":"Iluminación del Festival of Silver Lights en Hubbard Park, Meriden (fotografía de 2018)","file":"Hubbard Park Festival of Silver Lights 20181229 Big Cat.jpg","credit":"Morrowlong","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // North Haven town identity, photographer, date and CC licenses verified 2026-10-25 at:
 // https://commons.wikimedia.org/wiki/File:St._Johns_Episcopal_Church,_North_Haven,_CT.jpg
 // https://commons.wikimedia.org/wiki/File:NorthHavenCT_RisingSunTavern.jpg
 // https://commons.wikimedia.org/wiki/File:NorthHavenCT_PinesBridgeHD_1.jpg
 // Captions give the image year; photos are not represented as current views.
 'north-haven': [
  {"title":"St. John's Episcopal Church, North Haven (2013 photograph)","titleEs":"Iglesia episcopal de San Juan, North Haven (fotografía de 2013)","file":"St. Johns Episcopal Church, North Haven, CT.jpg","credit":"Paperchaser29","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Former Rising Sun Tavern, North Haven (2018 photograph)","titleEs":"Antigua taberna Rising Sun, North Haven (fotografía de 2018)","file":"NorthHavenCT RisingSunTavern.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Pines Bridge Historic District, North Haven (2018 photograph)","titleEs":"Distrito histórico Pines Bridge, North Haven (fotografía de 2018)","file":"NorthHavenCT PinesBridgeHD 1.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Naugatuck Wikimedia Commons file pages, location, author and license checked 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:Naugatuck_Green,_Connecticut.jpg
 // https://commons.wikimedia.org/wiki/File:Congregational_Church,_Naugatuck,_Connecticut.jpg
 // https://commons.wikimedia.org/wiki/File:Naugatuck_Civil_War_Monument._On_the_Green..jpg
 // Historic images must not be treated as a live view; cropped display is disclosed on town pages.
 'naugatuck': [
  {"title":"Naugatuck Green (photographed September 2023)","titleEs":"Plaza municipal de Naugatuck (fotografía de septiembre de 2023)","file":"Naugatuck Green, Connecticut.jpg","credit":"Kenneth C. Zirkel","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Congregational Church in Naugatuck (photographed September 2023)","titleEs":"Iglesia congregacional de Naugatuck (fotografía de septiembre de 2023)","file":"Congregational Church, Naugatuck, Connecticut.jpg","credit":"Kenneth C. Zirkel","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Civil War monument on Naugatuck Green (historic view, September 2013)","titleEs":"Monumento de la Guerra Civil en la plaza de Naugatuck (vista histórica, septiembre de 2013)","file":"Naugatuck Civil War Monument. On the Green..jpg","credit":"Bill Hass","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Bethany Commons file pages, photographer credits, locations and licenses verified 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:Downs_Road,_Bethany,_Connecticut_(53834031755).jpg
 // https://commons.wikimedia.org/wiki/File:Lake_Watrous10-28-07.jpg
 // https://commons.wikimedia.org/wiki/File:WhittemoreSideTrailNaugatuckStateForestBethanyCT-MtLaurelPath.jpg
 // Older views are explicitly dated and do not represent current property or trail conditions.
 'bethany': [
  {"title":"Downs Road in Bethany (photographed July 2024)","titleEs":"Downs Road en Bethany (fotografía de julio de 2024)","file":"Downs Road, Bethany, Connecticut (53834031755).jpg","credit":"Ethan Long","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
  {"title":"Lake Watrous seen from the Regicides Trail near Bethany (historic view, October 2007)","titleEs":"Lago Watrous desde el sendero Regicides cerca de Bethany (vista histórica, octubre de 2007)","file":"Lake Watrous10-28-07.jpg","credit":"Tebersold","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Whittemore side trail in Naugatuck State Forest, Bethany (historic view, April 2010)","titleEs":"Sendero secundario Whittemore en Naugatuck State Forest, Bethany (vista histórica, abril de 2010)","file":"WhittemoreSideTrailNaugatuckStateForestBethanyCT-MtLaurelPath.jpg","credit":"Morrowlong","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Beacon Falls Wikimedia Commons location, photographer and licenses verified 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:BeaconFalls_DepotStreetBridge.jpg (Magicpiano, CC BY-SA 4.0, 2017)
 // https://commons.wikimedia.org/wiki/File:BeaconFallsCT_HomeWoolenCompany1.jpg (Magicpiano, CC BY-SA 4.0, 2017)
 // https://commons.wikimedia.org/wiki/File:Beacon_Falls_Station.jpg (Adam Moss, CC BY-SA 2.0, 2011)
 // These are dated historical views; the 2011 station photo does not show current Waterbury Branch service.
 'beacon-falls': [
  {"title":"Depot Street Bridge in Beacon Falls (photographed March 2017)","titleEs":"Puente de Depot Street en Beacon Falls (fotografía de marzo de 2017)","file":"BeaconFalls DepotStreetBridge.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Historic Home Woolen Company building in Beacon Falls (photographed March 2017)","titleEs":"Edificio histórico de Home Woolen Company en Beacon Falls (fotografía de marzo de 2017)","file":"BeaconFallsCT HomeWoolenCompany1.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Beacon Falls railroad station in July 2011 (historic view; check current service alerts)","titleEs":"Estación de tren de Beacon Falls en julio de 2011 (vista histórica; consulte los avisos del servicio actual)","file":"Beacon Falls Station.jpg","credit":"Adam Moss","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"}
 ],

 // Seymour Commons file descriptions, depicted locations, photographer and CC BY-SA 3.0 licenses checked 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:Seymour,_CT_-_Town_Hall_01.jpg
 // https://commons.wikimedia.org/wiki/File:Seymour,_CT_-_train_station_01.jpg
 // https://commons.wikimedia.org/wiki/File:Seymour,_CT_-_Bank_St_02.jpg
 // These 2012 photographs document historic scenes and must not be presented as current conditions.
 'seymour': [
  {"title":"Seymour Town Hall in the Downtown Seymour Historic District (photographed March 2012)","titleEs":"Ayuntamiento de Seymour en el distrito histórico del centro (fotografía de marzo de 2012)","file":"Seymour, CT - Town Hall 01.jpg","credit":"Joe Mabel","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Seymour railroad station seen from Kisson's Crossing (photographed March 2012)","titleEs":"Estación de tren de Seymour vista desde Kisson's Crossing (fotografía de marzo de 2012)","file":"Seymour, CT - train station 01.jpg","credit":"Joe Mabel","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Historic Bank Street storefront in downtown Seymour (photographed March 2012)","titleEs":"Fachada comercial histórica en Bank Street, centro de Seymour (fotografía de marzo de 2012)","file":"Seymour, CT - Bank St 02.jpg","credit":"Joe Mabel","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Derby Commons file pages and licenses checked 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:Naugatuck_River,_Derby,_CT,_USA.jpg
 // https://commons.wikimedia.org/wiki/File:City_Hall,_Derby_CT.jpg
 // https://commons.wikimedia.org/wiki/File:Derby_Osbornedale_house.jpg
 // Historical images do not represent current building conditions. Credit and license links must render on page.
 'derby': [
  {"title":"Naugatuck River from Derby Greenway (photographed November 2020)","titleEs":"Río Naugatuck desde Derby Greenway (fotografía de noviembre de 2020)","file":"Naugatuck River, Derby, CT, USA.jpg","credit":"Staib","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Derby City Hall (photographed May 2014)","titleEs":"Ayuntamiento de Derby (fotografía de mayo de 2014)","file":"City Hall, Derby CT.jpg","credit":"John Phelan","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Historic Osbornedale house in Derby (photographed July 2008)","titleEs":"Casa histórica de Osbornedale en Derby (fotografía de julio de 2008)","file":"Derby Osbornedale house.jpg","credit":"Polaron","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/"},
 ],
 // Ansonia-specific Commons images, locations, photographers and licenses checked 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:MainStreetAnsoniaCT.jpg
 // https://commons.wikimedia.org/wiki/File:Ansonia_Nature_and_Recreation_Center_-_building.jpg
 // https://commons.wikimedia.org/wiki/File:AnsoniaCT_PublicLibrary.jpg
 // Historical photographs (2010–2017) are not evidence of current property or visitor conditions.
 'ansonia': [
  {"title":"Main Street in Ansonia's historic downtown (photographed 2010)","titleEs":"Main Street en el centro histórico de Ansonia (fotografía de 2010)","file":"MainStreetAnsoniaCT.jpg","credit":"Jerry Dougherty","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5/"},
  {"title":"Ansonia Nature and Recreation Center visitor building (photographed July 2011)","titleEs":"Edificio de visitantes del Centro de Naturaleza y Recreación de Ansonia (fotografía de julio de 2011)","file":"Ansonia Nature and Recreation Center - building.jpg","credit":"Jllm06","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Ansonia Public Library historic building (photographed October 2017)","titleEs":"Edificio histórico de la Biblioteca Pública de Ansonia (fotografía de octubre de 2017)","file":"AnsoniaCT PublicLibrary.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Orange, Connecticut Commons files and reuse terms verified 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:Orange_CT_town_hall.jpg
 // https://commons.wikimedia.org/wiki/File:Pez_Visitor%27s_Center_208.JPG
 // https://commons.wikimedia.org/wiki/File:Orange_ct_congregational_church.jpg
 // Images date from 2007-2012; do not represent current facility conditions or visitor hours.
 'orange': [
  {"title":"Orange Town Hall exterior (photographed March 2009)","titleEs":"Exterior del ayuntamiento de Orange (fotografía de marzo de 2009)","file":"Orange CT town hall.jpg","credit":"Staib","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/"},
  {"title":"PEZ Visitor Center in Orange (photographed May 2012)","titleEs":"Centro de visitantes PEZ en Orange (fotografía de mayo de 2012)","file":"Pez Visitor's Center 208.JPG","credit":"Pedro Xing","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},
  {"title":"Orange Congregational Church in the historic center (photographed May 2007)","titleEs":"Iglesia congregacional de Orange en el centro histórico (fotografía de mayo de 2007)","file":"Orange ct congregational church.jpg","credit":"Staib","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5/"},
 ],
 // Madison Commons file identity, Madison location, creator and CC BY-SA licenses verified 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:Madison_Green,_Connecticut.JPG
 // https://commons.wikimedia.org/wiki/File:Hammonasset_Beach_State_Park.jpg
 // https://commons.wikimedia.org/wiki/File:Hammonasset_Beach_State_Park_-_foot_bridge.jpg
 'madison': [
  {"title":"Madison Green Historic District (photographed October 2012)","titleEs":"Distrito histórico Madison Green (fotografía de octubre de 2012)","file":"Madison Green, Connecticut.JPG","credit":"SveaA","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Meigs Point shoreline at Hammonasset Beach State Park (photographed August 2016)","titleEs":"Costa de Meigs Point en el Parque Estatal Hammonasset Beach (fotografía de agosto de 2016)","file":"Hammonasset Beach State Park.jpg","credit":"Karl Thomas Moore","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Footbridge over the eastern salt marsh at Hammonasset Beach State Park (photographed February 2017)","titleEs":"Puente peatonal sobre la marisma oriental del Parque Estatal Hammonasset Beach (fotografía de febrero de 2017)","file":"Hammonasset Beach State Park - foot bridge.jpg","credit":"Jllm06","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Guilford location, photographer and reuse license verified against Commons file pages 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:The_Guilford_Town_Green_in_Connecticut.jpg
 // https://commons.wikimedia.org/wiki/File:Green_Rectangle_Trail_passing_through_Rock_Cave_near_Moose_Hill_Road_in_Westwoods,_Guilford,_Connecticut.jpg
 // https://commons.wikimedia.org/wiki/File:GuilfordCT_DudleytownHD_2.jpg
 // Cropping and live image delivery still require rendered-page QA.
 'guilford': [
  {"title":"Guilford Town Green in the historic village center (photographed 2025)","titleEs":"Guilford Green en el centro histórico (fotografía de 2025)","file":"The Guilford Town Green in Connecticut.jpg","credit":"Fergo22","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Rock Cave along the Green Rectangle Trail in Westwoods Preserve (photographed 2015)","titleEs":"Rock Cave en el sendero Green Rectangle de Westwoods Preserve (fotografía de 2015)","file":"Green Rectangle Trail passing through Rock Cave near Moose Hill Road in Westwoods, Guilford, Connecticut.jpg","credit":"Morrowlong","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Dudleytown Historic District in Guilford (photographed 2018)","titleEs":"Distrito histórico de Dudleytown en Guilford (fotografía de 2018)","file":"GuilfordCT DudleytownHD 2.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Hamden image identity, location, author and license checked on Commons 2026-10-24:
 // https://commons.wikimedia.org/wiki/File:Hamden,_Connecticut_town_hall_and_sign.jpg
 // https://commons.wikimedia.org/wiki/File:Sleeping_Giant_State_Park,_Hamden,_Connecticut_(54512327437).jpg
 // https://commons.wikimedia.org/wiki/File:Farmington_Canal_Heritage_Trail_by_Whitney_Avenue,_Mount_Carmel,_Hamden,_CT_(53308793522).jpg
 'hamden': [
  {"title":"Hamden Memorial Town Hall and town sign (photographed 2020)","titleEs":"Ayuntamiento histórico y letrero de Hamden (fotografía de 2020)","file":"Hamden, Connecticut town hall and sign.jpg","credit":"Kenneth C. Zirkel","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Sleeping Giant State Park in Hamden (photographed 2024)","titleEs":"Sleeping Giant State Park en Hamden (fotografía de 2024)","file":"Sleeping Giant State Park, Hamden, Connecticut (54512327437).jpg","credit":"Ethan Long","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
  {"title":"Farmington Canal Heritage Trail near Whitney Avenue in Mount Carmel (photographed 2023)","titleEs":"Sendero Farmington Canal junto a Whitney Avenue en Mount Carmel (fotografía de 2023)","file":"Farmington Canal Heritage Trail by Whitney Avenue, Mount Carmel, Hamden, CT (53308793522).jpg","credit":"Ethan Long","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
 ],
 // East Haven Commons file identities and license credits checked 2026-10-24; credits also documented at https://www.ethosguides.com/g/east-haven-ct-travel-guide/photos . Live delivery not yet verified.
 'east-haven': [
  {"title":"Tidal marshes at Farm River State Park","titleEs":"Marismas de marea en Farm River State Park","file":"Marshes at Farm River State Park (54052819227).jpg","credit":"Ethan Long","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
  {"title":"Historic trolley at the Shore Line Trolley Museum (2008)","titleEs":"Tranvía histórico en el Shore Line Trolley Museum (2008)","file":"BERA Trolley Station EastHaven-CT.jpg","credit":"Versageek","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Old Stone Church near East Haven Town Green","titleEs":"Old Stone Church junto al centro histórico de East Haven","file":"EH Old Stone Church.jpg","credit":"Versageek","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Branford Wikimedia Commons location, creator and CC BY-SA 4.0 licenses verified 2026-10-23:
 // https://commons.wikimedia.org/wiki/File:Branford_Town_Green,_Connecticut.jpg
 // https://commons.wikimedia.org/wiki/File:Stony_creek_branford.jpg
 'branford': [
  {
    "title": "Branford Town Green and historic town center (photographed 2019)",
    "titleEs": "Branford Green y centro histórico (fotografía de 2019)",
    "file": "Branford Town Green, Connecticut.jpg",
    "credit": "Kenneth C. Zirkel",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    "title": "Stony Creek waterfront in Branford (photographed 2019)",
    "titleEs": "Costa de Stony Creek en Branford (fotografía de 2019)",
    "file": "Stony creek branford.jpg",
    "credit": "Andreas Faessler",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  }
],
 // Manchester Commons file pages, locations, creators and licenses checked 2026-10-23: https://commons.wikimedia.org/wiki/File:Main_Street,_Manchester_CT.jpg ; https://commons.wikimedia.org/wiki/File:Case_Pond_Manchester_Connecticut.jpg ; https://commons.wikimedia.org/wiki/File:Cheney_Rail_Trail_bridge_over_Bigelow_Brook,_Manchester_CT.jpg
 'manchester': [
  {
    "title": "Main Street Historic District in Manchester (photographed 2013)",
    "titleEs": "Distrito histórico de Main Street en Manchester (fotografía de 2013)",
    "file": "Main Street, Manchester CT.jpg",
    "credit": "John Phelan",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  {
    "title": "Case Pond in the Case Mountain Recreational Area (photographed 2020)",
    "titleEs": "Case Pond en el área recreativa Case Mountain (fotografía de 2020)",
    "file": "Case Pond Manchester Connecticut.jpg",
    "credit": "Morrowlong",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    "title": "Cheney Rail Trail bridge over Bigelow Brook (photographed 2023)",
    "titleEs": "Puente del sendero ferroviario Cheney sobre Bigelow Brook (fotografía de 2023)",
    "file": "Cheney Rail Trail bridge over Bigelow Brook, Manchester CT.jpg",
    "credit": "John Phelan",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  }
],
 // Glastonbury image subjects, authors and CC BY-SA 4.0 licenses verified on Wikimedia Commons file descriptions 2026-10-23.
 'glastonbury': [
  {
    "title": "First Church of Christ in Glastonbury (photographed 2018)",
    "titleEs": "First Church of Christ en Glastonbury (fotografía de 2018)",
    "file": "First Church of Christ, Glastonbury CT.jpg",
    "credit": "John Phelan",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    "title": "South Glastonbury Library in the historic district (photographed 2018)",
    "titleEs": "Biblioteca de South Glastonbury en el distrito histórico (fotografía de 2018)",
    "file": "GlastonburyCT SouthGlastonburyLibrary.jpg",
    "credit": "Magicpiano",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  }
],
 // Rocky Hill Commons file descriptions, locations, authors and CC BY-SA 3.0 reuse rights verified 2026-10-23. Images dated 2007, not current-service depictions.
 'rocky-hill': [
  {
    "title": "Dinosaur State Park exhibit dome (photographed 2007)",
    "titleEs": "Cúpula de exposiciones de Dinosaur State Park (fotografía de 2007)",
    "file": "Dinosaur State Park (Rocky Hill, CT) - dome.JPG",
    "credit": "Daderot",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  {
    "title": "Rocky Hill–Glastonbury Ferry (photographed 2007)",
    "titleEs": "Ferry entre Rocky Hill y Glastonbury (fotografía de 2007)",
    "file": "IMG 4136 Rocky Hill - Glastonbury Ferry.jpg",
    "credit": "Denimadept",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  }
],
 // Wethersfield photos, location, creators and CC licenses verified on Wikimedia Commons file pages 2026-10-23.
 'wethersfield':[{"title":"Main Street in historic Wethersfield","file":"Main Street, Wethersfield, Connecticut (54572267045).jpg","credit":"Ethan Long","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},{"title":"Historic Wethersfield Cove Warehouse","file":"Wethersfield Cove Warehouse (54571935481).jpg","credit":"Ethan Long","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"}],
 // Middletown photo locations, creators and CC BY-SA 3.0 licenses verified 2026-10-23 on Wikimedia Commons file pages.
 'middletown':[
  {"title":"Main Street Historic District in downtown Middletown","file":"Downtown Middletown, CT.jpg","credit":"Daniel Case","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Patricelli '92 Theater on the Wesleyan University campus","file":"Wesleyan University Middletown CT.jpg","credit":"Steadyjohn","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Canton locations, creators and CC BY-SA 4.0 licenses verified 2026-10-23 on Wikimedia Commons file description pages.
 'canton':[
  {"title":"Farmington River Trail bridge in Collinsville","file":"Farmington River Trail bridge over the Farmington River, Collinsville CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Canton Historical Museum in Collinsville","file":"Canton Historical Museum, Canton CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Cheshire Commons file identities, photographer, location and licenses rechecked 2026-10-24: https://commons.wikimedia.org/wiki/File:Farmington_Canal_Heritage_Trail,_West_Cheshire_CT.jpg ; https://commons.wikimedia.org/wiki/File:Farmington_canal_lock_12.jpg. Verify live delivery and displayed attribution before launch.
 'cheshire': [
   {
     "title": "Farmington Canal Heritage Trail in West Cheshire (photographed 2024)",
     "titleEs": "Sendero Farmington Canal Heritage Trail en West Cheshire (fotografía de 2024)",
     "file": "Farmington Canal Heritage Trail, West Cheshire CT.jpg",
     "credit": "John Phelan",
     "license": "CC BY 4.0",
     "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
   },
   {
     "title": "Historic Farmington Canal Lock 12 in Cheshire (photographed 2007)",
     "titleEs": "Esclusa histórica número 12 del canal Farmington en Cheshire (fotografía de 2007)",
     "file": "Farmington canal lock 12.jpg",
     "credit": "Staib",
     "license": "CC BY-SA 3.0",
     "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
   }
 ],
 // Milford photo identities, locations, creators and licenses verified against Commons file pages 2026-10-25.
 // https://commons.wikimedia.org/wiki/File:Milford_Green.jpg ; https://commons.wikimedia.org/wiki/File:Milford_point_on_housatonic_(28829150353).jpg ; https://commons.wikimedia.org/wiki/File:Silver_Sands_State_Park_(21029).jpg
 'milford': [
  {"title":"Milford Green (photographed October 2011)","titleEs":"Milford Green, plaza histórica de Milford (fotografía de octubre de 2011)","file":"Milford Green.jpg","credit":"Fadein","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},
  {"title":"Milford Point on the Housatonic River (photographed September 2016)","titleEs":"Milford Point junto al río Housatonic (fotografía de septiembre de 2016)","file":"Milford point on housatonic (28829150353).jpg","credit":"Russ (Russ Whitehurst / russimages)","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0/"},
  {"title":"Beach at Silver Sands State Park in Milford (photographed April 2017)","titleEs":"Playa del parque estatal Silver Sands en Milford (fotografía de abril de 2017)","file":"Silver Sands State Park (21029).jpg","credit":"Rhododendrites","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 'stonington':[
  {title:'Stonington Harbor Lighthouse',file:'Stonington Harbor Lighthouse 2007.jpg',credit:'Kenneth C. Zirkel',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
  {title:'Stonington Harbor Lighthouse, side view',file:'Stonington Harbor Lighthouse 2007 side view.jpg',credit:'Kenneth C. Zirkel',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
 ],
 'new-haven':[
  {title:'Five Mile Point Light at Lighthouse Point Park',titleEs:'Faro Five Mile Point en Lighthouse Point Park',file:'Five Mile Point Light, New Haven, Connecticut.jpg',credit:'Christian David',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
  {title:'Five Mile Point Light and New Haven Harbor',titleEs:'Faro Five Mile Point y puerto de New Haven',file:'Five Mile Point Light and the New Haven skyline, Connecticut.jpg',credit:'Christian David',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
  {title:'New Haven Green',titleEs:'Plaza New Haven Green',file:'New Haven Green (54106261478).jpg',credit:'ajay_suresh',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/'},
  {title:'Path on the New Haven Green',titleEs:'Sendero en la plaza New Haven Green',file:'Path on the New Haven Green, New Haven, Connecticut.jpg',credit:'Christian David',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
 ],

 // West Haven Commons location, photographer and licenses checked 2026-10-23: https://commons.wikimedia.org/wiki/File:Savin_Rock,_West_Haven,_CT,_USA.jpg ; https://commons.wikimedia.org/wiki/File:WestHavenAerial5.jpg. Both photos may be cropped by the page layout; preserve attribution and share-alike obligations.
 // Additional City Hall image verified 2026-10-27: https://commons.wikimedia.org/wiki/File:West_Haven_City_Hall_109.JPG (Pedro Xing, own work, CC0 1.0; photographed 2012-04-28).
 'west-haven': [
  {"title":"Savin Rock outcropping and beach in West Haven (photographed 2021)","titleEs":"Rocas y playa de Savin Rock en West Haven (fotografía de 2021)","file":"Savin Rock, West Haven, CT, USA.jpg","credit":"Staib","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Aerial view of the Bradley Point and Savin Rock shoreline (photographed 2007)","titleEs":"Vista aérea de la costa de Bradley Point y Savin Rock (fotografía de 2007)","file":"WestHavenAerial5.jpg","credit":"PostMan1107","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"West Haven City Hall on Main Street across from the Green (photographed April 2012)","titleEs":"Ayuntamiento de West Haven en Main Street frente a la plaza Green (fotografía de abril de 2012)","file":"West Haven City Hall 109.JPG","credit":"Pedro Xing","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},
 ],
 // Danbury: Wikimedia Commons file location, authorship and licenses checked 2026-10-29.
 // Sources: https://commons.wikimedia.org/wiki/File:Tarrywile_Mansion.jpg
 // https://commons.wikimedia.org/wiki/File:Danbury_Railroad_Museum.jpg
 // https://commons.wikimedia.org/wiki/File:Hearthstone_Castle_-_Danbury_Ct_-_2016-10-01_-_1.jpg
 // Photos are historical, not evidence of current building access; preserve attribution and crop/ShareAlike notices.
 'danbury': [
  {"title":"Tarrywile Mansion in Danbury (photographed September 2012)","titleEs":"Mansión Tarrywile en Danbury (fotografía de septiembre de 2012)","file":"Tarrywile Mansion.jpg","credit":"Carlnlisa","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Danbury Railway Museum in the former Union Station building (photographed December 2007)","titleEs":"Museo Ferroviario de Danbury en el antiguo edificio de Union Station (fotografía de diciembre de 2007)","file":"Danbury Railroad Museum.jpg","credit":"Daniel Case","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Historic Hearthstone Castle at Tarrywile Park in Danbury (photographed October 2016; no entry permitted)","titleEs":"Histórico castillo Hearthstone en Tarrywile Park, Danbury (fotografía de octubre de 2016; entrada prohibida)","file":"Hearthstone Castle - Danbury Ct - 2016-10-01 - 1.jpg","credit":"Dmadeo","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // New Fairfield: location, author and Commons reuse license checked 2026-10-29.
 // https://commons.wikimedia.org/wiki/File:Squantz_Pond_and_Candlewood_Lake_from_scenic_outlook_on_Pootatuck_State_Forest_Blue_Trail.jpg
 // https://commons.wikimedia.org/wiki/File:NewFairfieldCT_CosierMurphyHouse.jpg
 // https://commons.wikimedia.org/wiki/File:KnollcrestWindmill.jpg
 'new-fairfield': [
  {"title":"Squantz Pond and Candlewood Lake from the Pootatuck State Forest Blue Trail overlook (2016)","titleEs":"Squantz Pond y Candlewood Lake desde el mirador del sendero azul de Pootatuck State Forest (2016)","file":"Squantz Pond and Candlewood Lake from scenic outlook on Pootatuck State Forest Blue Trail.jpg","credit":"Morrowlong","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Historic Cosier-Murphy House in New Fairfield (2016)","titleEs":"Casa histórica Cosier-Murphy en New Fairfield (2016)","file":"NewFairfieldCT CosierMurphyHouse.jpg","credit":"Magicpiano","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Windmill in New Fairfield's Knollcrest area (2022)","titleEs":"Molino de viento en la zona de Knollcrest de New Fairfield (2022)","file":"KnollcrestWindmill.jpg","credit":"Mbdfar","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],

 // Weston: photo location, Commons attribution and license independently checked 2026-10-29.
 // https://commons.wikimedia.org/wiki/File:Saugatuck_Reservoir.jpg
 // https://commons.wikimedia.org/wiki/File:WestonCT_KettleCreekHD_4.jpg
 // https://commons.wikimedia.org/wiki/File:WestonCT_KettleCreekHD_3.jpg
 'weston': [
  {"title":"Aerial view of Saugatuck Reservoir in Weston (2020)","titleEs":"Vista aérea del embalse Saugatuck en Weston (2020)","file":"Saugatuck Reservoir.jpg","credit":"Benjamin Carter","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Kettle Creek Historic District in Weston (2016)","titleEs":"Distrito histórico Kettle Creek de Weston (2016)","file":"WestonCT KettleCreekHD 4.jpg","credit":"Magicpiano","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Another view of Kettle Creek Historic District in Weston (2016)","titleEs":"Otra vista del distrito histórico Kettle Creek de Weston (2016)","file":"WestonCT KettleCreekHD 3.jpg","credit":"Magicpiano","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],

 // New Canaan: Wikimedia Commons file identity, location, photographer and reuse license verified 2026-10-30.
 // https://commons.wikimedia.org/wiki/File:New_Canaan_Town_Hall.JPG
 // https://commons.wikimedia.org/wiki/File:Glasshouse-philip-johnson.jpg
 // https://commons.wikimedia.org/wiki/File:NewCanaanCT_NoyesHouse.jpg
 'new-canaan': [
  {"title":"New Canaan Town Hall (photographed 2009)","titleEs":"Ayuntamiento de New Canaan (fotografía de 2009)","file":"New Canaan Town Hall.JPG","credit":"Deutsch Fetisch","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Philip Johnson's Glass House in New Canaan (photographed 2009)","titleEs":"Glass House de Philip Johnson en New Canaan (fotografía de 2009)","file":"Glasshouse-philip-johnson.jpg","credit":"Staib","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Historic Noyes House in New Canaan (photographed 2016)","titleEs":"Casa histórica Noyes en New Canaan (fotografía de 2016)","file":"NewCanaanCT NoyesHouse.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],

 // Darien: Wikimedia Commons town identity, original author and reuse license checked 2026-10-30.
 // https://commons.wikimedia.org/wiki/File:Darien,_Connecticut_main_street.jpg
 // https://commons.wikimedia.org/wiki/File:Noroton_Heights_station,_November_2011.jpg
 // https://commons.wikimedia.org/wiki/File:DarienCT_DCAMeadowlands1.jpg
 'darien': [
  {"title":"Main Street in Darien (photographed 2010)","titleEs":"Calle principal de Darien (fotografía de 2010)","file":"Darien, Connecticut main street.jpg","credit":"Doug Kerr","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
  {"title":"Noroton Heights train station platform in Darien (photographed 2011)","titleEs":"Andén de la estación de tren Noroton Heights en Darien (fotografía de 2011)","file":"Noroton Heights station, November 2011.jpg","credit":"Adam Moss","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
  {"title":"Historic Meadowlands building in Darien (photographed 2016)","titleEs":"Edificio histórico Meadowlands de Darien (fotografía de 2016)","file":"DarienCT DCAMeadowlands1.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],

 // Ridgefield: Wikimedia Commons photo identity, original authors and reuse licenses checked 2026-10-30.
 // https://commons.wikimedia.org/wiki/File:Town_Hall_-_Ridgefield,_Connecticut.jpg
 // https://commons.wikimedia.org/wiki/File:Memorial_-_Ridgefield,_Connecticut.jpg
 // https://commons.wikimedia.org/wiki/File:RidgefieldCT_LewisJuneHouse.jpg
 'ridgefield': [
  {"title":"Ridgefield Town Hall (photographed 2010)","titleEs":"Ayuntamiento de Ridgefield (fotografía de 2010)","file":"Town Hall - Ridgefield, Connecticut.jpg","credit":"Doug Kerr","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
  {"title":"Memorial in Ridgefield (photographed 2010)","titleEs":"Monumento conmemorativo de Ridgefield (fotografía de 2010)","file":"Memorial - Ridgefield, Connecticut.jpg","credit":"Doug Kerr","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
  {"title":"Historic Lewis June House in Ridgefield (photographed 2014)","titleEs":"Casa histórica Lewis June en Ridgefield (fotografía de 2014)","file":"RidgefieldCT LewisJuneHouse.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],

 // Fairfield: Wikimedia Commons town location, authorship and licenses verified 2026-10-30.
 // https://commons.wikimedia.org/wiki/File:Penfield_Beach_II.jpg
 // https://commons.wikimedia.org/wiki/File:FairfieldCT_TownHall.jpg
 // https://commons.wikimedia.org/wiki/File:Connecticut_Audubon_Society_Center_at_Fairfield_1.jpg
 'fairfield': [
  {"title":"Penfield Beach in Fairfield in winter (photographed 2017)","titleEs":"Playa Penfield de Fairfield en invierno (fotografía de 2017)","file":"Penfield Beach II.jpg","credit":"Karl Thomas Moore","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Fairfield Town Hall in the historic district (photographed 2018)","titleEs":"Ayuntamiento de Fairfield en el distrito histórico (fotografía de 2018)","file":"FairfieldCT TownHall.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Connecticut Audubon Society Center at Fairfield (photographed 2017)","titleEs":"Centro de la Sociedad Audubon de Connecticut en Fairfield (fotografía de 2017)","file":"Connecticut Audubon Society Center at Fairfield 1.jpg","credit":"Jllm06","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],

 // Norwalk: Wikimedia Commons town location, author and reuse license verified 2026-10-30.
 // https://commons.wikimedia.org/wiki/File:Peck_ledge_lighthouse_during_a_beautiful_morning_in_Norwalk,_CT.jpg
 // https://commons.wikimedia.org/wiki/File:Norwalk_Maritime_Aquarium.jpg
 // https://commons.wikimedia.org/wiki/File:NorwalkCT_WallStreetHD2.jpg
 'norwalk': [
  {"title":"Peck Ledge Lighthouse in Norwalk Harbor (photographed 2023)","titleEs":"Faro Peck Ledge en el puerto de Norwalk (fotografía de 2023)","file":"Peck ledge lighthouse during a beautiful morning in Norwalk, CT.jpg","credit":"New England Lighthouses (Barry Mullin)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
  {"title":"Maritime Aquarium in Norwalk (photographed 2008)","titleEs":"Acuario Marítimo de Norwalk (fotografía de 2008)","file":"Norwalk Maritime Aquarium.jpg","credit":"Stilfehler (Wikivoyage Shared)","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
  {"title":"Wall Street Historic District in Norwalk (photographed 2016)","titleEs":"Distrito histórico de Wall Street en Norwalk (fotografía de 2016)","file":"NorwalkCT WallStreetHD2.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],

 // brookfield: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:Brookfield%2C_Connecticut_Town_Hall.jpg
 'brookfield': [
  {"title":"Brookfield Town Hall (2025)","titleEs":"Ayuntamiento de Brookfield (2025)","file":"Brookfield, Connecticut Town Hall.jpg","credit":"AirportExpert","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},
 ],
 // easton: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:Town_Hall%2C_Easton%2C_Connecticut.jpg
 'easton': [
  {"title":"Easton Town Hall (2010)","titleEs":"Ayuntamiento de Easton (2010)","file":"Town Hall, Easton, Connecticut.jpg","credit":"Doug Kerr","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
 ],
 // monroe: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:Town_Hall_Monroe_Connecticut.jpg
 'monroe': [
  {"title":"Monroe Town Hall (2017)","titleEs":"Ayuntamiento de Monroe (2017)","file":"Town Hall Monroe Connecticut.jpg","credit":"Michaelphayes","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // newtown: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:NewtownCT_BoroughHD_2.jpg
 'newtown': [
  {"title":"Newtown Borough Historic District (2016)","titleEs":"Distrito histórico de Newtown Borough (2016)","file":"NewtownCT BoroughHD 2.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // redding: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:Redding_CT_Historical_Plaque.jpg
 'redding': [
  {"title":"Historical plaque in Redding Center (2018)","titleEs":"Placa histórica de Redding Center (2018)","file":"Redding CT Historical Plaque.jpg","credit":"Aab254","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // shelton: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:SheltonCT_HuntingtonCenterHD1.jpg
 'shelton': [
  {"title":"Huntington Center Historic District, Shelton (2016)","titleEs":"Distrito histórico de Huntington Center, Shelton (2016)","file":"SheltonCT HuntingtonCenterHD1.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // sherman: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:OldTownHallShermanCT.jpg
 'sherman': [
  {"title":"Historic 1886 Sherman Town Hall (photographed 2011)","titleEs":"Ayuntamiento histórico de Sherman de 1886 (fotografía de 2011)","file":"OldTownHallShermanCT.jpg","credit":"Doug Kerr","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0/"},
 ],
 // stratford: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:StratfordCT_NathanielBBoothHouse.jpg
 'stratford': [
  {"title":"Historic Nathan B. Booth House, Stratford (2016)","titleEs":"Casa histórica Nathan B. Booth, Stratford (2016)","file":"StratfordCT NathanielBBoothHouse.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // trumbull: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:Beardsley_Morrissey_House_1800.jpg
 'trumbull': [
  {"title":"Historic Beardsley-Morrissey House on Main Street (2011)","titleEs":"Casa histórica Beardsley-Morrissey en Main Street (2011)","file":"Beardsley Morrissey House 1800.jpg","credit":"Tomticker5","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // westport: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:Wesport_Town_Hall%2C_Westport_CT.jpg
 'westport': [
  {"title":"Westport Town Hall on Myrtle Avenue (2016)","titleEs":"Ayuntamiento de Westport en Myrtle Avenue (2016)","file":"Wesport Town Hall, Westport CT.jpg","credit":"Jllm06","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // wilton: location, date, creator and reuse rights checked on Commons 2026-12-18.
 // https://commons.wikimedia.org/wiki/File:WiltonCTTownHallFront11112007.JPG
 'wilton': [
  {"title":"Wilton Town Hall (2007)","titleEs":"Ayuntamiento de Wilton (2007)","file":"WiltonCTTownHallFront11112007.JPG","credit":"Noroton","license":"Public domain (author release)","licenseUrl":"https://commons.wikimedia.org/wiki/File:WiltonCTTownHallFront11112007.JPG"},
 ],
 // berlin: Commons location, creator, date and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:KelseyHouse_BerlinCT.jpg
 'berlin': [
  {"title":"Ezekiel Kelsey House in Berlin (2006)","titleEs":"Casa Ezekiel Kelsey en Berlin (2006)","file":"KelseyHouse BerlinCT.jpg","credit":"Jerry Dougherty","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5/"},
 ],
 // lebanon: Commons location, creator, date and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:LebanonCT_TownHall.jpg
 'lebanon': [
  {"title":"Lebanon Town Hall (2016)","titleEs":"Ayuntamiento de Lebanon (2016)","file":"LebanonCT TownHall.jpg","credit":"Magicpiano","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Bloomfield: Commons location, creator, date and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:Oliver_Filley_House,_Bloomfield,_CT.jpg
 'bloomfield': [
  {"title":"Historic Oliver Filley House in Bloomfield (2020)","titleEs":"Casa histórica Oliver Filley en Bloomfield (2020)","file":"Oliver Filley House, Bloomfield, CT.jpg","credit":"Jessicalarkin","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // avon: Commons location, creator, date and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:Avon_High_School.JPG
 'avon': [
  {"title":"Avon High School main entrance (2010)","titleEs":"Entrada principal de Avon High School (2010)","file":"Avon High School.JPG","credit":"Sphilbrick","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // bristol: Commons location, creator, date and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:AmericanClockAndWatchMuseumBristolCT.jpg
 'bristol': [
  {"title":"American Clock and Watch Museum in Bristol (2008)","titleEs":"Museo Americano del Reloj en Bristol (2008)","file":"AmericanClockAndWatchMuseumBristolCT.jpg","credit":"Jerry Dougherty","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5/"},
 ],
 // Burlington: Commons location, author and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:Elton_Tavern,_Burlington_CT.jpg
 'burlington': [
  {"title":"Elton Tavern in Burlington (2018)","titleEs":"Taberna Elton en Burlington (2018)","file":"Elton Tavern, Burlington CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // East Granby: Commons location, creator, date and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:EastGranbyCT_Library.jpg
 'east-granby': [
  {"title":"East Granby Public Library (2016)","titleEs":"Biblioteca pública de East Granby (2016)","file":"EastGranbyCT Library.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:EastHartfordCT_MakensBemontHouse.jpg
 'east-hartford': [
  {"title":"Makens Bemont House in East Hartford (2011)","titleEs":"Casa Makens Bemont en East Hartford (2011)","file":"EastHartfordCT MakensBemontHouse.jpg","credit":"Jerry Dougherty","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5/"},
 ],
 // Commons location, date, creator and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:EastWindsorCT_ScanticRiver.jpg
 'east-windsor': [
  {"title":"Scantic River at the Melrose Road park access in East Windsor (2016)","titleEs":"Río Scantic junto al acceso al parque por Melrose Road en East Windsor (2016)","file":"EastWindsorCT ScanticRiver.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, creator, date and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:Enfield_High_School_Atrium.jpg
 'enfield': [
  {"title":"Enfield High School entrance and atrium (2016)","titleEs":"Entrada y atrio de Enfield High School (2016)","file":"Enfield High School Atrium.jpg","credit":"DOTArchive","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, creator, date and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:Farmington%2C_Connecticut.png
 'farmington': [
  {"title":"Aerial view of downtown Farmington (2020)","titleEs":"Vista aérea del centro de Farmington (2020)","file":"Farmington, Connecticut.png","credit":"Spongetastic69","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, creator, date and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:WindsorLocksCT_EnfieldCanalAtElmStreet.jpg
 'windsor-locks': [
  {"title":"Enfield Canal at Elm Street in Windsor Locks (2016)","titleEs":"Canal de Enfield junto a Elm Street en Windsor Locks (2016)","file":"WindsorLocksCT EnfieldCanalAtElmStreet.jpg","credit":"Magicpiano","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:JudahHolcombHouseGranbyCT.jpg
 'granby': [
  {"title":"Judah Holcomb House in Granby (2005)","titleEs":"Casa Judah Holcomb en Granby (2005)","file":"JudahHolcombHouseGranbyCT.jpg","credit":"Jerry Dougherty","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5/"},
 ],
 // Commons location, date, creator and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:First_Church_of_Hartland,_East_Hartland_CT.jpg
 'hartland': [
  {"title":"First Church of Hartland in East Hartland (2023)","titleEs":"Primera iglesia de Hartland en East Hartland (2023)","file":"First Church of Hartland, East Hartland CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:Connecticut_State_Capitol_north_side.jpg
 'hartford': [
  {"title":"Connecticut State Capitol facing Bushnell Park (2004)","titleEs":"Capitolio de Connecticut frente al parque Bushnell (2004)","file":"Connecticut State Capitol north side.jpg","credit":"T.S. Custadio (ToddC4176)","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:City_Hall%2C_New_Britain_CT.jpg
 'new-britain': [
  {"title":"New Britain City Hall in the historic City Hall-Monument District (2013)","titleEs":"Ayuntamiento de New Britain en el distrito histórico City Hall-Monument (2013)","file":"City Hall, New Britain CT.jpg","credit":"John Phelan","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:Main_Street%2C_Newington_CT.jpg
 'newington': [
  {"title":"Main Street in Newington (2014)","titleEs":"Calle Main Street en Newington (2014)","file":"Main Street, Newington CT.jpg","credit":"John Phelan","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-21.
 // https://commons.wikimedia.org/wiki/File:Town_Hall%2C_New_Hartford_CT.jpg
 'new-hartford': [
  {"title":"New Hartford Town Hall (2023)","titleEs":"Ayuntamiento de New Hartford (2023)","file":"Town Hall, New Hartford CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Town_Hall%2C_Plainfield_CT.jpg
 'plainfield': [
  {"title":"Plainfield Town Hall (2023)","titleEs":"Ayuntamiento de Plainfield (2023)","file":"Town Hall, Plainfield CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Town_Hall%2C_Bolton_CT.jpg
 'bolton': [
  {"title":"Bolton Town Hall (2024)","titleEs":"Ayuntamiento de Bolton (2024)","file":"Town Hall, Bolton CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Town_Hall%2C_Franklin_CT.JPG
 'franklin': [
  {"title":"Franklin Town Hall (2013)","titleEs":"Ayuntamiento de Franklin (2013)","file":"Town Hall, Franklin CT.JPG","credit":"John Phelan","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Downtown_Plainville%2C_Connecticut.jpg
 'plainville': [
  {"title":"Downtown Plainville (2020)","titleEs":"Centro de Plainville (2020)","file":"Downtown Plainville, Connecticut.jpg","credit":"Kenneth C. Zirkel","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Farmington_Canal_Heritage_Trail_sign%2C_Southington_CT.jpg
 'southington': [
  {"title":"Farmington Canal Heritage Trail sign in Southington (2024)","titleEs":"Letrero del sendero Farmington Canal Heritage Trail en Southington (2024)","file":"Farmington Canal Heritage Trail sign, Southington CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Simsbury_Public_Library%2C_Simsbury_CT.jpg
 'simsbury': [
  {"title":"Simsbury Public Library (2024)","titleEs":"Biblioteca pública de Simsbury (2024)","file":"Simsbury Public Library, Simsbury CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Kent_Memorial_Library%2C_Suffield_CT.jpg
 'suffield': [
  {"title":"Kent Memorial Library in Suffield (2024)","titleEs":"Biblioteca Kent Memorial en Suffield (2024)","file":"Kent Memorial Library, Suffield CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Wood_Memorial_Library_And_Museum%2C_South_Windsor_CT.jpg
 'south-windsor': [
  {"title":"Wood Memorial Library and Museum (2024)","titleEs":"Biblioteca y museo Wood Memorial (2024)","file":"Wood Memorial Library And Museum, South Windsor CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Windsor_Town_Hall%2C_Windsor_CT.jpg
 'windsor': [
  {"title":"Windsor Town Hall (2013)","titleEs":"Ayuntamiento de Windsor (2013)","file":"Windsor Town Hall, Windsor CT.jpg","credit":"John Phelan","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Little_Free_Library_on_South_Highland_Street%2C_West_Hartford_CT.jpg
 'west-hartford': [
  {"title":"Little Free Library on South Highland Street (2024)","titleEs":"Pequeña biblioteca comunitaria en South Highland Street (2024)","file":"Little Free Library on South Highland Street, West Hartford CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Town_Hall%2C_Marlborough_CT.jpg
 'marlborough': [
  {"title":"Marlborough Town Hall (2017)","titleEs":"Ayuntamiento de Marlborough (2017)","file":"Town Hall, Marlborough CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Town_Hall%2C_Woodbury_CT.jpg
 'woodbury': [
  {"title":"Woodbury Town Hall (2024)","titleEs":"Ayuntamiento de Woodbury (2024)","file":"Town Hall, Woodbury CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Main_Street%2C_Torrington_CT.jpg
 'torrington': [
  {"title":"Main Street in Torrington (2024)","titleEs":"Main Street en Torrington (2024)","file":"Main Street, Torrington CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:LitchfieldCT_DavidWelchHouse.jpg
 'litchfield': [
  {"title":"David Welch House in Milton, Litchfield (2019)","titleEs":"Casa David Welch en Milton, Litchfield (2019)","file":"LitchfieldCT DavidWelchHouse.jpg","credit":"Magicpiano","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:CT_Route_222%2C_Harwinton_CT.jpg
 'harwinton': [
  {"title":"Connecticut Route 222 in Harwinton (2024)","titleEs":"Ruta 222 de Connecticut en Harwinton (2024)","file":"CT Route 222, Harwinton CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Main_Street%2C_Thomaston_CT.jpg
 'thomaston': [
  {"title":"Main Street in Thomaston (2024)","titleEs":"Main Street en Thomaston (2024)","file":"Main Street, Thomaston CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Kent%2C_CT_-_Kent_Community_House_01.jpg
 'kent': [
  {"title":"Kent Community House (March 2012)","titleEs":"Centro comunitario de Kent (marzo de 2012)","file":"Kent, CT - Kent Community House 01.jpg","credit":"Joe Mabel","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Main_Street%2C_Cromwell_CT.jpg
 'cromwell': [
  {"title":"Main Street in Cromwell (2023)","titleEs":"Main Street en Cromwell (2023)","file":"Main Street, Cromwell CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Former_Sterling_Town_Hall%2C_Oneco_CT.jpg
 'sterling': [
  {"title":"Former Sterling Town Hall in Oneco (2024)","titleEs":"Antiguo ayuntamiento de Sterling en Oneco (2024)","file":"Former Sterling Town Hall, Oneco CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:City_Hall%2C_Norwich_CT.jpg
 'norwich': [
  {"title":"Norwich City Hall (2014)","titleEs":"Ayuntamiento de Norwich (2014)","file":"City Hall, Norwich CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Groton_Town_Hall%2C_Poquonock_Bridge_CT.jpg
 'groton': [
  {"title":"Groton Town Hall in Poquonock Bridge (2017)","titleEs":"Ayuntamiento de Groton en Poquonock Bridge (2017)","file":"Groton Town Hall, Poquonock Bridge CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:CornwallCT_CreamHillAgriculturalSchool1.jpg
 'cornwall': [
  {"title":"Historic Cream Hill Agricultural School in Cornwall (2016)","titleEs":"Escuela agrícola histórica Cream Hill en Cornwall (2016)","file":"CornwallCT CreamHillAgriculturalSchool1.jpg","credit":"Magicpiano","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Main_Street%2C_Hebron_CT.jpg
 'hebron': [
  {"title":"Main Street in Hebron (2024)","titleEs":"Main Street en Hebron (2024)","file":"Main Street, Hebron CT.jpg","credit":"John Phelan","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Goshen%2C_CT.jpg
 'goshen': [
  {"title":"Goshen village sign (June 2025)","titleEs":"Letrero de Goshen (junio de 2025)","file":"Goshen, CT.jpg","credit":"CTsignhunt","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/"},
 ],
 // Commons location, date, creator and license checked 2026-12-22.
 // https://commons.wikimedia.org/wiki/File:Main_Street%2C_North_Canaan_CT.jpg
 'north-canaan': [
  {"title":"Main Street in North Canaan (September 2023)","titleEs":"Main Street en North Canaan (septiembre de 2023)","file":"Main Street, North Canaan CT.jpg","credit":"John Phelan","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"},
 ],
};
