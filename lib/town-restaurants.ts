// Curated, manually verified restaurant data. No paid API or runtime scraping.
// Add only businesses whose town, name and source have been checked.
// Review scores are optional snapshots: always include source and checkedOn if used.
export type TownRestaurant = {
 name:string;
 address?:string;
 cuisine?:string;
 cuisineEs?:string;
 website?:string;
 sourceUrl:string;
 rating?:number;
 reviewCount?:number;
 checkedOn:string;
};
export const townRestaurants:Record<string,TownRestaurant[]> = {
 // December 2026. CTvisit restaurant records paired with business pages.
 // Address is shown only for street matches. Sherman uses its own operator page.
 'sherman': [
  {"name": "American Pie Company", "cuisine": "Bakery and restaurant at the junction of Routes 37 and 39", "cuisineEs": "Panadería y restaurante en el cruce de las rutas 37 y 39", "sourceUrl": "https://www.americanpiecompany.com/home.html", "checkedOn": "2026-12-17"},
 ],
 'berlin': [
  {"name": "Sliders Grill & Bar (Berlin)", "sourceUrl": "https://ctvisit.com/listings/sliders-grill-bar-berlin", "website": "https://www.sliderssportsbar.com", "checkedOn": "2026-12-17"},
  {"name": "Blue Lobster Seafood", "address": "376 Berlin Turnpike", "sourceUrl": "https://ctvisit.com/listings/blue-lobster-seafood", "website": "https://bluelobsterseafood.com/", "checkedOn": "2026-12-17"},
 ],
 'bloomfield': [
  {"name": "Naatiya", "address": "8 Mountain Ave.", "sourceUrl": "https://ctvisit.com/listings/naatiya", "website": "https://www.naatiyarestaurant.com", "checkedOn": "2026-12-17"},
  {"name": "Republic Gastropub", "address": "39 Jerome Ave.", "sourceUrl": "https://ctvisit.com/listings/republic", "website": "https://republicct.com/republic-in-bloomfield/", "checkedOn": "2026-12-17"},
  {"name": "Ginza Japanese Cuisine (Bloomfield)", "sourceUrl": "https://ctvisit.com/listings/ginza-japanese-cuisine", "website": "https://www.ginzabf.com/", "checkedOn": "2026-12-17"},
  {"name": "Carbone's Kitchen", "address": "6 Wintonbury Mall", "sourceUrl": "https://ctvisit.com/listings/carbones-kitchen", "website": "https://carboneskitchen.com/", "checkedOn": "2026-12-17"},
 ],
 'bristol': [
  {"name": "Pure Foods", "sourceUrl": "https://ctvisit.com/listings/pure-foods-0", "website": "https://www.purefoodsbristol.com", "checkedOn": "2026-12-17"},
  {"name": "Latin Cravings", "address": "375 N Main Street", "sourceUrl": "https://ctvisit.com/listings/latin-cravings", "website": "https://latincravings.restaurants-us.com", "checkedOn": "2026-12-17"},
 ],
 'east-granby': [
  {"name": "J & G Restaurant", "sourceUrl": "https://ctvisit.com/listings/j-g-restaurant", "website": "https://jgrestaurant.com/", "checkedOn": "2026-12-17"},
 ],
 'east-hartford': [
  {"name": "Mickey's Oceanic Grill", "address": "119 Pitkin St.", "sourceUrl": "https://ctvisit.com/listings/mickeys-oceanic-grill", "website": "https://www.mickeysoceanicgrill.com/", "checkedOn": "2026-12-17"},
  {"name": "Triple A Diner", "address": "1209 Main St.", "sourceUrl": "https://ctvisit.com/listings/triple-diner-restaurant", "website": "https://www.tripleadiner.com/", "checkedOn": "2026-12-17"},
  {"name": "Al Fresco's", "address": "1111 Burnside Ave.", "sourceUrl": "https://ctvisit.com/listings/al-frescos", "website": "https://www.alfrescosrestaurant.com", "checkedOn": "2026-12-17"},
  {"name": "Margarita's Mexican", "sourceUrl": "https://ctvisit.com/listings/margaritas-mexican", "website": "https://www.margs.com", "checkedOn": "2026-12-17"},
 ],
 'east-windsor': [
  {"name": "Maine Fish Market", "address": "60 Bridge St.", "sourceUrl": "https://ctvisit.com/listings/maine-fish-market", "website": "https://www.mainefishmarket.com", "checkedOn": "2026-12-17"},
  {"name": "Sofia's Restaurant", "address": "136 Prospect Hill Rd.", "sourceUrl": "https://ctvisit.com/listings/sofias-restaurant", "website": "https://www.sofiasrestaurantct.com/", "checkedOn": "2026-12-17"},
 ],
 'enfield': [
  {"name": "Red Robin Gourmet Burgers (Enfield)", "sourceUrl": "https://ctvisit.com/listings/red-robin-gourmet-burgers", "website": "https://locations.redrobin.com/ct/enfield/173/", "checkedOn": "2026-12-17"},
  {"name": "Acapulcos", "address": "61 Palomba Dr.", "sourceUrl": "https://ctvisit.com/listings/acapulcos", "website": "https://acapulcos.net/mexican-restaurant-locations/enfield-ct/", "checkedOn": "2026-12-17"},
  {"name": "Country Diner", "address": "111 Hazard Ave.", "sourceUrl": "https://ctvisit.com/listings/country-diner", "website": "https://www.thecountrydiner.com", "checkedOn": "2026-12-17"},
 ],
 'granby': [
  {"name": "Cambridge House Brew Pub", "address": "357 Salmon Brook St.", "sourceUrl": "https://ctvisit.com/listings/cambridge-house-brew-pub", "website": "https://cambridge-house-brew-pub.goto-restaurants.com/", "checkedOn": "2026-12-17"},
  {"name": "At The Barn", "sourceUrl": "https://ctvisit.com/listings/barn", "website": "https://www.atthebarngranby.com/", "checkedOn": "2026-12-17"},
  {"name": "La Figata", "address": "9 Bank St.", "sourceUrl": "https://ctvisit.com/listings/la-figata", "website": "https://www.lafigata.com/", "checkedOn": "2026-12-17"},
  {"name": "New England Pizza & Restaurant", "address": "518 Salmon Brook St.", "sourceUrl": "https://ctvisit.com/listings/new-england-pizza-restaurant", "website": "https://www.nepizzagranby.com", "checkedOn": "2026-12-17"},
 ],
 'hartford': [
  {"name": "Herb N' Kitchen Hartford", "address": "DoubleTree by Hilton Hartford Downtown, 315 Trumbull Street", "sourceUrl": "https://ctvisit.com/listings/herb-n-kitchen-hartford", "website": "https://www.hilton.com/en/hotels/hfdctdt-doubletree-hartford-downtown/dining/", "checkedOn": "2026-12-17"},
 ],
 'marlborough': [
  {"name": "Zina's Cucina", "address": "17 North Main St.", "sourceUrl": "https://ctvisit.com/listings/zinas-cucina", "website": "https://www.zinascucina.com/", "checkedOn": "2026-12-17"},
  {"name": "Sadler's Ordinary", "address": "61 North Main St.", "sourceUrl": "https://ctvisit.com/listings/sadlers-ordinary", "website": "https://www.eatatsadlers.com", "checkedOn": "2026-12-17"},
  {"name": "Marlborough Bakery and Cafe", "sourceUrl": "https://ctvisit.com/listings/marlborough-bakery-and-cafe", "website": "https://marlboroughbakeryandcafe.com/", "checkedOn": "2026-12-17"},
  {"name": "Three Fellas Pizza", "sourceUrl": "https://ctvisit.com/listings/three-fellas-pizza", "website": "https://threefellaspizza.com/", "checkedOn": "2026-12-17"},
  {"name": "The Marlborough Tavern", "sourceUrl": "https://ctvisit.com/listings/marlborough-tavern", "website": "https://marlboroughtavernct.com/", "checkedOn": "2026-12-17"},
 ],
 'new-britain': [
  {"name": "Riley's Hot Dog & Burger Gourmet", "sourceUrl": "https://ctvisit.com/listings/rileys-hot-dog-burger-gourmet", "website": "https://www.rileysgourmet.com/", "checkedOn": "2026-12-17"},
  {"name": "Roma Sports Bar & Grill", "address": "382 Allen St.", "sourceUrl": "https://ctvisit.com/listings/roma-restaurant-0", "website": "https://www.romanewbritain.com", "checkedOn": "2026-12-17"},
  {"name": "East Side Restaurant", "address": "131 Dwight St.", "sourceUrl": "https://ctvisit.com/listings/east-side-restaurant", "website": "https://www.eastsiderestaurant.com", "checkedOn": "2026-12-17"},
 ],
 'newington': [
  {"name": "Ming Palace", "address": "3083 Berlin Tpke.", "sourceUrl": "https://ctvisit.com/listings/ming-palace", "website": "https://www.mingpalace.net/", "checkedOn": "2026-12-17"},
  {"name": "Haven Hot Chicken - Newington", "address": "12 Fenn Road", "sourceUrl": "https://ctvisit.com/listings/haven-hot-chicken-newington", "website": "https://www.havenhotchicken.com/newington-ct", "checkedOn": "2026-12-17"},
 ],
 'plainville': [
  {"name": "Pagliacci's Restaurant", "sourceUrl": "https://ctvisit.com/listings/pagliaccis-restaurant", "website": "https://www.pagliaccisrestaurant.net/", "checkedOn": "2026-12-17"},
  {"name": "Sliders Grill & Bar (Plainville)", "sourceUrl": "https://ctvisit.com/listings/sliders-grill-bar-1", "website": "https://www.sliderssportsbar.com", "checkedOn": "2026-12-17"},
  {"name": "First and Last Tavern (Plainville)", "address": "32 Cooke St.", "sourceUrl": "https://ctvisit.com/listings/first-and-last-tavern-1", "website": "https://www.plainville.firstandlasttavern.com/", "checkedOn": "2026-12-17"},
 ],
 'south-windsor': [
  {"name": "Mill on the River", "address": "989 Ellington Rd., Rt. 30", "sourceUrl": "https://ctvisit.com/listings/mill-river", "website": "https://www.themillontheriver.com", "checkedOn": "2026-12-17"},
  {"name": "Hong Kong House", "address": "869 Sullivan Ave.", "sourceUrl": "https://ctvisit.com/listings/hong-kong-house", "website": "https://hongkonghousetogo.com/", "checkedOn": "2026-12-17"},
  {"name": "Sakura Garden", "sourceUrl": "https://ctvisit.com/listings/sakura-garden", "website": "https://www.sakuragardenct.com", "checkedOn": "2026-12-17"},
  {"name": "Red Cabin", "address": "976 Sullivan Ave.", "sourceUrl": "https://ctvisit.com/listings/red-cabin", "website": "https://www.theredcabin.com", "checkedOn": "2026-12-17"},
 ],
 'southington': [
  {"name": "3Cs Tavern", "address": "75 Center St.", "sourceUrl": "https://ctvisit.com/listings/3cs-tavern", "website": "https://www.elsombreroct.com/", "checkedOn": "2026-12-17"},
  {"name": "110 Grill - Southington", "address": "99 Executive Blvd", "sourceUrl": "https://ctvisit.com/listings/110-grill-southington", "website": "https://www.110grill.com/southington-ct", "checkedOn": "2026-12-17"},
  {"name": "Cava Restaurant", "address": "1615 West St.", "sourceUrl": "https://ctvisit.com/listings/cava-restaurant", "website": "https://www.cavact.com", "checkedOn": "2026-12-17"},
 ],
 'suffield': [
  {"name": "Tosca", "address": "68 Bridge St.", "sourceUrl": "https://ctvisit.com/listings/tosca", "website": "https://www.toscasuffield.com", "checkedOn": "2026-12-17"},
  {"name": "Francesco's Restaurant", "address": "43 Mountain Rd.", "sourceUrl": "https://ctvisit.com/listings/francescos-restaurant", "website": "https://www.francescos-suffield.com/", "checkedOn": "2026-12-17"},
  {"name": "Zantos of Suffield", "address": "140 Mountain Rd.", "sourceUrl": "https://ctvisit.com/listings/zantos-suffield", "website": "https://www.zantosuffield.com", "checkedOn": "2026-12-17"},
 ],
 'west-hartford': [
  {"name": "Restaurant Bricco", "address": "78 LaSalle Rd.", "sourceUrl": "https://ctvisit.com/listings/restaurant-bricco", "website": "https://billygrant.com/restaurant-bricco/", "checkedOn": "2026-12-17"},
  {"name": "Taste of India", "sourceUrl": "https://ctvisit.com/listings/taste-india", "website": "https://www.tasteofindiawh.com", "checkedOn": "2026-12-17"},
  {"name": "Bombay Olive", "address": "450 South Main St.", "sourceUrl": "https://ctvisit.com/listings/bombay-olive", "website": "https://www.bombayolive.com", "checkedOn": "2026-12-17"},
 ],
 'windsor': [
  {"name": "Yosi Kitchen", "sourceUrl": "https://ctvisit.com/listings/yosi-kitchen", "website": "https://www.yosikitchen.com", "checkedOn": "2026-12-17"},
  {"name": "Tunxis Grill & Pizzeria", "address": "3 Tunxis St.", "sourceUrl": "https://ctvisit.com/listings/tunxis-grill-pizzeria", "website": "https://www.tunxisgrill.com", "checkedOn": "2026-12-17"},
 ],
 'windsor-locks': [
  {"name": "Izumi Japanese Steak House & Sushi Bar", "address": "25 Ella Grasso Tpke.", "sourceUrl": "https://ctvisit.com/listings/izumi-japanese-steak-house-sushi-bar", "website": "https://www.izumicuisine.com", "checkedOn": "2026-12-17"},
  {"name": "Skyline Restaurant", "address": "106 Ella Grasso Tpke.", "sourceUrl": "https://ctvisit.com/listings/skyline-restaurant", "website": "https://www.skylinerestaurantct.com", "checkedOn": "2026-12-17"},
  {"name": "Shade Bar & Grill", "address": "16 Ella Grasso Tpke.", "sourceUrl": "https://ctvisit.com/listings/shade-bar-grill", "website": "https://shadebarandgrillwindsor.com/", "checkedOn": "2026-12-17"},
 ],
 'kent': [
  {"name": "The Bull's Bridge Inn", "address": "333 Kent Rd.", "sourceUrl": "https://ctvisit.com/listings/bulls-bridge-inn", "website": "https://www.bullsbridge.com/", "checkedOn": "2026-12-17"},
  {"name": "Swyft", "sourceUrl": "https://ctvisit.com/listings/swyft", "website": "https://orehillandswyft.com/swyft/", "checkedOn": "2026-12-17"},
 ],
 'new-hartford': [
  {"name": "New Hartford Diner", "sourceUrl": "https://ctvisit.com/listings/new-hartford-diner", "website": "https://newhartforddiner.com/menu-item/408/", "checkedOn": "2026-12-17"},
  {"name": "Bamboo Asian Cuisine", "address": "141 Main St.", "sourceUrl": "https://ctvisit.com/listings/bamboo-asian-restaurant", "website": "https://bambooasianct.com/", "checkedOn": "2026-12-17"},
 ],
 'warren': [
  {"name": "Hopkins Inn Restaurant", "address": "22 Hopkins Rd.", "sourceUrl": "https://ctvisit.com/listings/hopkins-inn-restaurant", "website": "https://www.thehopkinsinn.com/", "checkedOn": "2026-12-17"},
 ],
 'washington': [
  {"name": "Community Table", "address": "223 Litchfield Tpke., Route 202", "sourceUrl": "https://ctvisit.com/listings/community-table", "website": "https://www.communitytablect.com/", "checkedOn": "2026-12-17"},
  {"name": "Marty's Cafe", "sourceUrl": "https://ctvisit.com/listings/martys-cafe", "website": "https://www.seeyouatmartys.com/", "checkedOn": "2026-12-17"},
 ],
 'woodbury': [
  {"name": "John's Cafe", "address": "693 Main St. South", "sourceUrl": "https://ctvisit.com/listings/johns-cafe", "website": "https://johnscafe.com/", "checkedOn": "2026-12-17"},
 ],
 'cromwell': [
  {"name": "Cromwell Diner", "address": "135 Berlin Rd.", "sourceUrl": "https://ctvisit.com/listings/cromwell-diner", "website": "https://www.cromwelldiner.com", "checkedOn": "2026-12-17"},
  {"name": "Cafe Fiore Cromwell", "address": "134 Berlin Rd.", "sourceUrl": "https://ctvisit.com/listings/fiorecromwell", "website": "https://cafefiorecromwell.com/", "checkedOn": "2026-12-17"},
 ],
 'durham': [
  {"name": "The Whole Enchilada - Durham", "address": "370 Main St", "sourceUrl": "https://ctvisit.com/listings/whole-enchilada-2", "website": "https://the-whole-enchilada.com/", "checkedOn": "2026-12-17"},
  {"name": "Cozy Corner Restaurant and Pizza", "address": "5 New Haven Rd.", "sourceUrl": "https://ctvisit.com/listings/cozy-corner-restaurant-and-pizza", "website": "https://cozycornerdurham.com/", "checkedOn": "2026-12-17"},
  {"name": "Carmine's Restaurant", "address": "16 Main St. #102", "sourceUrl": "https://ctvisit.com/listings/carmines-restaurant", "website": "https://carminespizzadurham.com", "checkedOn": "2026-12-17"},
 ],
 'east-haddam': [
  {"name": "Gelston House", "address": "8 Main St.", "sourceUrl": "https://ctvisit.com/listings/gelston-house", "website": "https://www.thegelstonhouse.com/", "checkedOn": "2026-12-17"},
  {"name": "Two Wrasslin' Cats Coffee House", "address": "374 Town St.", "sourceUrl": "https://ctvisit.com/listings/two-wrasslin-cats-coffee-house", "website": "https://twowrasslincats.com/", "checkedOn": "2026-12-17"},
  {"name": "On the Rocks Restaurant", "sourceUrl": "https://ctvisit.com/listings/rocks-restaurant", "website": "https://www.foxhopyard.com/dining/", "checkedOn": "2026-12-17"},
 ],
 'east-hampton': [
  {"name": "Loco Perro", "address": "191 E. High St.", "sourceUrl": "https://ctvisit.com/listings/loco-perro", "website": "https://www.locoperro.com", "checkedOn": "2026-12-17"},
 ],
 'essex': [
  {"name": "Privateers Pizza & Provisions", "address": "55 Main St.", "sourceUrl": "https://ctvisit.com/listings/privateers-pizza-provisions", "website": "https://privateerspizza.com/", "checkedOn": "2026-12-17"},
 ],
 'haddam': [
  {"name": "Morina Italian Restaurant", "address": "1617 Saybrook Rd.", "sourceUrl": "https://ctvisit.com/listings/morinaitalianrestaurant", "website": "https://morinarestaurantct.com/", "checkedOn": "2026-12-17"},
 ],
 'killingworth': [
  {"name": "New Great Wall Chinese Restaurant", "sourceUrl": "https://ctvisit.com/listings/great-wall-chinese-restaurant-0", "website": "https://newgreatwallkillingworth.com/", "checkedOn": "2026-12-17"},
  {"name": "La Foresta Restaurant", "sourceUrl": "https://ctvisit.com/listings/la-foresta-restaurant", "website": "https://www.laforestarestaurant.com", "checkedOn": "2026-12-17"},
 ],
 'middlefield': [
  {"name": "1741 Pub & Grill", "address": "Lyman Orchards Golf Club, 72 Lyman Rd.", "sourceUrl": "https://ctvisit.com/listings/1741-pub-grill", "website": "https://1741pubandgrill.com/", "checkedOn": "2026-12-17"},
  {"name": "Fire at the Ridge", "address": "99 Powder Hill Road", "sourceUrl": "https://ctvisit.com/listings/fire-ridge", "website": "https://fireattheridge.com/", "checkedOn": "2026-12-17"},
  {"name": "Guida's Drive-in Restaurant", "address": "484 Meriden Rd.", "sourceUrl": "https://ctvisit.com/listings/guidas-drive-restaurant", "website": "https://www.newguidasrestaurant.com", "checkedOn": "2026-12-17"},
 ],
 'portland': [
  {"name": "The Pub at PGC", "address": "Portland Golf Course, 169 Bartlett St.", "sourceUrl": "https://ctvisit.com/listings/green-restaurant", "website": "https://www.pubatpgc.com/", "checkedOn": "2026-12-17"},
 ],
 'westbrook': [
  {"name": "Seaview Bistro", "address": "Water's Edge Resort & Spa, 1525 Boston Post Rd.", "sourceUrl": "https://ctvisit.com/listings/seaview-bistro", "website": "https://watersedgeresortandspa.com/dining/seaview-bistro/", "checkedOn": "2026-12-17"},
  {"name": "Sunset Bar & Grill", "address": "Water's Edge Resort & Spa, 1525 Boston Post Rd", "sourceUrl": "https://ctvisit.com/listings/sunset-bar-grill", "website": "https://watersedgeresortandspa.com/dining/sunset-bar-grill/", "checkedOn": "2026-12-17"},
  {"name": "Dattilo Italian Steakhouse", "address": "1525 Boston Post Rd.", "sourceUrl": "https://ctvisit.com/listings/dattilo-italian-steakhouse", "website": "https://watersedgeresortandspa.com/dining/dattilo-fine-italian/", "checkedOn": "2026-12-17"},
 ],
 'colchester': [
  {"name": "The InishShor", "address": "16 Main St.", "sourceUrl": "https://ctvisit.com/listings/inishshor", "website": "https://theinishshor.com/", "checkedOn": "2026-12-17"},
  {"name": "Harry's Place", "address": "104 Broadway, (Rte. 85)", "sourceUrl": "https://ctvisit.com/listings/harrys-place", "website": "https://www.harrysplaceburgers.com", "checkedOn": "2026-12-17"},
 ],
 'east-lyme': [
  {"name": "Flanders Fish Market & Restaurant", "address": "22 Chesterfield Road", "sourceUrl": "https://ctvisit.com/listings/flanders-fish-market-restaurant", "website": "https://flandersfish.com", "checkedOn": "2026-12-17"},
  {"name": "The Shack - East Lyme", "sourceUrl": "https://ctvisit.com/listings/shack-east-lyme", "website": "https://shackrestaurants.com", "checkedOn": "2026-12-17"},
  {"name": "Plum Tomato", "sourceUrl": "https://ctvisit.com/listings/plum-tomato", "website": "https://theplumtomato.com/", "checkedOn": "2026-12-17"},
 ],
 'griswold': [
  {"name": "Tulli's Tap House", "address": "259 Preston Rd.", "sourceUrl": "https://ctvisit.com/listings/restaurant-river-ridge", "website": "https://www.riverridgegolf.com/dining/", "checkedOn": "2026-12-17"},
 ],
 'groton': [
  {"name": "Philly's - A Taste of Philadelphia", "address": "944 CT-12", "sourceUrl": "https://ctvisit.com/listings/phillys-taste-philadelphia", "website": "https://locations.therealphillys.com/groton/", "checkedOn": "2026-12-17"},
  {"name": "The Rolling Tomato", "address": "505 Long Hill Rd.", "sourceUrl": "https://ctvisit.com/listings/rolling-tomato", "website": "https://therollingtomato.com", "checkedOn": "2026-12-17"},
  {"name": "The Shack - Groton", "sourceUrl": "https://ctvisit.com/listings/shack-groton", "website": "https://shackrestaurants.com", "checkedOn": "2026-12-17"},
 ],
 'lebanon': [
  {"name": "Roberto's Log Cabin Restaurant", "sourceUrl": "https://ctvisit.com/listings/robertos-log-cabin-restaurant", "website": "https://logcabinct.com", "checkedOn": "2026-12-17"},
 ],
 'new-london': [
  {"name": "Captain Scott's Lobster Dock", "address": "80 Hamilton St.", "sourceUrl": "https://ctvisit.com/listings/captain-scotts-lobster-dock", "website": "https://captscotts.com/", "checkedOn": "2026-12-17"},
  {"name": "Neon Chicken", "sourceUrl": "https://ctvisit.com/listings/neon-chicken", "website": "https://neonchicken.eatzy.com/", "checkedOn": "2026-12-17"},
 ],
 'north-stonington': [
  {"name": "Buon Appetito Ristorante & Pizzeria", "sourceUrl": "https://ctvisit.com/listings/buon-appetito-ristorante-pizzeria", "website": "https://buonappetitoristorante.com", "checkedOn": "2026-12-17"},
 ],
 'norwich': [
  {"name": "Philly's - A Taste of Philadelphia", "address": "33 Sherman St", "sourceUrl": "https://ctvisit.com/listings/phillys-taste-philadelphia-0", "website": "https://locations.therealphillys.com/norwich/", "checkedOn": "2026-12-17"},
  {"name": "Kensington's at The Spa at Norwich Inn", "address": "607 West Thames St.", "sourceUrl": "https://ctvisit.com/listings/kensingtons-spa-norwich-inn", "website": "https://www.thespaatnorwichinn.com/", "checkedOn": "2026-12-17"},
  {"name": "These Guys Brewing Company", "sourceUrl": "https://ctvisit.com/listings/these-guys-brewing-company", "website": "https://theseguysbrewing.com", "checkedOn": "2026-12-17"},
 ],
 'old-lyme': [
  {"name": "Kokomo's Restaurant & Beach Club", "sourceUrl": "https://ctvisit.com/listings/kokomos-restaurant-beach-club", "website": "https://kokomosrestaurant.com/", "checkedOn": "2026-12-17"},
  {"name": "Hallmark Drive-In", "address": "113 Shore Rd.", "sourceUrl": "https://ctvisit.com/listings/hallmark-drivein", "website": "https://www.hallmarkdrivein.com", "checkedOn": "2026-12-17"},
  {"name": "Hangry Goose", "address": "11 Halls Rd.", "sourceUrl": "https://ctvisit.com/listings/morning-glory-cafe", "website": "https://www.hangrygoose.com/", "checkedOn": "2026-12-17"},
 ],
 'stonington': [
  {"name": "Go Fish", "sourceUrl": "https://ctvisit.com/listings/go-fish", "website": "https://gofishct.com/", "checkedOn": "2026-12-17"},
  {"name": "Breakwater", "address": "66 Water St.", "sourceUrl": "https://ctvisit.com/listings/breakwater", "website": "https://breakwaterstonington.com", "checkedOn": "2026-12-17"},
  {"name": "Water Street Cafe", "address": "143 Water St.", "sourceUrl": "https://ctvisit.com/listings/water-street-cafe", "website": "https://www.waterstcafe.com", "checkedOn": "2026-12-17"},
  {"name": "Noah's Restaurant", "address": "113 Water Street", "sourceUrl": "https://ctvisit.com/listings/noahs-restaurant", "website": "https://noahsfinefood.com/", "checkedOn": "2026-12-17"},
 ],
 'voluntown': [
  {"name": "Town Grill & Pizzeria", "address": "104 Beach Pond Rd.", "sourceUrl": "https://ctvisit.com/listings/town-grill-pizzeria", "website": "https://towngrillpizza.com/", "checkedOn": "2026-12-17"},
  {"name": "Tamarack Lodge - Restaurant & Indie Glamping Resort", "address": "21 Ten Rod Rd.", "sourceUrl": "https://ctvisit.com/listings/tamarack-lodge-restaurant-indie-glamping-resort", "website": "https://tamaracklodgect.com/restaurant", "checkedOn": "2026-12-17"},
 ],
 'waterford': [
  {"name": "The Shack - Waterford", "sourceUrl": "https://ctvisit.com/listings/shack-waterford", "website": "https://shackrestaurants.com", "checkedOn": "2026-12-17"},
  {"name": "When Pigs Fly Cafe", "address": "97 Rope Ferry Road", "sourceUrl": "https://ctvisit.com/listings/when-pigs-fly-cafe", "website": "https://whenpigsflycafe.com", "checkedOn": "2026-12-17"},
 ],
 'andover': [
  {"name": "Andover Pizza & Pasta", "sourceUrl": "https://ctvisit.com/listings/andover-pizza-pasta", "website": "https://www.andoverpizzact.com/", "checkedOn": "2026-12-17"},
 ],
 'bolton': [
  {"name": "Georgina's Pizza Restaurant", "address": "275 Boston Tpke.", "sourceUrl": "https://ctvisit.com/listings/georginas-pizza-restaurant", "website": "https://georginasrestaurant.com", "checkedOn": "2026-12-17"},
 ],
 'columbia': [
  {"name": "Lee's Stir Fry", "address": "187 Route 66", "sourceUrl": "https://ctvisit.com/listings/lees-stir-fry", "website": "https://leesstirfry.restaurants-us.com/", "checkedOn": "2026-12-17"},
  {"name": "Faith Café", "sourceUrl": "https://ctvisit.com/listings/faith-cafe", "website": "https://www.crossroadsfitnesscenter.com/faithcafe", "checkedOn": "2026-12-17"},
 ],
 'coventry': [
  {"name": "Lakeview Restaurant", "address": "50 Lake Street", "sourceUrl": "https://ctvisit.com/listings/lakeview-restaurant", "website": "https://lakeviewct.com/", "checkedOn": "2026-12-17"},
  {"name": "Bidwell Tavern", "sourceUrl": "https://ctvisit.com/listings/bidwell-tavern", "website": "https://www.thebidwelltavern.com/", "checkedOn": "2026-12-17"},
 ],
 'hebron': [
  {"name": "The Flour Girl Bakery & Cafe", "sourceUrl": "https://ctvisit.com/listings/flour-girl-bakery-cafe", "website": "https://www.theflourgirlct.com/the-flour-girl-cafe", "checkedOn": "2026-12-17"},
 ],
 'mansfield': [
  {"name": "Coyote Flaco", "sourceUrl": "https://ctvisit.com/listings/coyote-blue-tex-mex-cafe-0", "website": "https://coyoteflacoct.com/", "checkedOn": "2026-12-17"},
 ],
 'tolland': [
  {"name": "Tolland Family Restaurant & Pizza", "address": "225 Merrow Rd.", "sourceUrl": "https://ctvisit.com/listings/tolland-family-restaurnt-pizza", "website": "https://www.tollandfamilyrestaurantpizza.com/", "checkedOn": "2026-12-17"},
  {"name": "Between Rounds Bakery Sandwich Cafe (Tolland)", "address": "206 Merrow Rd", "sourceUrl": "https://ctvisit.com/listings/between-rounds-bakery-sandwich-cafe-0", "website": "https://betweenroundsbagels.com/locations/between-rounds-bagels-tolland/", "checkedOn": "2026-12-17"},
  {"name": "Monet's Table Restaurant", "address": "167 Tolland Stage Rd.", "sourceUrl": "https://ctvisit.com/listings/monets-table-restaurant", "website": "https://monetscatering.com/", "checkedOn": "2026-12-17"},
  {"name": "The Spot Bar and Grill", "address": "200 Merrow Rd.", "sourceUrl": "https://ctvisit.com/listings/spot-bar-and-grill", "website": "https://www.thespotintolland.com/", "checkedOn": "2026-12-17"},
 ],
 'vernon': [
  {"name": "Beni's Restaurant", "sourceUrl": "https://ctvisit.com/listings/benis-restaurant", "website": "https://www.benisct.com", "checkedOn": "2026-12-17"},
  {"name": "Panda Palace", "address": "519 Talcottville Rd.", "sourceUrl": "https://ctvisit.com/listings/panda-palace", "website": "https://www.vernonpandapalace.com/", "checkedOn": "2026-12-17"},
  {"name": "Between Rounds Bakery Sandwich Cafe (Vernon)", "sourceUrl": "https://ctvisit.com/listings/between-rounds-bakery-sandwich-cafe-vernon", "website": "https://betweenroundsbagels.com/locations/between-rounds-bagels-vernon/", "checkedOn": "2026-12-17"},
  {"name": "City Sports Grill at Spare Time", "address": "350 Talcottville Rd.", "sourceUrl": "https://ctvisit.com/listings/city-sports-grill-spare-time", "website": "https://www.sparetimevernon.com", "checkedOn": "2026-12-17"},
  {"name": "Elmo's Dockside Restaurant", "address": "48 Hartford Tpke.", "sourceUrl": "https://ctvisit.com/listings/elmos-dockside-restaurant", "website": "https://www.elmosdockside.com", "checkedOn": "2026-12-17"},
 ],
 'willington': [
  {"name": "Willington Pizza", "address": "25 River Road", "sourceUrl": "https://ctvisit.com/listings/willington-pizza", "website": "https://willingtonpizza.com", "checkedOn": "2026-12-17"},
 ],
 'ashford': [
  {"name": "Midway Restaurant", "address": "174 Ashford Center Rd.", "sourceUrl": "https://ctvisit.com/listings/midway-restaurant", "website": "https://www.eatatmidway.com/", "checkedOn": "2026-12-17"},
 ],
 'brooklyn': [
  {"name": "Hank's Restaurant", "address": "416 Providence Road", "sourceUrl": "https://ctvisit.com/listings/hanks-restaurant", "website": "https://www.hanksrestaurant.com/", "checkedOn": "2026-12-17"},
 ],
 'canterbury': [
  {"name": "D&G Pizza & Pub", "address": "200 Westminster Rd.", "sourceUrl": "https://ctvisit.com/listings/dg-pizza-pub", "website": "https://www.dgpizzapub.com/", "checkedOn": "2026-12-17"},
 ],
 'plainfield': [
  {"name": "Hank's Dairy Bar", "address": "1006 Norwich Road", "sourceUrl": "https://ctvisit.com/listings/hanks-dairy-bar", "website": "https://www.hanksdairybar.com/", "checkedOn": "2026-12-17"},
 ],
 'pomfret': [
  {"name": "The Vanilla Bean Café", "address": "450 Deerfield Road", "sourceUrl": "https://ctvisit.com/listings/vanilla-bean-cafe", "website": "https://www.thevanillabeancafe.com", "checkedOn": "2026-12-17"},
 ],
 'putnam': [
  {"name": "The Courthouse Bar & Grille", "address": "121 Main Street", "sourceUrl": "https://ctvisit.com/listings/courthouse-bar-grille", "website": "https://courthousebarandgrille.com", "checkedOn": "2026-12-17"},
 ],
 'thompson': [
  {"name": "Bogey's at Raceway Golf Course", "sourceUrl": "https://ctvisit.com/listings/bogeys-raceway-golf-course", "website": "https://racewaygolf.com", "checkedOn": "2026-12-17"},
 ],
 'woodstock': [
  {"name": "Restaurant at Mansion at Bald Hill", "sourceUrl": "https://ctvisit.com/listings/restaurant-masion-bald-hill", "website": "https://www.mansionatbaldhill.com/restaurant/", "checkedOn": "2026-12-17"},
 ],

 // Thomaston: five operator-verified locations and food categories checked 2026-10-30; no ratings, prices or hours asserted.
 'thomaston': [
  {"name":"Rozzi's Restaurant","cuisine":"All-day breakfast, sandwiches and American fare at 265 Watertown Road","cuisineEs":"Desayunos todo el día, sándwiches y comida estadounidense en 265 Watertown Road","website":"https://www.rozzisrestaurant.com/","sourceUrl":"https://www.rozzisrestaurant.com/","checkedOn":"2026-10-30"},
  {"name":"Black Rock Tavern","cuisine":"American tavern dishes, burgers and sandwiches at 78 Main Street","cuisineEs":"Comida de taberna estadounidense, hamburguesas y sándwiches en 78 Main Street","website":"https://www.blackrocktavern.com/","sourceUrl":"https://www.blackrocktavern.com/","checkedOn":"2026-10-30"},
  {"name":"Crabby Al's","cuisine":"Seafood and American classics at 157 East Main Street","cuisineEs":"Mariscos y platos clásicos estadounidenses en 157 East Main Street","website":"https://www.crabbyals.com/","sourceUrl":"https://www.crabbyals.com/","checkedOn":"2026-10-30"},
  {"name":"Milestone Pizza","cuisine":"Wood-fired New Haven-style pizza at 68 East Main Street","cuisineEs":"Pizza al horno de leña al estilo de New Haven en 68 East Main Street","website":"https://milestonewoodfiredpizza.com/","sourceUrl":"https://milestonewoodfiredpizza.com/","checkedOn":"2026-10-30"},
  {"name":"Tramonti Ristorante","cuisine":"Italian restaurant at 76 Watertown Road, Unit 1L","cuisineEs":"Restaurante italiano en 76 Watertown Road, local 1L","website":"https://www.tramonti-ristorante.com/","sourceUrl":"https://www.tramonti-ristorante.com/our-locations","checkedOn":"2026-10-30"},
 ],

 // Easton: three operator-verified food businesses checked 2026-10-30; no ratings or hours asserted.
 'easton': [
  {"name":"Greiser's Coffee & Market","cuisine":"Coffee, pastries, sandwiches and café fare at 299 Center Road","cuisineEs":"Café con café, repostería y sándwiches en 299 Center Road","website":"https://greisers.com/","sourceUrl":"https://greisers.com/coffee-and-food","checkedOn":"2026-10-30"},
  {"name":"The Olde Blue Bird Inn","cuisine":"Breakfast and lunch restaurant at 363 Black Rock Turnpike","cuisineEs":"Restaurante de desayunos y almuerzos en 363 Black Rock Turnpike","website":"https://oldebluebirdinn.com/","sourceUrl":"https://oldebluebirdinn.com/","checkedOn":"2026-10-30"},
  {"name":"Gourmet United","cuisine":"Indian and Mexican kitchen with takeout, delivery and patio dining at 440 Sport Hill Road","cuisineEs":"Cocina india y mexicana con pedidos para llevar, entrega y patio en 440 Sport Hill Road","website":"https://www.gourmetunited.com/","sourceUrl":"https://www.gourmetunited.com/","checkedOn":"2026-10-30"},
 ],
 // Stamford: five operator-verified town addresses and food descriptions checked 2026-10-29; no hours or ratings asserted.
 'stamford': [
   {
     "name": "Colony Grill",
     "cuisine": "Thin-crust hot-oil bar pizza at 172 Myrtle Avenue",
     "cuisineEs": "Pizza fina de bar con aceite picante en 172 Myrtle Avenue",
     "website": "https://colonygrill.com/locations",
     "sourceUrl": "https://colonygrill.com/locations",
     "checkedOn": "2026-10-29"
   },
   {
     "name": "Cafe Silvium",
     "cuisine": "Italian restaurant serving pasta and regional specialties at 371 Shippan Avenue",
     "cuisineEs": "Restaurante italiano con pastas y especialidades regionales en 371 Shippan Avenue",
     "website": "https://www.cafesilviumct.com/",
     "sourceUrl": "https://www.cafesilviumct.com/reviews",
     "checkedOn": "2026-10-29"
   },
   {
     "name": "Barcelona Wine Bar",
     "cuisine": "Spanish-inspired tapas and Mediterranean small plates at 222 Summer Street",
     "cuisineEs": "Tapas de inspiración española y platos mediterráneos para compartir en 222 Summer Street",
     "website": "https://barcelonawinebar.com/location/stamford/",
     "sourceUrl": "https://barcelonawinebar.com/location/stamford/",
     "checkedOn": "2026-10-29"
   },
   {
     "name": "Mecha Noodle Bar",
     "cuisine": "Ramen, pho and Asian-inspired noodle dishes at 151 Bedford Street",
     "cuisineEs": "Ramen, pho y platos de fideos de inspiración asiática en 151 Bedford Street",
     "website": "https://www.mechanoodlebar.com/locations",
     "sourceUrl": "https://www.mechanoodlebar.com/locations",
     "checkedOn": "2026-10-29"
   },
   {
     "name": "Pellicci's",
     "cuisine": "Italian-American restaurant serving traditional dishes at 96 Stillwater Avenue",
     "cuisineEs": "Restaurante italoestadounidense de platos tradicionales en 96 Stillwater Avenue",
     "website": "https://pelliccis.com/",
     "sourceUrl": "https://pelliccis.com/contact-us/",
     "checkedOn": "2026-10-29"
   }
 ],
 // Norwalk: five operator websites checked 2026-10-29 for town addresses and menu style; no ratings or hours asserted.
 'norwalk': [
  {"name":"Oak + Almond","cuisine":"Seasonal American restaurant with wood-fired cooking at 544 Main Avenue","cuisineEs":"Restaurante estadounidense de temporada con cocina al fuego de leña en 544 Main Avenue","website":"https://oakandalmond.com/","sourceUrl":"https://oakandalmond.com/","checkedOn":"2026-10-29"},
  {"name":"O'Neill's Irish Pub & Restaurant","cuisine":"Irish-style pub serving food at 93 North Main Street in South Norwalk","cuisineEs":"Pub de estilo irlandés con comidas en 93 North Main Street, South Norwalk","website":"https://www.oneillsono.com/","sourceUrl":"https://www.oneillsono.com/","checkedOn":"2026-10-29"},
  {"name":"Match Restaurant","cuisine":"Seasonal, globally influenced New American dining at 98 Washington Street in SoNo","cuisineEs":"Cocina estadounidense contemporánea de temporada con influencias internacionales en 98 Washington Street, SoNo","website":"https://matchsono.com/","sourceUrl":"https://matchsono.com/","checkedOn":"2026-10-29"},
  {"name":"Valencia Cocina","cuisine":"Latin and Venezuelan cooking, including arepas and wood-fire dishes, at 164 Main Street; formerly Valencia Luncheria","cuisineEs":"Cocina latina y venezolana, incluidas arepas y platos a la leña, en 164 Main Street; antes Valencia Luncheria","website":"https://valencialuncheria.com/","sourceUrl":"https://valencialuncheria.com/","checkedOn":"2026-10-29"},
  {"name":"Colony Grill","cuisine":"Thin-crust pizza restaurant at 515 West Avenue","cuisineEs":"Restaurante de pizza de masa fina en 515 West Avenue","website":"https://colonygrill.com/locations","sourceUrl":"https://colonygrill.com/locations","checkedOn":"2026-10-29"},
 ],
 // Wolcott: five restaurant-operated websites checked 2026-10-25 for Wolcott addresses and menus.
 // Neutral bilingual editorial directory; no ratings, hours or Joey personal Top Picks.
 'wolcott': [
  {"name":"Mona Lisa Restaurant","cuisine":"Italian and French-inspired dining at 10 Wakelee Road with pasta, steaks and a lounge","cuisineEs":"Restaurante de inspiración italiana y francesa en 10 Wakelee Road con pastas, carnes y salón","website":"https://www.monalisarestaurant.net/","sourceUrl":"https://www.monalisarestaurant.net/","checkedOn":"2026-10-25"},
  {"name":"Tramonti Pizzeria: Forno a Legna","cuisine":"Wood-fired Italian pizzeria at 95 Wolcott Road, part of the Tramonti restaurant group","cuisineEs":"Pizzería italiana al horno de leña en 95 Wolcott Road, parte del grupo Tramonti","website":"https://www.tramonti-ristorante.com/our-locations","sourceUrl":"https://www.tramonti-ristorante.com/our-locations","checkedOn":"2026-10-25"},
  {"name":"Zuppa Unique Italian Pub","cuisine":"Italian pub at 524 Wolcott Road serving house-made soups, sauces and Italian dishes","cuisineEs":"Pub italiano en 524 Wolcott Road con sopas, salsas caseras y platos italianos","website":"https://www.zuppaitalianpub.com/","sourceUrl":"https://www.zuppaitalianpub.com/","checkedOn":"2026-10-25"},
  {"name":"McBride's Restaurant & Apizza","cuisine":"Neighborhood pizzeria and bar at 246 Wolcott Road offering specialty pies and sandwiches","cuisineEs":"Pizzería y bar de barrio en 246 Wolcott Road con pizzas especiales y sándwiches","website":"https://www.mcbridesrestaurant.com/","sourceUrl":"https://www.mcbridesrestaurant.com/","checkedOn":"2026-10-25"},
  {"name":"Wolcott Pizza Wood Fired Brick Oven","cuisine":"Wood-fired brick-oven pizzeria at 588 Wolcott Road with specialty pies and calzones","cuisineEs":"Pizzería de horno de ladrillo a leña en 588 Wolcott Road con pizzas especiales y calzones","website":"https://www.wolcottpizzawoodfiredbrickoven.com/","sourceUrl":"https://www.wolcottpizzawoodfiredbrickoven.com/","checkedOn":"2026-10-25"},
 ],
  // Prospect: five restaurant-operated websites checked 2026-10-25 for Prospect street addresses and menus.
 // Neutral bilingual editorial directory, not Joey personal Top Picks; no ratings or hours.
 'prospect': [
  {"name":"Haven Pizzeria Napoletana","cuisine":"Wood-fired Neapolitan-style pizza and Italian dishes at 22 Union City Road in Prospect","cuisineEs":"Pizza napolitana al horno de leña y platos italianos en 22 Union City Road, Prospect","website":"https://www.havenpizzerianapoletana.com/","sourceUrl":"https://www.havenpizzerianapoletana.com/","checkedOn":"2026-10-25"},
  {"name":"Hometown Pizza","cuisine":"Neighborhood pizzeria at 29 Waterbury Road with specialty pies, pasta and sandwiches","cuisineEs":"Pizzería de barrio en 29 Waterbury Road con pizzas especiales, pasta y sándwiches","website":"https://www.hometownpizzaprospect.com/","sourceUrl":"https://www.hometownpizzaprospect.com/","checkedOn":"2026-10-25"},
  {"name":"Anna's Prospect Pizza","cuisine":"Casual pizzeria at 34 Waterbury Road offering pizza, calzones, salads and pasta","cuisineEs":"Pizzería informal en 34 Waterbury Road con pizzas, calzones, ensaladas y pasta","website":"https://annasprospectpizzact.com/","sourceUrl":"https://annasprospectpizzact.com/","checkedOn":"2026-10-25"},
  {"name":"Golden Wok","cuisine":"Chinese takeout restaurant at 64 Waterbury Road with an online ordering menu","cuisineEs":"Restaurante chino de comida para llevar en 64 Waterbury Road con menú para pedidos en línea","website":"https://goldenwokprospect.com/","sourceUrl":"https://goldenwokprospect.com/","checkedOn":"2026-10-25"},
  {"name":"Señor Pancho's of Prospect","cuisine":"Mexican and Tex-Mex dining at 280 Cheshire Road, including tacos and other Mexican dishes","cuisineEs":"Restaurante de cocina mexicana y tex-mex en 280 Cheshire Road, con tacos y otros platos mexicanos","website":"https://senorpanchos.com/prospect/","sourceUrl":"https://senorpanchos.com/prospect/","checkedOn":"2026-10-25"},
 ],
  // Oxford: five restaurant-operated websites checked 2026-10-25 for Oxford addresses and menus.
 // Neutral English/Spanish descriptions; no ratings, hours or personal Top Picks.
 'oxford': [
  {"name":"Sitting Duck Tavern | Oxford","cuisine":"Neighborhood American tavern at Quarry Walk on Center Rock Green, with burgers, sandwiches and seasonal dishes","cuisineEs":"Taberna estadounidense en Quarry Walk, sobre Center Rock Green, con hamburguesas, sándwiches y platos de temporada","website":"https://www.sittingducktavern.com/","sourceUrl":"https://www.sittingducktavern.com/","checkedOn":"2026-10-25"},
  {"name":"Char & Lemon | Oxford","cuisine":"Contemporary Italian pizzeria at Quarry Walk serving wood-fired Neapolitan-style pies, homemade pasta and Italian-inspired entrées","cuisineEs":"Pizzería italiana contemporánea en Quarry Walk con pizzas de estilo napolitano al horno de leña, pasta casera y platos de inspiración italiana","website":"https://charandlemon.com/oxford","sourceUrl":"https://charandlemon.com/oxford","checkedOn":"2026-10-25"},
  {"name":"Oxford House Tavern","cuisine":"Locally owned American restaurant in the historic Oxford House on Oxford Road, offering burgers, appetizers and dinner entrées","cuisineEs":"Restaurante estadounidense de propietarios locales en el histórico Oxford House de Oxford Road, con hamburguesas, aperitivos y platos principales","website":"https://oxfordhousetavern.com/","sourceUrl":"https://oxfordhousetavern.com/","checkedOn":"2026-10-25"},
  {"name":"Rose's Family Restaurant","cuisine":"Family-run Italian-American restaurant on Oxford Road serving pizza, pasta, seafood dishes and catering","cuisineEs":"Restaurante familiar italoestadounidense en Oxford Road que ofrece pizza, pasta, platos de mariscos y servicio de catering","website":"https://rosesfamilyrest.com/","sourceUrl":"https://rosesfamilyrest.com/","checkedOn":"2026-10-25"},
  {"name":"Oxford Pizza Palace","cuisine":"Casual Oxford Road pizzeria with pizzas, calzones, grinders, gyros and salads for dine-in or takeout","cuisineEs":"Pizzería informal en Oxford Road con pizzas, calzones, sándwiches tipo grinder, gyros y ensaladas para comer allí o llevar","website":"https://www.oxford.pizza/index.html","sourceUrl":"https://www.oxford.pizza/index.html","checkedOn":"2026-10-25"},
 ],
 // North Branford/Northford: five restaurant-operated sites checked 2026-10-25 for local addresses and offerings.
 // Editorial directory entries only: no ratings, hours, paid placement or Joey personal Top Picks.
 'north-branford': [
  {"name":"Nataz | North Branford","cuisine":"Four-course prix-fixe dinners with a shared grazing board, salad, entrée choices and dessert on Branford Road","cuisineEs":"Cenas de precio fijo de cuatro tiempos con tabla para compartir, ensalada, plato principal y postre en Branford Road","website":"https://www.natazrest.com/north-branford","sourceUrl":"https://www.natazrest.com/north-branford","checkedOn":"2026-10-25"},
  {"name":"Bobby's Apizza","cuisine":"Long-running North Branford pizzeria serving traditional and specialty apizza, grinders and casual Italian-American dishes on Foxon Road","cuisineEs":"Pizzería tradicional de North Branford con apizza clásica y especial, sándwiches tipo grinder y platos italoestadounidenses en Foxon Road","website":"https://www.bobbysapizza.com/","sourceUrl":"https://www.bobbysapizza.com/","checkedOn":"2026-10-25"},
  {"name":"Dalton's Restaurant","cuisine":"Contemporary Italian restaurant on Foxon Road offering lunch, dinner and reservations","cuisineEs":"Restaurante italiano contemporáneo en Foxon Road que ofrece almuerzos, cenas y reservas","website":"https://www.daltonct.com/","sourceUrl":"https://www.daltonct.com/visit","checkedOn":"2026-10-25"},
  {"name":"Supreme Seafood","cuisine":"Casual seafood restaurant on Foxon Road specializing in fried seafood, chowders and takeout","cuisineEs":"Restaurante informal de mariscos en Foxon Road especializado en mariscos fritos, sopas y pedidos para llevar","website":"https://www.connecticutseafood.com/","sourceUrl":"https://www.connecticutseafood.com/","checkedOn":"2026-10-25"},
  {"name":"Millpond Gatherings","cuisine":"Steakhouse and tavern in a historic Northford mill with a river patio and separate event space","cuisineEs":"Restaurante de carnes y taberna en un molino histórico de Northford con patio junto al río y espacio para eventos","website":"https://millpondgatherings.com/","sourceUrl":"https://millpondgatherings.com/contact","checkedOn":"2026-10-25"},
 ],
 // Middlebury: five current operator websites checked 2026-10-25 for Middlebury addresses and menus.
 // Neutral bilingual descriptions; no ratings, hours or personal Top Picks.
 'middlebury': [
  {"name":"Maggie McFly's | Middlebury","cuisine":"American and globally inspired lunch, dinner and brunch at the original Maggie McFly's location on Woodside Avenue","cuisineEs":"Almuerzos, cenas y brunch de cocina estadounidense e internacional en la sede original de Woodside Avenue","website":"https://www.maggiemcflys.com/location/middlebury-ct/","sourceUrl":"https://www.maggiemcflys.com/location/middlebury-ct/","checkedOn":"2026-10-25"},
  {"name":"Vyne Restaurant & Bar","cuisine":"Contemporary American dining with lunch, dinner, brunch and event menus on Whittemore Road","cuisineEs":"Cocina estadounidense contemporánea con almuerzos, cenas, brunch y menús para eventos en Whittemore Road","website":"https://www.vynerestaurant.com/","sourceUrl":"https://www.vynerestaurant.com/","checkedOn":"2026-10-25"},
  {"name":"Pies & Pub","cuisine":"Hand-tossed pizzas, wings, burgers and salads at a Middlebury pizzeria and taproom on Store Road","cuisineEs":"Pizzas hechas a mano, alitas, hamburguesas y ensaladas en una pizzería y taberna de Store Road","website":"https://piesandpub.com/","sourceUrl":"https://piesandpub.com/","checkedOn":"2026-10-25"},
  {"name":"Maples Family Restaurant","cuisine":"All-day breakfast, sandwiches, soups and Italian-American comfort food on Straits Turnpike","cuisineEs":"Desayunos durante todo el día, sándwiches, sopas y platos caseros italoestadounidenses en Straits Turnpike","website":"https://www.maplesrestaurantct.com/","sourceUrl":"https://www.maplesrestaurantct.com/our-story","checkedOn":"2026-10-25"},
  {"name":"Señor Pancho's of Middlebury","cuisine":"Mexican-style tacos, combination plates and other casual meals at the Middlebury Road location","cuisineEs":"Tacos de estilo mexicano, platos combinados y otras comidas informales en Middlebury Road","website":"https://senorpanchos.com/","sourceUrl":"https://senorpanchos.com/middlebury/","checkedOn":"2026-10-25"},
 ],
 // Waterbury: five restaurant-operated sites checked 2026-10-25 for current Waterbury locations.
 // Neutral bilingual descriptions; no hours, ratings or Joey personal endorsements.
 'waterbury': [
  {"name":"Diorio Restaurant & Bar","cuisine":"Italian and American dinner restaurant on Bank Street in downtown Waterbury","cuisineEs":"Restaurante de cenas italianas y estadounidenses en Bank Street, centro de Waterbury","website":"https://www.diorios.com/","sourceUrl":"https://www.diorios.com/contact-us/","checkedOn":"2026-10-25"},
  {"name":"D'Amelio's Italian Eatery","cuisine":"Italian pasta and neighborhood dining on Highland Avenue in Town Plot","cuisineEs":"Pastas italianas y cocina de barrio en Highland Avenue, zona de Town Plot","website":"https://damelios.com/","sourceUrl":"https://damelios.com/our-story/","checkedOn":"2026-10-25"},
  {"name":"Signatures Restaurant","cuisine":"Italian-inspired dinners near the Palace Theater on Leavenworth Street","cuisineEs":"Cenas de inspiración italiana cerca del Palace Theater, en Leavenworth Street","website":"https://www.signaturesrestaurantwtby.com/","sourceUrl":"https://www.signaturesrestaurantwtby.com/contact","checkedOn":"2026-10-25"},
  {"name":"Brass City Bistro","cuisine":"Bistro lunch and dinner with a seasonal menu on Hamilton Avenue","cuisineEs":"Bistró con almuerzos, cenas y menú de temporada en Hamilton Avenue","website":"https://www.brasscitybistro.com/","sourceUrl":"https://www.brasscitybistro.com/contact","checkedOn":"2026-10-25"},
  {"name":"La Tavola Ristorante","cuisine":"Contemporary Italian pasta and dinner service on Highland Avenue","cuisineEs":"Pastas italianas contemporáneas y cenas en Highland Avenue","website":"https://latavolaristorante.com/","sourceUrl":"https://latavolaristorante.com/","checkedOn":"2026-10-25"},
 ],
 // Woodbridge: five restaurant-operated sites checked 2026-10-25 for Woodbridge locations and menus.
 // Neutral bilingual listings only; no scores, hours, or Joey personal Top Picks.
 'woodbridge': [
  {"name":"Woodbridge Social","cuisine":"American restaurant with brunch, sandwiches and pub-style meals on Selden Street","cuisineEs":"Restaurante estadounidense con brunch, sándwiches y platos de taberna en Selden Street","website":"https://www.woodbridgesocial.com/index","sourceUrl":"https://www.woodbridgesocial.com/index","checkedOn":"2026-10-25"},
  {"name":"Thai Stories Restaurant","cuisine":"Thai lunch and dinner on Selden Street","cuisineEs":"Almuerzos y cenas de cocina tailandesa en Selden Street","website":"https://www.thaistoriesrestaurant.com/","sourceUrl":"https://www.thaistoriesrestaurant.com/contact","checkedOn":"2026-10-25"},
  {"name":"Solun Tapas Bar","cuisine":"Spanish and Mediterranean tapas on Amity Road","cuisineEs":"Tapas españolas y mediterráneas en Amity Road","website":"https://soluntapasbar.com/","sourceUrl":"https://soluntapasbar.com/","checkedOn":"2026-10-25"},
  {"name":"El Gallo Dorado","cuisine":"Mexican burritos, quesadillas and other casual dishes on Selden Street","cuisineEs":"Burritos, quesadillas y otros platos mexicanos informales en Selden Street","website":"https://www.elgallodoradoct.com/el-gallo-dorado-woodbridge","sourceUrl":"https://www.elgallodoradoct.com/el-gallo-dorado-woodbridge","checkedOn":"2026-10-25"},
  {"name":"Katz's Deli","cuisine":"Deli sandwiches, breakfast plates and baked goods on Litchfield Turnpike","cuisineEs":"Sándwiches de delicatessen, desayunos y productos de panadería en Litchfield Turnpike","website":"https://www.katzsdeli.net/","sourceUrl":"https://www.katzsdeli.net/gallery","checkedOn":"2026-10-25"},
 ],
 // Southbury: five restaurant-operated location/menu sources checked 2026-10-25.
 // Neutral English/Spanish directory; no scores, hours or Joey personal endorsements.
 // Brew Cafe & Bistro is the current name at 466 Heritage Rd (formerly Hudson's).
 'southbury': [
  {"name":"Brew Cafe & Bistro","cuisine":"Coffee, breakfast, brunch and lunch on Heritage Road","cuisineEs":"Café, desayunos, brunch y almuerzos en Heritage Road","website":"https://brewcafebistro.com/","sourceUrl":"https://brewcafebistro.com/contact","checkedOn":"2026-10-25"},
  {"name":"Mercato Italian Kitchen & Bar","cuisine":"Italian pasta, wood-fired pizza and seasonal dishes on Main Street South","cuisineEs":"Pastas italianas, pizza al horno de leña y platos de temporada en Main Street South","website":"https://www.mercatoitaliankitchen.com/locations/southbury","sourceUrl":"https://www.mercatoitaliankitchen.com/locations/southbury","checkedOn":"2026-10-25"},
  {"name":"Farmer's Tavern","cuisine":"Tavern dinners and weekend brunch on Main Street South","cuisineEs":"Cenas de taberna y brunch de fin de semana en Main Street South","website":"https://www.farmerstavernct.com/","sourceUrl":"https://www.farmerstavernct.com/","checkedOn":"2026-10-25"},
  {"name":"Samui Thai Cuisine","cuisine":"Thai cuisine for dine-in and takeout on Main Street South","cuisineEs":"Cocina tailandesa para comer en el local o llevar en Main Street South","website":"https://samui-thai-cuisine.square.site/","sourceUrl":"https://samui-thai-cuisine.square.site/","checkedOn":"2026-10-25"},
  {"name":"DiPalma's Pizza","cuisine":"New York-style pizza, Italian pasta and sandwiches at Union Square","cuisineEs":"Pizza al estilo neoyorquino, pastas italianas y sándwiches en Union Square","website":"https://www.dipalmaspizza.com/","sourceUrl":"https://www.dipalmaspizza.com/","checkedOn":"2026-10-25"}
 ],
 // Wallingford: operator websites verified 2026-10-25 for town location and menu.
 // Neutral directory only; no hours, scores, review counts or Joey personal endorsements.
 'wallingford': [
  {"name":"Michael's Trattoria","cuisine":"Italian pasta, eggplant Parmesan and steaks on Center Street","cuisineEs":"Pastas italianas, berenjena a la parmesana y carnes en Center Street","website":"https://michaelstrattoria.com/","sourceUrl":"https://michaelstrattoria.com/","checkedOn":"2026-10-25"},
  {"name":"Knuckleheads Taproom","cuisine":"Casual American burgers, sandwiches and rotating draft selections on North Main Street","cuisineEs":"Hamburguesas, sándwiches y cervezas de barril variadas en North Main Street","website":"https://knuckleheadstaproom.com/","sourceUrl":"https://knuckleheadstaproom.com/contact.html","checkedOn":"2026-10-25"},
  {"name":"Pig Rig BBQ","cuisine":"Smoked barbecue, pulled pork, brisket and ribs with a Wallingford location","cuisineEs":"Barbacoa ahumada, cerdo desmenuzado, pecho de res y costillas en Wallingford","website":"https://www.pigrigbbq.com/","sourceUrl":"https://www.pigrigbbq.com/about/","checkedOn":"2026-10-25"},
  {"name":"Hometown Pizza","cuisine":"Brick-oven pizza, pasta, calzones and Italian-style dinners on Main Street","cuisineEs":"Pizza al horno de ladrillo, pastas, calzones y cenas italianas en Main Street","website":"https://hometownpizzawlfd.com/","sourceUrl":"https://hometownpizzawlfd.com/contact/","checkedOn":"2026-10-25"},
  {"name":"Wood-n-Tap Wallingford","cuisine":"American tavern dining with burgers, sandwiches and seasonal menus on North Colony Road","cuisineEs":"Comida estadounidense de taberna con hamburguesas, sándwiches y menús de temporada en North Colony Road","website":"https://woodntap.com/locations/wallingford","sourceUrl":"https://woodntap.com/locations/wallingford","checkedOn":"2026-10-25"},
 ],
 // Meriden restaurants: operator websites checked 2026-10-25 for Meriden address and menu.
 // Neutral bilingual directory; no ratings, hours or Joey personal Top Picks added.
 'meriden': [
  {"name":"Ted's Restaurant","cuisine":"Steamed cheeseburgers and casual counter-service meals on Broad Street","cuisineEs":"Hamburguesas con queso al vapor y comidas informales en Broad Street","website":"https://tedsrestaurant.com/","sourceUrl":"https://tedsrestaurant.com/contact/","checkedOn":"2026-10-25"},
  {"name":"K LaMay's Steamed Cheeseburgers","cuisine":"Connecticut-style steamed cheeseburgers, sandwiches and sides on East Main Street","cuisineEs":"Hamburguesas con queso al vapor al estilo de Connecticut, sándwiches y acompañamientos en East Main Street","website":"https://klamayssteamedcheeseburgers.com/","sourceUrl":"https://klamayssteamedcheeseburgers.com/locations/","checkedOn":"2026-10-25"},
  {"name":"Taino Smokehouse Prime","cuisine":"Smoked barbecue, dry-aged steaks and house-made pasta on East Main Street","cuisineEs":"Barbacoa ahumada, cortes de carne madurados y pasta casera en East Main Street","website":"https://tainosmokehouse.com/","sourceUrl":"https://tainosmokehouse.com/contact","checkedOn":"2026-10-25"},
  {"name":"Violi's Restaurant","cuisine":"Italian-American dining and private events overlooking Hunter Golf Club","cuisineEs":"Cocina italoestadounidense y eventos privados con vistas a Hunter Golf Club","website":"https://violisrestaurant.com/","sourceUrl":"https://violisrestaurant.com/contact/","checkedOn":"2026-10-25"},
  {"name":"Lido's Restaurant & Pizzeria","cuisine":"Italian pasta, pizza and classic entrées on Pomeroy Avenue","cuisineEs":"Pastas italianas, pizzas y platos tradicionales en Pomeroy Avenue","website":"https://lidositalian.com/","sourceUrl":"https://lidositalian.com/","checkedOn":"2026-10-25"},
 ],
 // North Haven: operator websites verified 2026-10-25 for town/address and offerings.
 // Editorial dining directory, not Joey's personal Top Picks; no ratings or hours asserted.
 'north-haven': [
  {"name":"La Lupa Ristorante","cuisine":"Italian dining and brick-oven pizza on Washington Avenue","cuisineEs":"Cocina italiana y pizza al horno de ladrillo en Washington Avenue","website":"https://lalupact.com/","sourceUrl":"https://lalupact.com/","checkedOn":"2026-10-25"},
  {"name":"Ludal Italian Restaurant","cuisine":"Contemporary Italian dining, catering and private events on Broadway","cuisineEs":"Cocina italiana contemporánea, catering y eventos privados en Broadway","website":"https://www.ludalct.com/","sourceUrl":"https://www.ludalct.com/visit","checkedOn":"2026-10-25"},
  {"name":"Bellini's Italian Restaurant & Pizza","cuisine":"Italian meals, pizza and banquet dining on Broadway","cuisineEs":"Platos italianos, pizza y banquetes en Broadway","website":"https://www.bellinisnorthhaven.com/","sourceUrl":"https://www.bellinisnorthhaven.com/","checkedOn":"2026-10-25"},
  {"name":"J Roo's Restaurant","cuisine":"Family-owned restaurant with pizza, American and Italian dishes, and group dining","cuisineEs":"Restaurante familiar con pizza, platos estadounidenses e italianos y comidas para grupos","website":"https://www.jroosrestaurant.com/","sourceUrl":"https://www.jroosrestaurant.com/visit","checkedOn":"2026-10-25"},
  {"name":"Giulio's Pizza Restaurant & Catering","cuisine":"Pizza, Italian specialties and catering on Middletown Avenue","cuisineEs":"Pizza, especialidades italianas y catering en Middletown Avenue","website":"https://giuliospizza.com/","sourceUrl":"https://giuliospizza.com/contact/","checkedOn":"2026-10-25"},
 ],
 // Naugatuck restaurant locations and operator websites checked 2026-10-24.
 // Editorial listings only; no invented hours, ratings or personal Joey endorsements.
 'naugatuck': [
  {"name":"Jesse Camille's Restaurant","cuisine":"American restaurant with indoor dining, a brookside patio and private-event menus","cuisineEs":"Restaurante estadounidense con comedor interior, terraza junto al arroyo y menús para eventos","website":"https://www.jessecamilles.com/","sourceUrl":"https://www.jessecamilles.com/contact","checkedOn":"2026-10-24"},
  {"name":"La Casita Mexican Restaurant & Cantina","cuisine":"Family-run Mexican restaurant serving tacos, fajitas and traditional dishes","cuisineEs":"Restaurante mexicano familiar con tacos, fajitas y platos tradicionales","website":"https://www.lacasitact.com/","sourceUrl":"https://www.lacasitact.com/","checkedOn":"2026-10-24"},
  {"name":"Salvadorenos Restaurant","cuisine":"Salvadoran restaurant on Rubber Avenue with casual dine-in and takeout","cuisineEs":"Restaurante salvadoreño en Rubber Avenue con servicio informal y comida para llevar","website":"https://salvadorenosrestaurant.com/","sourceUrl":"https://salvadorenosrestaurant.com/","checkedOn":"2026-10-24"},
  {"name":"The Hub Wood Burning Pizza Bar","cuisine":"Wood-fired pizza bar on Church Street with casual dining","cuisineEs":"Bar de pizzas al horno de leña en Church Street con ambiente informal","website":"https://www.thehubpizzabar.com/","sourceUrl":"https://www.thehubpizzabar.com/contact-us/","checkedOn":"2026-10-24"},
  {"name":"The Station Restaurant & Bar","cuisine":"Water Street restaurant and bar with dining, catering and private events","cuisineEs":"Restaurante y bar en Water Street con comedor, catering y eventos privados","website":"https://www.stationrestaurantbar.com/","sourceUrl":"https://www.stationrestaurantbar.com/","checkedOn":"2026-10-24"},
 ],
 // Bethany restaurant locations rechecked 2026-10-24 via operator sites/ordering pages and a recent local deli listing.
 // Pronto Pizza at 696 Amity Road is distinct from outdated Bethany Restaurant & Pizza listings at that address.
 // No ratings, hours, or personal Joey endorsements are asserted. Evan's is a deli, not a full-service restaurant.
 'bethany': [
  {"name":"Country Corner Restaurant","cuisine":"Family-run Bethany diner with breakfast, sandwiches and American comfort dishes","cuisineEs":"Restaurante familiar en Bethany con desayunos, sándwiches y platos caseros estadounidenses","website":"https://www.countrycornerct.com/","sourceUrl":"https://www.countrycornerct.com/","checkedOn":"2026-10-24"},
  {"name":"Teddy B's Restaurant & Pizzeria","cuisine":"Breakfast, Greek and Italian-American plates, grinders and pizza","cuisineEs":"Desayunos, platos griegos e italoestadounidenses, bocadillos y pizza","website":"https://www.toasttab.com/local/order/teddy-bs-restaurant-136-amity-road","sourceUrl":"https://www.toasttab.com/local/order/teddy-bs-restaurant-136-amity-road","checkedOn":"2026-10-24"},
  {"name":"Apizza Grande Bethany","cuisine":"Apizza, calzones, grinders and Italian-American pasta dishes","cuisineEs":"Apizza, calzones, bocadillos y platos de pasta italoestadounidenses","website":"https://apizzagrandebethany.com/","sourceUrl":"https://apizzagrandebethany.com/","checkedOn":"2026-10-24"},
  {"name":"Pronto Pizza","cuisine":"Bethany pizza shop offering pies and casual takeout","cuisineEs":"Pizzería de Bethany con pizzas y comida informal para llevar","website":"https://www.prontopizzabethany.com/","sourceUrl":"https://www.prontopizzabethany.com/menu","checkedOn":"2026-10-24"},
  {"name":"Evan's Deli & Grocery LLC","cuisine":"Bethany deli counter with breakfast sandwiches and prepared subs","cuisineEs":"Mostrador de delicatessen en Bethany con sándwiches de desayuno y bocadillos preparados","sourceUrl":"https://www.restaurantji.com/ct/bethany/steven-s-deli-and-grocery-llc-/","checkedOn":"2026-10-24"},
 ],
 // Milford locations and cuisine checked on official restaurant sites 2026-10-29; editorial listings, not Joey's personal picks.
 'milford': [
  {name:"Stonebridge Restaurant",cuisine:"Waterfront American and seafood dining at 50 Daniel Street",cuisineEs:"Cocina estadounidense y mariscos junto al agua en 50 Daniel Street",website:"https://stonebridgerestaurant.com/",sourceUrl:"https://stonebridgerestaurant.com/",checkedOn:"2026-11-01"},
  {name:"Dockside Brewery",cuisine:"Waterfront brewery and restaurant at 40 Bridgeport Avenue",cuisineEs:"Cervecería y restaurante junto al agua en 40 Bridgeport Avenue",website:"https://docksidebrewery.com/",sourceUrl:"https://docksidebrewery.com/contact",checkedOn:"2026-11-01"},
  {name:"SBC Restaurant & Beer Bar",cuisine:"American restaurant and craft beer bar at 33 New Haven Avenue",cuisineEs:"Restaurante estadounidense y bar de cerveza artesanal en 33 New Haven Avenue",website:"https://www.sbcrestaurants.com/",sourceUrl:"https://www.sbcrestaurants.com/about",checkedOn:"2026-11-01"},
  {name:"Bin 100 Restaurant",cuisine:"Italian and Mediterranean-inspired dining",cuisineEs:"Cocina de inspiración italiana y mediterránea",website:"https://www.bin100.com/",sourceUrl:"https://www.bin100.com/",checkedOn:"2026-11-01"},
  {name:"Gusto Trattoria",cuisine:"Northern Italian-style restaurant and private dining",cuisineEs:"Restaurante de estilo italiano del norte y salones privados",website:"https://gustotrattoria.com/",sourceUrl:"https://gustotrattoria.com/",checkedOn:"2026-11-01"}
 ],
 // Manchester restaurants and town locations checked against their official sites 2026-10-23; editorial listings, not personal picks.
 'manchester': [
  {
    "name": "The Main Pub",
    "cuisine": "American comfort food, pub fare and live music",
    "cuisineEs": "Comida casera estadounidense, platos de pub y música en vivo",
    "website": "https://mainpub.com/",
    "sourceUrl": "https://mainpub.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Trattoria Toscana",
    "cuisine": "Italian-inspired dinner and pasta",
    "cuisineEs": "Cenas y pastas de inspiración italiana",
    "website": "https://www.trattoriatoscanact.com/",
    "sourceUrl": "https://www.trattoriatoscanact.com/hours-and-location/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Mulberry Street Pizza",
    "cuisine": "Pizza, Italian-American dishes and pub fare",
    "cuisineEs": "Pizza, platos italoestadounidenses y comida de pub",
    "website": "https://www.themulb.com/",
    "sourceUrl": "https://www.themulb.com/contact-us",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Cafe Aura",
    "cuisine": "Italian steakhouse and contemporary dining",
    "cuisineEs": "Restaurante italiano de carnes y cocina contemporánea",
    "website": "https://www.cafeaura.com/",
    "sourceUrl": "https://www.cafeaura.com/locations/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "The Hollow at Manchester Country Club",
    "cuisine": "American appetizers, burgers, sandwiches and daily specials",
    "cuisineEs": "Entrantes estadounidenses, hamburguesas, sándwiches y especialidades del día",
    "website": "https://thehollowatmcc.com/",
    "sourceUrl": "https://thehollowatmcc.com/",
    "checkedOn": "2026-10-23"
  }
],
 // Glastonbury businesses and locations checked on official restaurant websites 2026-10-23; editorial listings, not Joey personal picks.
 'glastonbury': [
  {
    "name": "J. Gilbert's Wood-Fired Steaks & Seafood",
    "cuisine": "Wood-fired steakhouse and seafood",
    "cuisineEs": "Restaurante de carnes a la leña y mariscos",
    "website": "https://www.jgilberts.com/location/jgilberts-glastonbury/",
    "sourceUrl": "https://www.jgilberts.com/location/jgilberts-glastonbury/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Max Fish",
    "cuisine": "Seafood and raw bar with additional American dishes",
    "cuisineEs": "Mariscos y barra de ostras con otros platos estadounidenses",
    "website": "https://www.maxfishct.com/",
    "sourceUrl": "https://www.maxfishct.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Bricco Trattoria",
    "cuisine": "Rustic Italian cooking and wood-fired pizza",
    "cuisineEs": "Cocina italiana rústica y pizza al horno de leña",
    "website": "https://billygrant.com/",
    "sourceUrl": "https://billygrant.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Sayulita",
    "cuisine": "Mexican-inspired restaurant in South Glastonbury",
    "cuisineEs": "Restaurante de inspiración mexicana en South Glastonbury",
    "website": "https://www.cantinasayulita.com/",
    "sourceUrl": "https://www.cantinasayulita.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Plan b Glastonbury",
    "cuisine": "American burgers and pub-style dishes",
    "cuisineEs": "Hamburguesas estadounidenses y platos de bar",
    "website": "https://burgersbeerbourbon.com/glastonbury/",
    "sourceUrl": "https://burgersbeerbourbon.com/glastonbury/",
    "checkedOn": "2026-10-23"
  }
],
 // Rocky Hill restaurant locations and cuisines verified 2026-10-23 against official restaurant websites; not Joey personal picks.
 'rocky-hill': [
  {
    "name": "Salute Rocky Hill",
    "cuisine": "Italian-American pasta and contemporary comfort dishes",
    "cuisineEs": "Pastas italoestadounidenses y platos contemporáneos",
    "website": "https://saluterockyhill.com/",
    "sourceUrl": "https://saluterockyhill.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Carbone's Prime",
    "cuisine": "Steakhouse with Italian classics and seafood",
    "cuisineEs": "Restaurante de carnes con clásicos italianos y mariscos",
    "website": "https://www.carbonesprime.com/",
    "sourceUrl": "https://www.carbonesprime.com/location/carbones-prime/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Kob Jai Pho and Thai Restaurant",
    "cuisine": "Thai cooking and Vietnamese-style pho",
    "cuisineEs": "Cocina tailandesa y sopa pho de estilo vietnamita",
    "website": "https://www.kobjaithai.com/",
    "sourceUrl": "https://www.kobjaithai.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Saybrook Fish House",
    "cuisine": "New England seafood and American classics",
    "cuisineEs": "Mariscos de Nueva Inglaterra y platos estadounidenses clásicos",
    "website": "https://saybrookfishhouse.com/",
    "sourceUrl": "https://saybrookfishhouse.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Wood-n-Tap Rocky Hill",
    "cuisine": "Casual American bar-and-grill food",
    "cuisineEs": "Comida informal estadounidense de bar y parrilla",
    "website": "https://woodntap.com/locations/rocky-hill",
    "sourceUrl": "https://woodntap.com/locations/rocky-hill",
    "checkedOn": "2026-10-23"
  }
],
  // Wethersfield restaurant locations and cuisines checked against official websites 2026-10-23; no ratings or personal endorsements.
  'wethersfield': [
  {
    "name": "The Charles",
    "cuisine": "Contemporary American restaurant in Old Wethersfield",
    "cuisineEs": "Restaurante de cocina estadounidense contemporánea en Old Wethersfield",
    "website": "https://www.thecharlesct.com/",
    "sourceUrl": "https://www.thecharlesct.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Lucky Lou's Bar and Grill",
    "cuisine": "American bar-and-grill fare in a historic Main Street house",
    "cuisineEs": "Platos estadounidenses de bar y parrilla en una casa histórica de Main Street",
    "website": "https://www.luckylousbarandgrill.com/",
    "sourceUrl": "https://www.luckylousbarandgrill.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Village Pizza Restaurant",
    "cuisine": "Greek-style pizza, grinders and pasta",
    "cuisineEs": "Pizza al estilo griego, sándwiches tipo grinder y pasta",
    "website": "https://villagepizzact.com/",
    "sourceUrl": "https://villagepizzact.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Heirloom Market at Comstock Ferre",
    "cuisine": "Café and market with sandwiches, soups, salads and baked goods",
    "cuisineEs": "Cafetería y mercado con sándwiches, sopas, ensaladas y productos de panadería",
    "website": "https://www.heirloommkt.com/",
    "sourceUrl": "https://www.heirloommkt.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "River: A Waterfront Restaurant & Bar",
    "cuisine": "Connecticut River waterfront dining with Italian-inspired dishes",
    "cuisineEs": "Restaurante junto al río Connecticut con platos de inspiración italiana",
    "website": "https://riverontheriver.com/",
    "sourceUrl": "https://riverontheriver.com/",
    "checkedOn": "2026-10-23"
  }
],
  // Middletown restaurant locations and cuisines checked against official sites 2026-10-23; no ratings or personal endorsements.
  'middletown': [
    {"name":"MONDO","cuisine":"Brick-oven New York-style pizza, panini and pasta","cuisineEs":"Pizza estilo neoyorquino al horno de ladrillo, paninis y pastas","website":"https://www.mondomiddletown.com/","sourceUrl":"https://www.mondomiddletown.com/","checkedOn":"2026-10-23"},
    {"name":"Krust Pizza Bar","cuisine":"Wood-fired pizza and bourbon bar","cuisineEs":"Pizza al horno de leña y bar de bourbon","website":"https://krustpizzabar.com/","sourceUrl":"https://krustpizzabar.com/","checkedOn":"2026-10-23"},
    {"name":"Luce Restaurant","cuisine":"Tuscan-inspired Italian and contemporary American cuisine","cuisineEs":"Cocina italiana inspirada en Toscana y platos estadounidenses contemporáneos","website":"https://lucect.com/","sourceUrl":"https://lucect.com/about/","checkedOn":"2026-10-23"},
    {"name":"Taino Smokehouse","cuisine":"Smoked barbecue meats and comfort food","cuisineEs":"Carnes ahumadas a la barbacoa y platos caseros","website":"https://tainosmokehouse.com/","sourceUrl":"https://www.tainosmokehouse.com/Middletown/MiddletownHome","checkedOn":"2026-10-23"},
    {"name":"Esca Restaurant & Wine Bar","cuisine":"Italian restaurant and wine bar","cuisineEs":"Restaurante italiano y bar de vinos","website":"https://escact.com/","sourceUrl":"https://escact.com/","checkedOn":"2026-10-23"},
  ],
  // Canton restaurants verified on their own websites 2026-10-23; no ratings or endorsements.
  'canton': [
    {"name":"LaSalle Market & Deli","cuisine":"Breakfast, deli sandwiches and market fare","cuisineEs":"Desayunos, sándwiches de deli y platos de mercado","website":"https://lasallemarket.com/","sourceUrl":"https://lasallemarket.com/","checkedOn":"2026-10-23"},
    {"name":"Crown & Hammer Restaurant & Pub","cuisine":"American pub dining in Collinsville","cuisineEs":"Cocina estadounidense de pub en Collinsville","website":"https://crownandhammer.com/","sourceUrl":"https://crownandhammer.com/hours-location/","checkedOn":"2026-10-23"},
    {"name":"Mercato Italian Kitchen & Bar","cuisine":"Contemporary Italian dishes and bar","cuisineEs":"Platos italianos contemporáneos y bar","website":"https://www.mercatoitaliankitchen.com/locations/canton","sourceUrl":"https://www.mercatoitaliankitchen.com/locations/canton","checkedOn":"2026-10-23"},
    {"name":"American Flatbread","cuisine":"Wood-fired flatbread pizzas","cuisineEs":"Pizzas artesanales al horno de leña","website":"https://canton.americanflatbread.com/","sourceUrl":"https://canton.americanflatbread.com/","checkedOn":"2026-10-23"},
    {"name":"Saybrook Fish House","cuisine":"Seafood and American dining","cuisineEs":"Mariscos y cocina estadounidense","website":"https://www.saybrookfishhousecanton.com/","sourceUrl":"https://www.saybrookfishhousecanton.com/","checkedOn":"2026-10-23"},
  ],
  // Avon restaurant locations and cuisines verified on restaurant-owned websites 2026-10-23.
  'avon': [
    {"name":"The North House","cuisine":"Modern New England and American dining","cuisineEs":"Cocina moderna de Nueva Inglaterra y estadounidense","website":"https://thenorthhouse.com/","sourceUrl":"https://thenorthhouse.com/","checkedOn":"2026-10-23"},
    {"name":"Max A Mia Ristorante","cuisine":"Italian bistro, pasta and stone-oven pizza","cuisineEs":"Bistró italiano, pastas y pizza al horno de piedra","website":"https://www.maxamiaristorante.com/","sourceUrl":"https://www.maxamiaristorante.com/","checkedOn":"2026-10-23"},
    {"name":"Market Place Kitchen & Bar","cuisine":"Farm-to-table American cooking and brunch","cuisineEs":"Cocina estadounidense de la granja a la mesa y brunch","website":"https://marketplacekitchenbar.com/locations/avon","sourceUrl":"https://marketplacekitchenbar.com/locations/avon","checkedOn":"2026-10-23"},
    {"name":"Max Burger","cuisine":"American burgers and gastropub fare","cuisineEs":"Hamburguesas estadounidenses y cocina de gastropub","website":"https://maxburgerbar.com/","sourceUrl":"https://maxburgerbar.com/","checkedOn":"2026-10-23"},
    {"name":"Seasons Restaurant & Tap Room","cuisine":"Seasonal American dining at Avon Old Farms Hotel","cuisineEs":"Cocina estadounidense de temporada en Avon Old Farms Hotel","website":"https://www.avonoldfarmshotel.com/dine","sourceUrl":"https://www.avonoldfarmshotel.com/dine","checkedOn":"2026-10-23"},
  ],
  // Simsbury restaurant location and cuisine verified on official sites 2026-10-23.
  'simsbury': [
    {"name":"Metro Bis","cuisine":"Contemporary American bistro","cuisineEs":"Bistró de cocina estadounidense contemporánea","website":"https://metrobis.com/","sourceUrl":"https://metrobis.com/","checkedOn":"2026-10-23"},
    {"name":"Abigail's Grille & Wine Bar","cuisine":"Modern American and continental dining","cuisineEs":"Cocina estadounidense moderna y continental","website":"https://abigailsgrill.com/","sourceUrl":"https://abigailsgrill.com/","checkedOn":"2026-10-23"},
    {"name":"Old Well Tavern","cuisine":"Casual American tavern and comfort food","cuisineEs":"Taberna informal de cocina estadounidense y platos caseros","website":"https://oldwelltavern.com/","sourceUrl":"https://oldwelltavern.com/","checkedOn":"2026-10-23"},
    {"name":"Maple Tree Cafe","cuisine":"Italian dishes, pasta and burgers","cuisineEs":"Platos italianos, pastas y hamburguesas","website":"https://www.mapletreecafe.com/","sourceUrl":"https://www.mapletreecafe.com/","checkedOn":"2026-10-23"},
    {"name":"Pop Over Eatery","cuisine":"Breakfast, brunch and sandwiches","cuisineEs":"Desayunos, brunch y sándwiches","website":"https://popovereatery.toast.site/visit-us","sourceUrl":"https://popovereatery.toast.site/visit-us","checkedOn":"2026-10-23"},
  ],
  // Farmington locations and cuisines checked on restaurant-owned websites 2026-10-23.
  'farmington': [
    {"name":"Fork & Fire","cuisine":"Contemporary American restaurant and bar","cuisineEs":"Restaurante y bar de cocina estadounidense contemporánea","website":"https://www.forkandfire.net/","sourceUrl":"https://www.forkandfire.net/","checkedOn":"2026-10-23"},
    {"name":"Butchers & Bakers","cuisine":"Coal-fired pizza, American fare and brunch","cuisineEs":"Pizza al horno de carbón, cocina estadounidense y brunch","website":"https://www.butchersandbakers.com/","sourceUrl":"https://www.butchersandbakers.com/","checkedOn":"2026-10-23"},
    {"name":"Piccolo Arancio","cuisine":"Italian bistro and pasta","cuisineEs":"Bistró italiano y pastas","website":"https://piccoloarancio.com/","sourceUrl":"https://piccoloarancio.com/","checkedOn":"2026-10-23"},
    {"name":"Naples Pizza","cuisine":"Neapolitan-style pizza, calzones and sandwiches","cuisineEs":"Pizza estilo napolitano, calzones y sándwiches","website":"https://www.naplespizza.net/story","sourceUrl":"https://www.naplespizza.net/story","checkedOn":"2026-10-23"},
    {"name":"Bamboo Asian Cuisine","cuisine":"Chinese, Thai and Japanese dishes","cuisineEs":"Platos chinos, tailandeses y japoneses","website":"https://www.bamboofarmington.com/","sourceUrl":"https://www.bamboofarmington.com/","checkedOn":"2026-10-23"},
  ],
  // Greenwich locations and menus checked on each restaurant's official website 2026-10-23.
  'greenwich': [
    {"name":"Harvest Wine Bar & Restaurant","cuisine":"Seasonal American cooking and wine bar","cuisineEs":"Cocina estadounidense de temporada y bar de vinos","website":"https://harvestwinebar.com/greenwich/index.php","sourceUrl":"https://harvestwinebar.com/greenwich/index.php","checkedOn":"2026-10-23"},
    {"name":"Elm Street Oyster House","cuisine":"Seafood and oyster bar","cuisineEs":"Mariscos y bar de ostras","website":"https://www.elmstreetoysterhouse.com/","sourceUrl":"https://www.elmstreetoysterhouse.com/","checkedOn":"2026-10-23"},
    {"name":"Townhouse","cuisine":"Modern seasonal American cuisine","cuisineEs":"Cocina estadounidense moderna de temporada","website":"https://www.townhousegreenwich.com/","sourceUrl":"https://www.townhousegreenwich.com/","checkedOn":"2026-10-23"},
    {"name":"Miku Sushi","cuisine":"Japanese sushi and cooked dishes","cuisineEs":"Sushi japonés y platos cocinados","website":"https://mikugreenwich.com/about.html","sourceUrl":"https://mikugreenwich.com/about.html","checkedOn":"2026-10-23"},
    {"name":"Mediterraneo","cuisine":"Mediterranean seafood, pasta and brick-oven pizza","cuisineEs":"Cocina mediterránea con mariscos, pasta y pizza al horno de ladrillo","website":"https://www.zhospitalitygroup.com/meditteraneo/home","sourceUrl":"https://www.zhospitalitygroup.com/meditteraneo/home","checkedOn":"2026-10-23"},
  ],
  // Westport restaurant locations and cuisines checked on business-owned websites 2026-10-23.
  'westport': [
    {"name":"The Cottage","cuisine":"Seasonal modern American cuisine","cuisineEs":"Cocina estadounidense contemporánea de temporada","website":"https://www.thecottage.kitchen/westport","sourceUrl":"https://www.thecottage.kitchen/westport","checkedOn":"2026-10-23"},
    {"name":"Kawa Ni","cuisine":"Japanese izakaya-inspired noodles, rice bowls and small plates","cuisineEs":"Platos pequeños, fideos y arroz inspirados en las izakayas japonesas","website":"https://www.kawaniwestport.com/about","sourceUrl":"https://www.kawaniwestport.com/about","checkedOn":"2026-10-23"},
    {"name":"bartaco Westport","cuisine":"Tacos and Latin-inspired street food","cuisineEs":"Tacos y comida callejera de inspiración latinoamericana","website":"https://bartaco.com/location/westport/","sourceUrl":"https://bartaco.com/location/westport/","checkedOn":"2026-10-23"},
    {"name":"The Whelk","cuisine":"Seafood and coastal American cuisine","cuisineEs":"Mariscos y cocina estadounidense costera","website":"https://thewhelkwestport.com/contact","sourceUrl":"https://thewhelkwestport.com/contact","checkedOn":"2026-10-23"},
    {"name":"OKO Westport","cuisine":"Contemporary Japanese cuisine and sushi","cuisineEs":"Cocina japonesa contemporánea y sushi","website":"https://okokitchen.com/westport","sourceUrl":"https://okokitchen.com/westport","checkedOn":"2026-10-23"},
  ],

  // Fairfield restaurant locations and cuisines checked on business-owned websites 2026-10-23.
  'fairfield': [
    {"name":"Barcelona Wine Bar","cuisine":"Spanish tapas and Mediterranean small plates","cuisineEs":"Tapas españolas y platos pequeños mediterráneos","website":"https://barcelonawinebar.com/location/fairfield/","sourceUrl":"https://barcelonawinebar.com/location/fairfield/","checkedOn":"2026-10-23"},
    {"name":"Sally's Apizza","cuisine":"New Haven-style apizza","cuisineEs":"Apizza al estilo de New Haven","website":"https://sallysapizza.com/locations/fairfield/","sourceUrl":"https://sallysapizza.com/locations/fairfield/","checkedOn":"2026-10-23"},
    {"name":"Colony Grill","cuisine":"Thin-crust bar pizza","cuisineEs":"Pizza fina estilo bar","website":"https://colonygrill.com/locations","sourceUrl":"https://colonygrill.com/locations","checkedOn":"2026-10-23"},
    {"name":"Geronimo Tequila Bar and Southwest Grill","cuisine":"Southwestern American and Mexican-inspired cuisine","cuisineEs":"Cocina del suroeste estadounidense con influencia mexicana","website":"https://www.geronimobarandgrill.com/","sourceUrl":"https://www.geronimobarandgrill.com/","checkedOn":"2026-10-23"},
    {"name":"Brick Walk Tavern","cuisine":"Seasonal American tavern fare","cuisineEs":"Platos estadounidenses de temporada estilo taberna","website":"https://www.brickwalktavern.com/","sourceUrl":"https://www.brickwalktavern.com/","checkedOn":"2026-10-23"},
  ],

  // Redding and Georgetown addresses and cuisines verified against business-owned sites, 2026-10-23.
  'redding': [
    {"name":"The Redding Roadhouse","cuisine":"American pub fare and seasonal entrees","cuisineEs":"Comida de pub estadounidense y platos de temporada","website":"https://www.thereddingroadhouse.com/","sourceUrl":"https://www.thereddingroadhouse.com/","checkedOn":"2026-10-23"},
    {"name":"Milestone Georgetown","cuisine":"American comfort food and wood-fired pizza","cuisineEs":"Platos caseros estadounidenses y pizza al horno de leña","website":"https://www.milestonect.com/location/milestone-georgetown/","sourceUrl":"https://www.milestonect.com/location/milestone-georgetown/","checkedOn":"2026-10-23"},
    {"name":"Wire Mill Saloon & Barbecue","cuisine":"Smoked barbecue and American sides","cuisineEs":"Barbacoa ahumada y acompañamientos estadounidenses","website":"https://wiremillbbq.com/","sourceUrl":"https://wiremillbbq.com/","checkedOn":"2026-10-23"},
    {"name":"The Georgetown Owl","cuisine":"Market café and contemporary restaurant","cuisineEs":"Café de mercado y restaurante contemporáneo","website":"https://www.georgetownowl.com/","sourceUrl":"https://www.georgetownowl.com/","checkedOn":"2026-10-23"},
    {"name":"Lombardi's Trattoria","cuisine":"Italian trattoria and pizza","cuisineEs":"Trattoria italiana y pizza","website":"https://www.lombarditrattoria.com/","sourceUrl":"https://www.lombarditrattoria.com/","checkedOn":"2026-10-23"},
  ],

  // Wilton locations and cuisine verified against restaurant-owned sites on 2026-10-23.
  'wilton': [
    {"name":"Orem's Diner","cuisine":"Classic American diner, breakfast and comfort food","cuisineEs":"Diner estadounidense clásico, desayunos y platos caseros","website":"https://oremsdiner.com/","sourceUrl":"https://oremsdiner.com/","checkedOn":"2026-10-23"},
    {"name":"Little Pub Wilton","cuisine":"American pub food and burgers","cuisineEs":"Comida de pub estadounidense y hamburguesas","website":"https://littlepub.com/wilton","sourceUrl":"https://littlepub.com/wilton","checkedOn":"2026-10-23"},
    {"name":"Bianco Rosso Wine Bar & Restaurant","cuisine":"Contemporary Italian and wine bar","cuisineEs":"Cocina italiana contemporánea y bar de vinos","website":"https://www.biancorossorestaurantandbar.com/","sourceUrl":"https://www.biancorossorestaurantandbar.com/","checkedOn":"2026-10-23"},
    {"name":"Craft 14 Kitchen + Bar","cuisine":"New American kitchen and bar","cuisineEs":"Cocina estadounidense contemporánea y bar","website":"https://www.craft14wilton.com/","sourceUrl":"https://www.craft14wilton.com/about/","checkedOn":"2026-10-23"},
    {"name":"BALDANZA at the Schoolhouse","cuisine":"Seasonal American farm-to-table","cuisineEs":"Cocina estadounidense de temporada y de la granja a la mesa","website":"https://baldanzarestaurants.com/","sourceUrl":"https://baldanzarestaurants.com/","checkedOn":"2026-10-23"},
  ],

  // New Canaan restaurant names, towns and cuisines checked against official business websites, 2026-10-23.
  'new-canaan': [
    {name:"Elm Restaurant",cuisine:"Seasonal New American",cuisineEs:"Nueva cocina estadounidense de temporada",website:"https://www.elmrestaurant.com/",sourceUrl:"https://www.elmrestaurant.com/about/",checkedOn:'2026-10-23'},
    {name:"Gates Restaurant & Bar",cuisine:"Modern American comfort food",cuisineEs:"Cocina casera estadounidense moderna",website:"https://gatesrestaurant.com/",sourceUrl:"https://gatesrestaurant.com/",checkedOn:'2026-10-23'},
    {name:"Solé Restaurant",cuisine:"Italian and Mediterranean",cuisineEs:"Italiana y mediterránea",website:"https://www.zhospitalitygroup.com/sole/home",sourceUrl:"https://www.zhospitalitygroup.com/sole/home",checkedOn:'2026-10-23'},
    {name:"Farmer's Table",cuisine:"Seasonal farm-to-table American",cuisineEs:"Cocina estadounidense de temporada con productos frescos",website:"https://farmerstablenc.com/",sourceUrl:"https://farmerstablenc.com/contact-us/",checkedOn:'2026-10-23'},
    {name:"Chef Luis Restaurant",cuisine:"Contemporary global fusion",cuisineEs:"Fusión internacional contemporánea",website:"https://www.chefluis.com/",sourceUrl:"https://www.chefluis.com/",checkedOn:'2026-10-23'},
  ],
  // Darien restaurant locations and cuisines verified against each business's official site, 2026-10-23.
  'darien': [
    {name:"The Goose",cuisine:"American bistro and tavern",cuisineEs:"Bistró y taberna de cocina estadounidense",website:"https://goosedarien.com/",sourceUrl:"https://goosedarien.com/contact/",checkedOn:'2026-10-23'},
    {name:"Bodega Taco Bar",cuisine:"Modern Mexican and tacos",cuisineEs:"Cocina mexicana moderna y tacos",website:"https://bodegatacobar.com/",sourceUrl:"https://bodegatacobar.com/locations",checkedOn:'2026-10-23'},
    {name:"Ten Twenty Post",cuisine:"Seafood, oyster bar and European bistro",cuisineEs:"Mariscos, ostras y bistró europeo",website:"https://www.tentwentypost.com/",sourceUrl:"https://www.tentwentypost.com/",checkedOn:'2026-10-23'},
    {name:"Post Corner Pizza",cuisine:"Pizza and Italian-American",cuisineEs:"Pizza y cocina italoestadounidense",website:"https://www.postcornerpizza.com/",sourceUrl:"https://www.postcornerpizza.com/",checkedOn:'2026-10-23'},
    {name:"Rory's Restaurant",cuisine:"American pub and comfort food",cuisineEs:"Pub estadounidense y platos tradicionales",website:"https://www.rorys.net/",sourceUrl:"https://www.rorys.net/",checkedOn:'2026-10-23'},
  ],
  'ridgefield': [
    {name:"Bailey's Backyard",cuisine:"American farm-to-table",cuisineEs:"Cocina estadounidense de la granja a la mesa",website:"https://baileysbackyard.com/",sourceUrl:"https://baileysbackyard.com/",checkedOn:'2026-10-23'},
    {name:"TerraSole Ristorante",cuisine:"Italian and wood-fired specialties",cuisineEs:"Italiana y especialidades al horno de leña",website:"https://terrasoleridgefield.com/",sourceUrl:"https://terrasoleridgefield.com/contact",checkedOn:'2026-10-23'},
    {name:"850 Degrees",cuisine:"Wood-fired pizza and Italian",cuisineEs:"Pizza al horno de leña y cocina italiana",website:"https://850degrees.com/",sourceUrl:"https://850degrees.com/",checkedOn:'2026-10-23'},
    {name:"The Hideaway",cuisine:"American gastropub",cuisineEs:"Gastropub de cocina estadounidense",website:"https://thehideawayridgefield.com/",sourceUrl:"https://thehideawayridgefield.com/",checkedOn:'2026-10-23'},
    {name:"Tablao Wine Bar & Restaurant",cuisine:"Spanish tapas and wine bar",cuisineEs:"Tapas españolas y bar de vinos",website:"https://tablaowinebar.com/ridgefield/",sourceUrl:"https://tablaowinebar.com/ridgefield/contact-us/",checkedOn:'2026-10-23'},
  ],
  'brookfield': [
    {name:"O'Connor's Public House",cuisine:"Irish pub and American",cuisineEs:"Pub irlandés y cocina estadounidense",website:"https://www.oconnorspublichouse.com/",sourceUrl:"https://www.oconnorspublichouse.com/locations/",checkedOn:'2026-10-23'},
    {name:"Portobello Italian Restaurant",cuisine:"Italian",cuisineEs:"Italiana",website:"https://portobelloct.com/",sourceUrl:"https://portobelloct.com/",checkedOn:'2026-10-23'},
    {name:"Housaku Asian Fusion",cuisine:"Chinese, Japanese, Thai and sushi",cuisineEs:"China, japonesa, tailandesa y sushi",website:"https://www.housakubrookfield.com/",sourceUrl:"https://www.housakubrookfield.com/locations",checkedOn:'2026-10-23'},
    {name:"Hacienda Don Manuel",cuisine:"Mexican",cuisineEs:"Mexicana",website:"https://www.haciendadonmanuel.com/",sourceUrl:"https://www.haciendadonmanuel.com/contact-us/",checkedOn:'2026-10-23'},
    {name:"BarNaan",cuisine:"Indian restaurant and cocktail bar",cuisineEs:"Restaurante indio y coctelería",website:"https://barnaanct.com/",sourceUrl:"https://barnaanct.com/",checkedOn:'2026-10-23'},
  ],

  'bethel': [
    {name:"La Zingara",cuisine:"Regional Italian",cuisineEs:"Italiana regional",website:"https://www.lazingara.com/",sourceUrl:"https://lazingara.com/about.php",checkedOn:'2026-10-23'},
    {name:"Broken Symmetry",cuisine:"Brewpub and American comfort food",cuisineEs:"Cervecería artesanal y comida casera estadounidense",website:"https://www.brokensymmetrybrew.com/",sourceUrl:"https://www.brokensymmetrybrew.com/lunchdinner",checkedOn:'2026-10-23'},
    {name:"House of Yoshida",cuisine:"Japanese grill and sushi",cuisineEs:"Parrilla japonesa y sushi",website:"https://www.houseofyoshida.com/",sourceUrl:"https://www.houseofyoshida.com/",checkedOn:'2026-10-23'},
    {name:"Bora Restaurant",cuisine:"New American",cuisineEs:"Nueva cocina estadounidense",website:"https://www.borarestaurant.com/",sourceUrl:"https://www.borarestaurant.com/",checkedOn:'2026-10-23'},
    {name:"Famous Pizza",cuisine:"Pizza and Italian-American",cuisineEs:"Pizza y cocina italoestadounidense",website:"https://famouspizzabethel.com/",sourceUrl:"https://famouspizzabethel.com/",checkedOn:'2026-10-23'},
  ],
  'newtown': [
    {name:"Sal e Pepe Contemporary Italian Bistro",cuisine:"Northern Italian and contemporary Italian",cuisineEs:"Italiana del norte y contemporánea",website:"https://www.salepeperestaurant.com/",sourceUrl:"https://www.salepeperestaurant.com/",checkedOn:'2026-10-23'},
    {name:"Barnwood Grill - Newtown",cuisine:"Contemporary American",cuisineEs:"Cocina estadounidense contemporánea",website:"https://www.barnwoodgrill.com/location/connecticut/",sourceUrl:"https://www.barnwoodgrill.com/location/connecticut/",checkedOn:'2026-10-23'},
    {name:"Jewel of Himalaya",cuisine:"Himalayan, Nepalese and Tibetan",cuisineEs:"Cocina del Himalaya, nepalí y tibetana",website:"https://www.jewelofhimalayact.com/",sourceUrl:"https://www.jewelofhimalayact.com/",checkedOn:'2026-10-23'},
    {name:"Good Old Days Pizzeria & Cocktail Den",cuisine:"Artisan pizza",cuisineEs:"Pizza artesanal",website:"https://www.goodolddayspizza.com/",sourceUrl:"https://www.goodolddayspizza.com/",checkedOn:'2026-10-23'},
    {name:"Nouveau Monde",cuisine:"New American bistro",cuisineEs:"Bistró de nueva cocina estadounidense",website:"https://www.nouveaumondesandyhook.com/",sourceUrl:"https://www.nouveaumondesandyhook.com/",checkedOn:'2026-10-23'},
  ],
  'monroe': [
    {name:"Monroe Diner",cuisine:"American diner and all-day breakfast",cuisineEs:"Restaurante estadounidense y desayunos durante todo el día",website:"https://monroediner.com/",sourceUrl:"https://monroediner.com/",checkedOn:'2026-10-23'},
    {name:"El Gallo de Oro",cuisine:"Mexican",cuisineEs:"Mexicana",website:"https://www.elgallodeorotogo.com/",sourceUrl:"https://www.elgallodeorotogo.com/",checkedOn:'2026-10-23'},
    {name:"Osteria Romana Monroe",cuisine:"Italian and Roman-style pasta",cuisineEs:"Italiana y pasta al estilo romano",website:"https://osteriaromana.com/monroe",sourceUrl:"https://osteriaromana.com/monroe",checkedOn:'2026-10-23'},
    {name:"Vazzy's Osteria",cuisine:"Italian and pizza",cuisineEs:"Italiana y pizza",website:"https://vazzysosteria.com/",sourceUrl:"https://vazzysosteria.com/",checkedOn:'2026-10-23'},
    {name:"Bella Rosa Pizzeria Ristorante",cuisine:"Italian, pizza and Portuguese dishes",cuisineEs:"Italiana, pizza y platos portugueses",website:"https://www.bellarosapizza.com/",sourceUrl:"https://www.bellarosapizza.com/",checkedOn:'2026-10-23'},
  ],
  'shelton': [
    {name:"Spotted Horse Tavern - Shelton",cuisine:"American tavern",cuisineEs:"Taberna de cocina estadounidense",website:"https://spottedhorsetavernct.com/shelton/",sourceUrl:"https://spottedhorsetavernct.com/shelton/",checkedOn:'2026-10-23'},
    {name:"Ritrovo",cuisine:"Italian and pizza",cuisineEs:"Cocina italiana y pizza",website:"https://ritrovoshelton.com/",sourceUrl:"https://ritrovoshelton.com/",checkedOn:'2026-10-23'},
    {name:"Il Palio",cuisine:"Italian and Tuscan",cuisineEs:"Cocina italiana y toscana",website:"https://ilpalioct.com/",sourceUrl:"https://ilpalioct.com/",checkedOn:'2026-10-23'},
    {name:"Tacomida",cuisine:"Mexican and tacos",cuisineEs:"Cocina mexicana y tacos",website:"https://tacomidashelton.com/",sourceUrl:"https://tacomidashelton.com/",checkedOn:'2026-10-23'},
    {name:"Market Place Kitchen & Bar",cuisine:"Contemporary American",cuisineEs:"Cocina estadounidense contemporánea",website:"https://marketplacekitchenbar.com/locations/shelton",sourceUrl:"https://marketplacekitchenbar.com/locations/shelton",checkedOn:'2026-10-23'},
  ],
  'trumbull': [
    {name:"Antonio’s Kitchen & Bar",cuisine:"Italian",cuisineEs:"Cocina italiana",website:"https://antoniostrumbull.com/",sourceUrl:"https://antoniostrumbull.com/",checkedOn:'2026-10-23'},
    {name:"Prime One Eleven",cuisine:"Steakhouse and New American",cuisineEs:"Restaurante de carnes y cocina estadounidense contemporánea",website:"https://primeoneeleven.com/",sourceUrl:"https://primeoneeleven.com/",checkedOn:'2026-10-23'},
    {name:"Old Towne Restaurant",cuisine:"American, Italian and pizza",cuisineEs:"Cocina estadounidense e italiana, y pizza",website:"https://www.oldtownerestaurant.net/",sourceUrl:"https://www.oldtownerestaurant.net/",checkedOn:'2026-10-23'},
    {name:"Mici Asian Bistro",cuisine:"Japanese, Chinese and Thai",cuisineEs:"Cocina japonesa, china y tailandesa",website:"https://www.miciasianbistro.com/",sourceUrl:"https://www.miciasianbistro.com/",checkedOn:'2026-10-23'},
    {name:"Mex On Main",cuisine:"Tex-Mex",cuisineEs:"Cocina tex-mex",website:"https://www.mexonmain.com/index.php",sourceUrl:"https://www.mexonmain.com/index.php",checkedOn:'2026-10-23'},
  ],
  // Cheshire restaurant names, menus and town locations rechecked against business-operated sites 2026-10-24. These are editorial listings, not personal recommendations.
  'cheshire': [
    {
      "name": "Rossini's Italian Restaurant & Pizza",
      "cuisine": "Italian classics, pasta and pizza",
      "cuisineEs": "Cocina italiana, pastas y pizza",
      "website": "https://cheshirerossini.com/",
      "sourceUrl": "https://cheshirerossini.com/contact-us/",
      "checkedOn": "2026-10-24"
    },
    {
      "name": "Pho & Spice",
      "cuisine": "Vietnamese pho and Thai dishes",
      "cuisineEs": "Sopas pho vietnamitas y platos tailandeses",
      "website": "https://www.phoandspice-ct.com/",
      "sourceUrl": "https://www.phoandspice-ct.com/",
      "checkedOn": "2026-10-24"
    },
    {
      "name": "Fuoco Coal Fired Apizza",
      "cuisine": "Coal-fired New Haven-style apizza",
      "cuisineEs": "Apizza al carbón al estilo de New Haven",
      "website": "https://fuocoapizza.com/",
      "sourceUrl": "https://fuocoapizza.com/contact/",
      "checkedOn": "2026-10-24"
    },
    {
      "name": "Viron Rondo Osteria",
      "cuisine": "Italian and Mediterranean dining",
      "cuisineEs": "Cocina italiana y mediterránea",
      "website": "https://www.vironrondoosteria.com/",
      "sourceUrl": "https://www.vironrondoosteria.com/",
      "checkedOn": "2026-10-24"
    },
    {
      "name": "Avanti Grille",
      "cuisine": "Italian classics and seasonal dishes",
      "cuisineEs": "Platos italianos clásicos y especialidades de temporada",
      "website": "https://www.avantigrille.com/",
      "sourceUrl": "https://www.avantigrille.com/contact",
      "checkedOn": "2026-10-24"
    }
  ],
  // Ansonia restaurants and city locations rechecked against each business's website on 2026-10-24; neutral listings, not Joey's personal picks.
  'ansonia': [
    {"name":"Relish Wine Bar & Grill","cuisine":"Contemporary New American comfort food, brunch and grill dishes","cuisineEs":"Cocina estadounidense contemporánea, brunch y platos a la parrilla","website":"https://www.relishwinebarandgrill.net/","sourceUrl":"https://www.relishwinebarandgrill.net/","checkedOn":"2026-10-24"},
    {"name":"Retro Bar & Char","cuisine":"Pizza, pub dishes and casual bar dining","cuisineEs":"Pizza, platos de pub y comida informal de bar","website":"https://www.retrobarandchar.com/","sourceUrl":"https://www.retrobarandchar.com/","checkedOn":"2026-10-24"},
    {"name":"Chifrijos Restaurant","cuisine":"Peruvian and Costa Rican fusion including lomo saltado and chifrijos","cuisineEs":"Fusión peruana y costarricense, incluido lomo saltado y chifrijos","website":"https://www.chifrijosct.com/","sourceUrl":"https://www.chifrijosct.com/about-us","checkedOn":"2026-10-24"},
    {"name":"Koi Sushi Hibachi Asian Fusion","cuisine":"Sushi, hibachi and Asian fusion dishes","cuisineEs":"Sushi, hibachi y platos de fusión asiática","website":"https://www.koiasianfusionct.com/","sourceUrl":"https://www.koiasianfusionct.com/","checkedOn":"2026-10-24"},
    {"name":"Bangkok Room Ansonia","cuisine":"Thai restaurant and takeaway","cuisineEs":"Restaurante tailandés y comida para llevar","website":"https://bangkokroomansonia.com/","sourceUrl":"https://bangkokroomansonia.com/","checkedOn":"2026-10-24"},
  ],
  // Beacon Falls businesses and town locations checked 2026-10-24 on business-operated sites or their direct ordering pages.
  // New Harvest and Beacon Falls Tavern both claim 57 S Main St; only the currently maintained tavern site is listed.
  // The Tap House online ordering hours appear inconsistent, so do not publish hours or claim real-time opening status.
  // Molly's is a bakery/cafe rather than a full-service restaurant. All entries are neutral editorial listings, not Joey's Top Picks.
  'beacon-falls': [
    {"name":"The Beacon Pizza Bar","cuisine":"New Haven-style pizza with housemade sausage","cuisineEs":"Pizza al estilo de New Haven con salchicha de elaboración propia","website":"https://www.thebeaconpizzabar.com/","sourceUrl":"https://www.thebeaconpizzabar.com/","checkedOn":"2026-10-24"},
    {"name":"Beacon Falls Tavern","cuisine":"Neighborhood tavern serving casual American food and ribs","cuisineEs":"Taberna de barrio con comida estadounidense informal y costillas","website":"https://beaconfallstavern.com/","sourceUrl":"https://beaconfallstavern.com/","checkedOn":"2026-10-24"},
    {"name":"The Original Antonio's","cuisine":"Italian-American restaurant with pizza, pasta and classic entrees","cuisineEs":"Restaurante italoestadounidense con pizza, pasta y platos tradicionales","website":"https://www.theoriginalantoniosmenu.com/","sourceUrl":"https://www.theoriginalantoniosmenu.com/","checkedOn":"2026-10-24"},
    {"name":"Rocco's Pizza","cuisine":"Pizza, grinders, pasta and Italian-American dinners","cuisineEs":"Pizza, sándwiches tipo grinder, pasta y cenas italoestadounidenses","website":"https://www.roccospizzaofct.com/","sourceUrl":"https://www.roccospizzaofct.com/","checkedOn":"2026-10-24"},
    {"name":"The Tap House","cuisine":"American pub food, burgers and draft beer","cuisineEs":"Comida de pub estadounidense, hamburguesas y cerveza de barril","sourceUrl":"https://www.toasttab.com/local/taphouse-29-north-main-street/r-ac098b10-d239-4e06-98bf-45a4471c8013","checkedOn":"2026-10-24"},
    {"name":"Molly's Bakery","cuisine":"Local bakery and cafe with sourdough breads and pastries","cuisineEs":"Panadería y cafetería local con panes de masa madre y repostería","website":"https://www.mollysbakeryct.com/","sourceUrl":"https://www.mollysbakeryct.com/s/instagram","checkedOn":"2026-10-24"},
  ],
  // Seymour listings reverified 2026-10-24 using direct business pages or identifiable online ordering menus; editorial listings only, not personal Top Picks.
  'seymour': [
    {"name":"Thai Dish","cuisine":"Thai and Southeast Asian dishes, curries and noodles","cuisineEs":"Platos tailandeses y del sudeste asiático, curris y fideos","sourceUrl":"https://food.orders.co/thaidishct","checkedOn":"2026-10-24"},
    {"name":"Dock 34","cuisine":"Seasonal outdoor Housatonic River bar and grill, burgers and seafood","cuisineEs":"Bar y parrilla de temporada al aire libre junto al río Housatonic, hamburguesas y mariscos","website":"https://www.dock34seymour.com/","sourceUrl":"https://www.dock34seymour.com/","checkedOn":"2026-10-24"},
    {"name":"First Street Apizza","cuisine":"Apizza, calzones and Italian-American pasta dishes","cuisineEs":"Apizza, calzones y platos de pasta italoestadounidenses","website":"https://firststreetapizza.com/","sourceUrl":"https://firststreetapizza.com/","checkedOn":"2026-10-24"},
    {"name":"Alberto's","cuisine":"Italian-American pizza, Sicilian pies, pasta and grinders","cuisineEs":"Pizza italoestadounidense, pizza siciliana, pasta y sándwiches tipo grinder","website":"https://www.albertospizzact.com/","sourceUrl":"https://www.albertospizzact.com/","checkedOn":"2026-10-24"},
    {"name":"Train Station Pizza","cuisine":"Pizza, hot-oil pies, pasta and Italian-American entrees","cuisineEs":"Pizza, pizzas con aceite picante, pasta y platos italoestadounidenses","website":"https://www.seymourtrainstationpizza.com/","sourceUrl":"https://www.seymourtrainstationpizza.com/","checkedOn":"2026-10-24"},
  ],
  // Derby restaurant locations and menus checked 2026-10-24. Four direct business sites; Roseland is supported by a third-party directory because the available roseland-apizza.com page explicitly says it is unofficial.
  // Editorial directory only: none are Joey's personal Top Picks. No ratings or opening hours asserted.
  'derby': [
    {"name":"Roseland Apizza","cuisine":"New Haven-area apizza and Italian dishes","cuisineEs":"Apizza del área de New Haven y platos italianos","sourceUrl":"https://www.superpages.com/derby-ct/bpp/roseland-apizza-9720605","checkedOn":"2026-10-24"},
    {"name":"Dew Drop Inn","cuisine":"Pub food, wings and burgers","cuisineEs":"Comida de bar, alitas y hamburguesas","website":"https://dewdropinnct.com/","sourceUrl":"https://dewdropinnct.com/","checkedOn":"2026-10-24"},
    {"name":"Twisted Vine Restaurant","cuisine":"Italian-inspired dining in a historic former bank building","cuisineEs":"Cocina de inspiración italiana en un antiguo banco histórico","website":"https://twistedvinerestaurant.com/","sourceUrl":"https://twistedvinerestaurant.com/","checkedOn":"2026-10-24"},
    {"name":"Tipsy Tomato Bar and Pizzeria","cuisine":"Thin-crust pizza, Italian dinners and casual bar fare","cuisineEs":"Pizza de masa fina, cenas italianas y platos informales de bar","website":"https://tipsytomatopizzeria.com/","sourceUrl":"https://tipsytomatopizzeria.com/","checkedOn":"2026-10-24"},
    {"name":"River Rock Tavern","cuisine":"American tavern food, lunch and dinner","cuisineEs":"Comida estadounidense de taberna, almuerzos y cenas","website":"https://riverrocktavern.com/","sourceUrl":"https://riverrocktavern.com/","checkedOn":"2026-10-24"},
  ],  'chester': [
    {"name":"Grano Arso","cuisine":"Italian","cuisineEs":"Cocina italiana","sourceUrl":"https://www.visitchesterct.com/dining","checkedOn":"2026-10-21"},
    {"name":"River Tavern","cuisine":"Seasonal American","cuisineEs":"Cocina estadounidense de temporada","sourceUrl":"https://www.visitchesterct.com/dining","checkedOn":"2026-10-21"},
    {"name":"OTTO Pizza","cuisine":"Wood-fired pizza","cuisineEs":"Pizza al horno de leña","sourceUrl":"https://www.visitchesterct.com/dining","checkedOn":"2026-10-21"},
    {"name":"Thai Riverside","cuisine":"Thai","cuisineEs":"Cocina tailandesa","sourceUrl":"https://www.visitchesterct.com/dining","checkedOn":"2026-10-21"},
    {"name":"The Brushmill","cuisine":"American","cuisineEs":"Cocina estadounidense","sourceUrl":"https://www.visitchesterct.com/dining","checkedOn":"2026-10-21"},
  ],
  'old-saybrook': [
    {"name":"Fresh Salt","cuisine":"Coastal American","cuisineEs":"Cocina estadounidense de la costa","sourceUrl":"https://ctvisit.com/listings/town-old-saybrook","checkedOn":"2026-10-21"},
    {"name":"La Marea","cuisine":"Italian","cuisineEs":"Cocina italiana","sourceUrl":"https://ctvisit.com/listings/town-old-saybrook","checkedOn":"2026-10-21"},
    {"name":"The Essex","cuisine":"Modern American","cuisineEs":"Cocina estadounidense moderna","sourceUrl":"https://ctvisit.com/listings/town-old-saybrook","checkedOn":"2026-10-21"},
    {"name":"Zhang’s Restaurant","cuisine":"Asian","cuisineEs":"Cocina asiática","sourceUrl":"https://ctvisit.com/listings/town-old-saybrook","checkedOn":"2026-10-21"},
    {"name":"Otter Cove Restaurant & Bar","cuisine":"American","cuisineEs":"Cocina estadounidense","sourceUrl":"https://ctvisit.com/listings/town-old-saybrook","checkedOn":"2026-10-21"},
  ],
  'stratford': [
    {"name":"Outriggers Restaurant","cuisine":"Seafood and American waterfront dining","cuisineEs":"Mariscos y cocina estadounidense junto al agua","website":"https://outriggersrestaurant.com/","sourceUrl":"https://outriggersrestaurant.com/","checkedOn":"2026-10-21"},
    {"name":"Sitting Duck Tavern","cuisine":"New American tavern","cuisineEs":"Taberna de cocina estadounidense contemporánea","website":"https://www.sittingducktavern.com/","sourceUrl":"https://www.sittingducktavern.com/stratford","checkedOn":"2026-10-21"},
    {"name":"Station House Wine Bar & Grill","cuisine":"American grill and Japanese sushi","cuisineEs":"Parrilla estadounidense y sushi japonés","website":"https://stationhousewinebargrill.com/","sourceUrl":"https://stationhousewinebargrill.com/about/","checkedOn":"2026-10-21"},
    {"name":"Joey C's Boathouse","cuisine":"Seafood, Mexican-inspired dishes and American comfort food","cuisineEs":"Mariscos, platos de inspiración mexicana y comida casera estadounidense","website":"https://www.joeycsboathouse.com/","sourceUrl":"https://www.joeycsboathouse.com/","checkedOn":"2026-10-21"},
    {"name":"Acapulcos Mexican Restaurant","cuisine":"Mexican","cuisineEs":"Cocina mexicana","website":"https://acapulcos.net/","sourceUrl":"https://acapulcos.net/mexican-restaurant-locations/stratford-ct/","checkedOn":"2026-10-21"},
  ],
  // Hamden restaurant locations checked 2026-10-24 against the five restaurants' official sites. Luce's site mentions a future Wallingford location; Hamden remains listed as its current address at review time.
  'hamden': [
    {"name":"Mikro Depot","cuisine":"Craft-beer gastropub with small plates, sandwiches and hearty dishes","cuisineEs":"Gastropub con cerveza artesanal, tapas, sándwiches y platos abundantes","website":"https://www.mikrodepot.com/","sourceUrl":"https://www.mikrodepot.com/eat","checkedOn":"2026-10-24"},
    {"name":"Cafe Amici","cuisine":"Italian-American dining with pasta, seafood and private events","cuisineEs":"Cocina italoestadounidense con pasta, mariscos y eventos privados","website":"https://amicirestaurantgroup.com/","sourceUrl":"https://amicirestaurantgroup.com/","checkedOn":"2026-10-24"},
    {"name":"Bangkok Boulevard","cuisine":"Thai cooking, curries and noodle dishes","cuisineEs":"Cocina tailandesa, curris y platos de fideos","website":"https://www.bangkokblvd.com/","sourceUrl":"https://www.bangkokblvd.com/","checkedOn":"2026-10-24"},
    {"name":"Playwright Irish Pub","cuisine":"Irish pub fare, American dishes and live music","cuisineEs":"Platos de pub irlandés, cocina estadounidense y música en vivo","website":"https://www.playwrightirishpub.com/","sourceUrl":"https://www.playwrightirishpub.com/about-us","checkedOn":"2026-10-24"},
    {"name":"Ristorante Luce","cuisine":"Italian restaurant with pasta, steaks and a wine-focused menu","cuisineEs":"Restaurante italiano con pasta, carnes y una amplia selección de vinos","website":"https://ristoranteluce.net/","sourceUrl":"https://ristoranteluce.net/","checkedOn":"2026-10-24"},
  ],
  // Madison restaurant locations and cuisine verified on official business websites 2026-10-24; neutral editorial directory, not Joey's personal picks.
  'madison': [
    {"name":"Cafe Allegre","cuisine":"Italian and Mediterranean dinner dishes","cuisineEs":"Platos italianos y mediterráneos para cenar","website":"https://www.cafeallegre.com/","sourceUrl":"https://www.cafeallegre.com/","checkedOn":"2026-10-24"},
    {"name":"Amato's Pizza & Pasta","cuisine":"High-temperature pizza, house-made pasta and Italian takeout","cuisineEs":"Pizza al horno de alta temperatura, pasta casera y comida italiana para llevar","website":"https://www.amatospizzapasta.com/","sourceUrl":"https://www.amatospizzapasta.com/","checkedOn":"2026-10-24"},
    {"name":"Bar Bouchée","cuisine":"French bistro cooking inspired by traditional Lyonnaise fare","cuisineEs":"Cocina de bistró francés inspirada en la tradición de Lyon","website":"https://barbouchee.com/","sourceUrl":"https://barbouchee.com/","checkedOn":"2026-10-24"},
    {"name":"The Wharf Restaurant","cuisine":"Seasonal New England coastal dining at Madison Beach Hotel","cuisineEs":"Cocina costera de Nueva Inglaterra de temporada en Madison Beach Hotel","website":"https://thewharfmadison.com/","sourceUrl":"https://thewharfmadison.com/","checkedOn":"2026-10-24"},
    {"name":"Donahue's Madison Beach Grille","cuisine":"American pub fare, burgers, steaks and seafood","cuisineEs":"Comida de pub estadounidense, hamburguesas, carnes y mariscos","website":"https://donahuesmadisonbeachgrille.com/","sourceUrl":"https://donahuesmadisonbeachgrille.com/our-story/","checkedOn":"2026-10-24"},
  ],
  // Guilford restaurant locations and menus rechecked on official business sites 2026-10-24; neutral editorial listings, not Joey's Top Picks.
  'guilford': [
    {"name":"South Lane Bistro","cuisine":"Contemporary American bistro dining with seasonal ingredients","cuisineEs":"Cocina contemporánea estadounidense con ingredientes de temporada","website":"https://www.southlanebistro.com/","sourceUrl":"https://www.southlanebistro.com/","checkedOn":"2026-10-24"},
    {"name":"Quattro's Italian Restaurant and Wine Bar","cuisine":"Northern Italian cuisine with Italian-Latin fusion and tapas","cuisineEs":"Cocina del norte de Italia con fusión italo-latina y tapas","website":"https://www.quattrositalian.com/","sourceUrl":"https://www.quattrositalian.com/","checkedOn":"2026-10-24"},
    {"name":"The Guilford Bistro","cuisine":"Italian regional dishes, pasta and modern bistro cooking","cuisineEs":"Platos regionales italianos, pasta y cocina de bistró moderna","website":"https://www.theguilfordbistro.com/","sourceUrl":"https://www.theguilfordbistro.com/","checkedOn":"2026-10-24"},
    {"name":"Pasta Avest & Pizzeria","cuisine":"Pizza, pasta, sandwiches and Italian-American classics","cuisineEs":"Pizza, pasta, sándwiches y clásicos italoestadounidenses","website":"https://www.pastaavest.com/","sourceUrl":"https://www.pastaavest.com/","checkedOn":"2026-10-24"},
    {"name":"Kamana Fine Indian Cuisine","cuisine":"Indian and Nepalese dishes, including momos and curries","cuisineEs":"Platos de la India y Nepal, incluidos momos y curris","website":"https://www.kamanacuisine.com/","sourceUrl":"https://www.kamanacuisine.com/","checkedOn":"2026-10-24"},
  ],  // East Haven businesses and town addresses checked against official restaurant sites 2026-10-24; editorial suggestions only.
  'east-haven': [
    {"name":"Bistro Mediterranean & Tapas Bar","cuisine":"Mediterranean dishes and Spanish-style tapas","cuisineEs":"Platos mediterráneos y tapas de estilo español","website":"https://www.bistromediterraneanandtapasbar.com/east-haven","sourceUrl":"https://www.bistromediterraneanandtapasbar.com/","checkedOn":"2026-10-24"},
    {"name":"Tolli's Apizza","cuisine":"Brick-oven apizza, pasta and Italian-American food","cuisineEs":"Apizza al horno de ladrillo, pasta y cocina italoestadounidense","website":"https://www.tolliseasthaven.com/","sourceUrl":"https://www.tolliseasthaven.com/","checkedOn":"2026-10-24"},
    {"name":"Transilvania Restaurant and Bar","cuisine":"Romanian and Eastern European specialties","cuisineEs":"Especialidades rumanas y de Europa del Este","website":"https://transilvaniact.com/","sourceUrl":"https://transilvaniact.com/contact/","checkedOn":"2026-10-24"},
    {"name":"Sandpiper Restaurant","cuisine":"Shoreline seafood, steak, pasta and American favorites","cuisineEs":"Mariscos de la costa, carnes, pasta y platos estadounidenses","website":"https://sandpiper-easthaven.com/","sourceUrl":"https://sandpiper-easthaven.com/","checkedOn":"2026-10-24"},
    {"name":"The Lobster Shack","cuisine":"Waterfront seafood, lobster rolls and seasonal dishes","cuisineEs":"Mariscos junto al agua, bocadillos de langosta y platos de temporada","website":"https://www.connecticutlobster.com/","sourceUrl":"https://www.connecticutlobster.com/location/the-lobster-shack/","checkedOn":"2026-10-24"},
  ],
  'new-haven': [
    {"name":"Sally’s Apizza","cuisine":"New Haven-style pizza","cuisineEs":"Pizza estilo New Haven","sourceUrl":"https://visitnewhaven.com/places/sallys-apizza/","checkedOn":"2026-10-21"},
    {"name":"Modern Apizza","cuisine":"New Haven-style pizza","cuisineEs":"Pizza estilo New Haven","sourceUrl":"https://visitnewhaven.com/events/national-pizza-day/","checkedOn":"2026-10-21"},
    {"name":"Zeneli Pizzeria","cuisine":"Neapolitan pizza","cuisineEs":"Pizza napolitana","sourceUrl":"https://visitnewhaven.com/wp-content/uploads/2024/04/New-Haven-Visitors-Guide-2024-FINAL.pdf","checkedOn":"2026-10-21"},
    {"name":"Rawa","cuisine":"Middle Eastern and Mediterranean","cuisineEs":"Cocina de Oriente Medio y del Mediterráneo","sourceUrl":"https://visitnewhaven.com/wp-content/uploads/2024/04/New-Haven-Visitors-Guide-2024-FINAL.pdf","checkedOn":"2026-10-21"},
    {"name":"Olea","cuisine":"Spanish and Mediterranean","cuisineEs":"Cocina española y mediterránea","sourceUrl":"https://visitnewhaven.com/wp-content/uploads/2024/04/New-Haven-Visitors-Guide-2024-FINAL.pdf","checkedOn":"2026-10-21"},
  ],
  // West Haven restaurant locations and cuisine checked 2026-10-23 against official business websites or Visit New Haven. Neutral editorial directory, not Joey endorsements.
  'west-haven': [
    {"name":"Zuppardi’s Apizza","cuisine":"New Haven-style apizza from the original West Haven location","cuisineEs":"Apizza al estilo de New Haven en su local original de West Haven","website":"https://zuppardisapizza.com/west-haven/","sourceUrl":"https://zuppardisapizza.com/west-haven/","checkedOn":"2026-10-23"},
    {"name":"Biagetti’s Restaurant","cuisine":"Family-owned Italian restaurant with pasta and classic entrees","cuisineEs":"Restaurante italiano familiar con pastas y platos clásicos","website":"https://biagettis.com/","sourceUrl":"https://biagettis.com/","checkedOn":"2026-10-23"},
    {"name":"Duffy’s Tavern","cuisine":"Irish pub and restaurant serving comfort food and brunch","cuisineEs":"Pub irlandés y restaurante con platos caseros y brunch","website":"https://duffystavern.net/","sourceUrl":"https://duffystavern.net/","checkedOn":"2026-10-23"},
    {"name":"Stowe’s Seafood","cuisine":"Seafood market and casual shorefront seafood meals","cuisineEs":"Mercado de mariscos y comidas informales de pescado y mariscos junto a la costa","website":"https://stowesseafoodct.com/","sourceUrl":"https://stowesseafoodct.com/","checkedOn":"2026-10-23"},
    {"name":"Jerri’s Luncheonette","cuisine":"Breakfast and lunch in West Haven, including Colombian-inspired options","cuisineEs":"Desayunos y almuerzos en West Haven, con opciones de inspiración colombiana","sourceUrl":"https://visitnewhaven.com/places/jerris-luncheonette/","checkedOn":"2026-10-23"},
  ],
  // Branford restaurants checked 2026-10-23 against restaurant websites and Visit New Haven; editorial directory, not personal endorsements.
  'branford': [
  {
    "name": "Lenny's Indian Head Inn",
    "cuisine": "New England seafood and American classics in Indian Neck",
    "cuisineEs": "Mariscos de Nueva Inglaterra y platos clásicos estadounidenses en Indian Neck",
    "website": "https://www.lennysnow.com/",
    "sourceUrl": "https://www.lennysnow.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Dockside Seafood and Grill",
    "cuisine": "Seasonal seafood and waterfront dining",
    "cuisineEs": "Mariscos de temporada y comidas junto al agua",
    "sourceUrl": "https://visitnewhaven.com/places/dockside-restaurant/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Rossitto's Ristorante",
    "cuisine": "Italian pasta and contemporary American dishes",
    "cuisineEs": "Pastas italianas y platos estadounidenses contemporáneos",
    "website": "https://www.rossittos.com/",
    "sourceUrl": "https://www.rossittos.com/",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Jalapeño Heaven",
    "cuisine": "Mexican dishes, tacos and fajitas",
    "cuisineEs": "Cocina mexicana, tacos y fajitas",
    "website": "https://jalapeno-heaven.com/",
    "sourceUrl": "https://jalapeno-heaven.com/jalapeno-dr-menu-2022-fall.pdf",
    "checkedOn": "2026-10-23"
  },
  {
    "name": "Rosso Vino",
    "cuisine": "Italian dining and pasta near the Branford shoreline",
    "cuisineEs": "Cocina italiana y pastas cerca de la costa de Branford",
    "website": "https://rossovino.net/",
    "sourceUrl": "https://rossovino.net/contact/",
    "checkedOn": "2026-10-23"
  }
],
  // Orange restaurants and Orange addresses rechecked 2026-10-24 against official business websites; neutral editorial listings, not personal Top Picks.
  'orange': [
    {"name":"Andini's Restaurant","cuisine":"Italian-American pasta, pizza and catering","cuisineEs":"Pastas y pizzas italoestadounidenses y servicio de banquetes","website":"https://andinisrestaurant.com/","sourceUrl":"https://andinisrestaurant.com/","checkedOn":"2026-10-24"},
    {"name":"Coromandel Cuisine of India","cuisine":"South Indian and pan-Indian dishes, including vegetarian options","cuisineEs":"Cocina del sur de India y de otras regiones, con opciones vegetarianas","website":"https://www.coromandelorange.com/","sourceUrl":"https://www.coromandelorange.com/","checkedOn":"2026-10-24"},
    {"name":"Noodle House","cuisine":"Ramen, pho and Asian noodle dishes","cuisineEs":"Ramen, pho y platos asiáticos de fideos","website":"https://noodle-house.com/","sourceUrl":"https://noodle-house.com/","checkedOn":"2026-10-24"},
    {"name":"Ola Restaurant","cuisine":"Nuevo Latino cuisine and small plates","cuisineEs":"Cocina nuevo latina y platos para compartir","website":"https://www.olarestaurantct.com/orange/","sourceUrl":"https://www.olarestaurantct.com/orange/","checkedOn":"2026-10-24"},
    {"name":"Puerto Vallarta - Orange","cuisine":"Mexican cuisine, fresh guacamole and traditional dishes","cuisineEs":"Cocina mexicana, guacamole fresco y platos tradicionales","website":"https://puertovallartausa.com/orange","sourceUrl":"https://puertovallartausa.com/orange","checkedOn":"2026-10-24"},
  ],
 // Danbury: five restaurant-operated sites checked 2026-10-29 for Danbury locations and menus.
 // Neutral bilingual descriptions only; no ratings, hours or personal Top Picks.
 'danbury': [
  {"name":"Barbarie's Black Angus Grill","cuisine":"Steaks, seafood and American brunch or dinner at 5 Eagle Road","cuisineEs":"Carnes a la parrilla, mariscos y brunch o cenas estadounidenses en 5 Eagle Road","website":"https://www.blackangusdanbury.com/","sourceUrl":"https://www.blackangusdanbury.com/contact-us","checkedOn":"2026-10-29"},
  {"name":"Rosy Tomorrow's","cuisine":"American comfort-food restaurant with sandwiches and entrees at 15 Old Mill Plain Road","cuisineEs":"Restaurante de cocina casera estadounidense con sándwiches y platos principales en 15 Old Mill Plain Road","website":"https://www.rosytomorrows.com/","sourceUrl":"https://www.rosytomorrows.com/contact","checkedOn":"2026-10-29"},
  {"name":"Della Francesca","cuisine":"Northern Italian dining and pasta at 46 Mill Plain Road","cuisineEs":"Cocina del norte de Italia y pastas en 46 Mill Plain Road","website":"https://dellafrancescact.com/","sourceUrl":"https://dellafrancescact.com/","checkedOn":"2026-10-29"},
  {"name":"Market Place Kitchen & Bar - Danbury","cuisine":"Seasonal American farm-to-table meals and brunch at 33 Mill Plain Road","cuisineEs":"Cocina estadounidense de temporada con ingredientes de granjas y brunch en 33 Mill Plain Road","website":"https://marketplacekitchenbar.com/locations/danbury","sourceUrl":"https://marketplacekitchenbar.com/locations/danbury","checkedOn":"2026-10-29"},
  {"name":"Molly Darcy's Irish Pub - Danbury","cuisine":"Irish and American pub dishes at 39A Mill Plain Road","cuisineEs":"Platos de pub irlandés y estadounidense en 39A Mill Plain Road","website":"https://www.mollydarcy.com/mollysdanburyct","sourceUrl":"https://www.mollydarcy.com/mollysdanburyct","checkedOn":"2026-10-29"},
 ],
 // New Fairfield: five operator-branded restaurant/menu sites checked 2026-10-29 for New Fairfield addresses and food types.
 // Neutral directory only; no personal Top Picks, ratings, reviews or guaranteed operating hours.
 'new-fairfield': [
  {"name":"Portofino Restaurant & Pizzeria","cuisine":"Italian restaurant and pizzeria at 88 Route 37, with pizza, pasta and catering","cuisineEs":"Restaurante italiano y pizzería en 88 Route 37, con pizzas, pastas y servicio de catering","website":"https://portofino-ct.com/","sourceUrl":"https://portofino-ct.com/","checkedOn":"2026-10-29"},
  {"name":"Biscotti's Ristorante","cuisine":"Italian and seafood restaurant at 4 Cottontail Road, with dining, lounge and catering","cuisineEs":"Restaurante italiano y de mariscos en 4 Cottontail Road, con comedor, salón y catering","website":"https://www.biscottisristorante.net/","sourceUrl":"https://www.biscottisristorante.net/","checkedOn":"2026-10-29"},
  {"name":"Omakase","cuisine":"Sushi restaurant at 90 Route 39, offering dine-in, takeout and chef's-choice options","cuisineEs":"Restaurante de sushi en 90 Route 39, con servicio en mesa, para llevar y opciones a elección del chef","website":"https://omakasenewfairfield.com/","sourceUrl":"https://omakasenewfairfield.com/","checkedOn":"2026-10-29"},
  {"name":"Froggy's Sandwiches","cuisine":"Breakfast and lunch sandwich shop at 9 Brush Hill Road","cuisineEs":"Local de sándwiches para desayunos y almuerzos en 9 Brush Hill Road","website":"https://myfroggys.com/locations/froggys-new-fairfield-ct/","sourceUrl":"https://myfroggys.com/locations/froggys-new-fairfield-ct/","checkedOn":"2026-10-29"},
  {"name":"Burger Barn","cuisine":"Burger and hot-dog restaurant at 25 Route 37, also serving wings and shakes","cuisineEs":"Restaurante de hamburguesas y perritos calientes en 25 Route 37, también con alitas y batidos","website":"https://burgerbarn0733.s4shops.com/","sourceUrl":"https://burgerbarn0733.s4shops.com/","checkedOn":"2026-10-29"},
 ],
 // Weston has a limited in-town dining market. Only two current food-serving operators with directly verified sites as of 2026-10-29.
 // The former Lunch Box closed in 2025; do not list it as open or pad the directory with businesses from neighboring towns.
 // These are neutral editorial listings, not Joey's personal recommendations; no ratings or hours are asserted.
 'weston': [
  {"name":"The Chase","cuisine":"Neighborhood bar at 190 Weston Road with casual food; the former Lunch Box location","cuisineEs":"Bar de barrio en 190 Weston Road con comida informal; ocupa el antiguo local de Lunch Box","website":"https://www.thechasebar.com/","sourceUrl":"https://www.thechasebar.com/","checkedOn":"2026-10-29"},
  {"name":"Lily's Weston Market Deli","cuisine":"Prepared-food counter and deli at 190 Weston Road offering sandwiches, salads and hot and cold takeaway food; a market rather than a sit-down restaurant","cuisineEs":"Mostrador de comida preparada y delicatessen en 190 Weston Road con sándwiches, ensaladas y platos fríos y calientes para llevar; es un mercado, no un restaurante con servicio de mesa","website":"https://lilyswestonmarket.com/deli/","sourceUrl":"https://lilyswestonmarket.com/deli/","checkedOn":"2026-10-29"},
 ],
 // Bridgeport: five restaurant-operated websites checked 2026-10-29 for Bridgeport locations and current menus.
 // Neutral bilingual listings; no ratings, operating hours or Joey personal Top Picks.
 'bridgeport': [
  {"name":"Trattoria 'A Vucchella","cuisine":"Italian trattoria at 272 Fairfield Avenue with house-made pasta and wood-oven pizza","cuisineEs":"Trattoria italiana en 272 Fairfield Avenue con pasta casera y pizza al horno de leña","website":"https://avucchella.com/","sourceUrl":"https://avucchella.com/","checkedOn":"2026-10-29"},
  {"name":"Brewport Brewing Co.","cuisine":"Pizza, salads and locally brewed beer at 225 South Frontage Road","cuisineEs":"Pizza, ensaladas y cerveza elaborada en el local, en 225 South Frontage Road","website":"https://brewportct.com/","sourceUrl":"https://brewportct.com/","checkedOn":"2026-10-29"},
  {"name":"Ralph 'n' Rich's","cuisine":"Italian-American dining at 815 Main Street with classic pasta and entrees","cuisineEs":"Restaurante italoestadounidense en 815 Main Street con pastas y platos clásicos","website":"https://ralphnrichs.com/","sourceUrl":"https://ralphnrichs.com/contact","checkedOn":"2026-10-29"},
  {"name":"Joseph's Steakhouse","cuisine":"Traditional steakhouse at 360 Fairfield Avenue serving dry-aged prime beef","cuisineEs":"Restaurante de carnes en 360 Fairfield Avenue especializado en cortes de res madurados","website":"https://www.josephssteakhouse.com/","sourceUrl":"https://www.josephssteakhouse.com/","checkedOn":"2026-10-29"},
  {"name":"El Coquito","cuisine":"Family-operated Puerto Rican restaurant at 510 East Main Street serving traditional plates","cuisineEs":"Restaurante puertorriqueño familiar en 510 East Main Street con platos tradicionales","website":"https://www.elcoquitoct.com/","sourceUrl":"https://www.elcoquitoct.com/contact-us/","checkedOn":"2026-10-29"},
 ],
 // Harwinton: restaurant ordering page verified 2026-10-30; additional venues pending reliable current confirmation.
 'harwinton': [
  {"name":"Harwinton Pizza & Restaurant","cuisine":"Pizza, grinders and Italian-American dishes at 122 Litchfield Road","cuisineEs":"Pizza, sándwiches tipo grinder y platos italoestadounidenses en 122 Litchfield Road","website":"https://www.harwintonpizzarestaurant.com/","sourceUrl":"https://www.harwintonpizzarestaurant.com/","checkedOn":"2026-10-30"},
 ],
 // Torrington: five operator-verified restaurants checked 2026-10-30; no ratings or hours asserted.
 'torrington': [
  {"name":"Sasso's Coal Fired Pizza","cuisine":"Coal-fired pizza and Italian-American fare at 52 Main Street","cuisineEs":"Pizza al horno de carbón y cocina italoestadounidense en 52 Main Street","website":"https://www.sassoscoalfired.com/","sourceUrl":"https://www.sassoscoalfired.com/","checkedOn":"2026-10-30"},
  {"name":"Geppetto Osteria e Bisteccheria","cuisine":"Italian osteria and steakhouse at 24 East Main Street","cuisineEs":"Osteria italiana y restaurante de carnes en 24 East Main Street","website":"https://geppettoct.com/","sourceUrl":"https://geppettoct.com/contact-us","checkedOn":"2026-10-30"},
  {"name":"Sawyer's Restaurant & Bar","cuisine":"Caribbean-inspired restaurant and bar at 79 Center Street","cuisineEs":"Restaurante y bar de inspiración caribeña en 79 Center Street","website":"https://www.sawyersct.com/","sourceUrl":"https://www.sawyersct.com/","checkedOn":"2026-10-30"},
  {"name":"Ordinary Joe's North","cuisine":"Sports pub and grill at 823 New Harwinton Road","cuisineEs":"Bar deportivo y parrilla en 823 New Harwinton Road","website":"https://www.ordinaryjoesnorth.com/","sourceUrl":"https://www.ordinaryjoesnorth.com/","checkedOn":"2026-10-30"},
  {"name":"Winchester Restaurant","cuisine":"Steak, American dining and casual bar fare at 144 Wolcott Avenue","cuisineEs":"Carnes, cocina estadounidense y platos informales de bar en 144 Wolcott Avenue","website":"https://www.winchester-restaurant.com/","sourceUrl":"https://www.winchester-restaurant.com/","checkedOn":"2026-10-30"},
 ],
 // Litchfield: operator websites checked 2026-10-30 for name, food and location; no ratings, prices or hours asserted.
 'litchfield': [
  {"name":"West Street Grill","cuisine":"Seasonal New American dining at 43 West Street","cuisineEs":"Cocina estadounidense contemporánea de temporada en 43 West Street","website":"https://www.weststreetgrill.com/","sourceUrl":"https://www.weststreetgrill.com/","checkedOn":"2026-10-30"},
  {"name":"The Village Restaurant","cuisine":"Traditional American restaurant at 25 West Street","cuisineEs":"Restaurante de cocina estadounidense tradicional en 25 West Street","website":"https://www.villagelitchfield.com/","sourceUrl":"https://www.villagelitchfield.com/","checkedOn":"2026-10-30"},
  {"name":"Market Place Tavern Litchfield","cuisine":"American tavern food in a historic building at 7 North Street","cuisineEs":"Comida de taberna estadounidense en un edificio histórico en 7 North Street","website":"https://mptavern.com/litchfield/","sourceUrl":"https://mptavern.com/litchfield/","checkedOn":"2026-10-30"},
  {"name":"Meraki","cuisine":"Breakfast, sandwiches and bakery fare at 239 West Street","cuisineEs":"Desayunos, sándwiches y productos de panadería en 239 West Street","website":"https://www.merakifood.com/","sourceUrl":"https://www.merakifood.com/","checkedOn":"2026-10-30"},
  {"name":"Arethusa al tavolo","cuisine":"Seasonal American restaurant using Arethusa dairy products at 828 Bantam Road, Bantam (within Litchfield)","cuisineEs":"Restaurante estadounidense de temporada con lácteos Arethusa en 828 Bantam Road, Bantam (dentro de Litchfield)","website":"https://www.arethusaaltavolo.com/","sourceUrl":"https://www.arethusaaltavolo.com/","checkedOn":"2026-10-30"},
 ],

};
// Personal recommendations are separate from third-party ratings.
export const joeyTopPicks:Record<string,{name:string;note?:string;url?:string}[]> = {
  'cheshire': [
    {name:'Fuoco Coal Fired Apizza',note:'Joey’s personal pick for Cheshire. Coal-fired New Haven-style apizza.',url:'https://fuocoapizza.com/'},
  ],
  'branford': [
    {name:'Rosso Vino',note:'Joey’s personal pick for Branford.',url:'https://rossovino.net/'},
  ],
  'west-haven': [
    {name:'Zuppardi’s Apizza',note:'Joey’s personal pick for West Haven. A longtime favorite for classic New Haven-style apizza.',url:'https://zuppardisapizza.com/'},
  ],


};

// Deployment trigger test: no change to restaurant listings.
