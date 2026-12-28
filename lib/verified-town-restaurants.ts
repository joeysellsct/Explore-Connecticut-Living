// Editorial restaurant research, not endorsements or personal Top Picks.
// Research dates are recorded per listing in verifiedOn; there is no single dataset-wide verification date.
// A source URL and research date do not guarantee current operation or a successful live-site audit.
// Rendered on bilingual town pages; entries overlapping the main directory are deduplicated.
// Recheck operating status, address, menus and accessibility before publication.
export type VerifiedRestaurant = {
  name: string;
  address: string;
  cuisineEn: string;
  cuisineEs: string;
  descriptionEn: string;
  descriptionEs: string;
  sourceUrl: string;
  verifiedOn: string;
};
export const verifiedTownRestaurants: Record<string, VerifiedRestaurant[]> = {
  "new-britain": [
    {"name":"Capitol Lunch","address":"510 Main Street, New Britain, CT 06051","cuisineEn":"Hot dogs and burgers","cuisineEs":"Perritos calientes y hamburguesas","descriptionEn":"A Main Street counter serving locally made frankfurters, burgers and meat sauce.","descriptionEs":"Local de Main Street con salchichas de elaboración local, hamburguesas y salsa de carne.","sourceUrl":"https://www.capitollunch.com/","verifiedOn":"2026-12-27"},
    {"name":"Belvedere Café","address":"82 Broad Street, New Britain, CT 06053","cuisineEn":"Polish and European cuisine","cuisineEs":"Cocina polaca y europea","descriptionEn":"A Little Poland restaurant serving pierogi, stuffed cabbage and soups.","descriptionEs":"Restaurante de Little Poland con pierogi, repollo relleno y sopas.","sourceUrl":"https://www.belvederenewbritain.com/","verifiedOn":"2026-12-27"},
    {"name":"East Side Restaurant","address":"131 Dwight Street, New Britain, CT 06051","cuisineEn":"German cuisine","cuisineEs":"Cocina alemana","descriptionEn":"A family-operated German restaurant on Dwight Street with private event facilities.","descriptionEs":"Restaurante familiar alemán en Dwight Street con espacios para eventos privados.","sourceUrl":"https://eastsiderestaurant.com/","verifiedOn":"2026-12-27"},
    {"name":"Criollisimo Restaurant","address":"340 Arch Street, New Britain, CT 06051","cuisineEn":"Puerto Rican cuisine","cuisineEs":"Cocina puertorriqueña","descriptionEn":"An Arch Street restaurant serving mofongo, empanadillas and roast pork.","descriptionEs":"Restaurante de Arch Street con mofongo, empanadillas y pernil asado.","sourceUrl":"https://criollisimorestaurant.com/about","verifiedOn":"2026-12-27"},
    {"name":"Mae Kong Thai Restaurant","address":"26 Main Street, New Britain, CT 06051","cuisineEn":"Thai cuisine","cuisineEs":"Cocina tailandesa","descriptionEn":"A Main Street Thai restaurant offering noodle dishes and satay.","descriptionEs":"Restaurante tailandés de Main Street con platos de fideos y satay.","sourceUrl":"https://maekongthairestaurant.com/","verifiedOn":"2026-12-27"},
  ],
  // Hartford: five operator-sourced dining records; descriptions are editorial, not personal endorsements.
  hartford: [
    {"name":"Salute","address":"100 Trumbull Street, Hartford, CT 06103","cuisineEn":"Italian restaurant","cuisineEs":"Restaurante italiano","descriptionEn":"A downtown Italian restaurant with pasta and other Italian dishes; online menus include family meals to go.","descriptionEs":"Restaurante italiano del centro con pastas y otros platos italianos; sus menús en línea incluyen comidas familiares para llevar.","sourceUrl":"https://salutehartford.com/","verifiedOn":"2026-12-27"},
    {"name":"Max Downtown","address":"185 Asylum Street, Hartford, CT 06103","cuisineEn":"Contemporary fine dining","cuisineEs":"Alta cocina contemporánea","descriptionEn":"A downtown dining room in CityPlace offering lunch and dinner menus, with a separate tavern and bar menu.","descriptionEs":"Restaurante en CityPlace, en el centro, con menús de almuerzo y cena, además de un menú separado de taberna y bar.","sourceUrl":"https://www.maxdowntown.com/","verifiedOn":"2026-12-27"},
    {"name":"Trumbull Kitchen","address":"150 Trumbull Street, Hartford, CT 06103","cuisineEn":"Internationally inspired cuisine","cuisineEs":"Cocina de inspiración internacional","descriptionEn":"A downtown restaurant with globally inspired small plates and entrées and separate lunch and dinner menus.","descriptionEs":"Restaurante del centro con platos pequeños y principales de inspiración internacional, y menús separados de almuerzo y cena.","sourceUrl":"https://www.trumbullkitchen.com/","verifiedOn":"2026-12-27"},
    {"name":"Sorella","address":"901 Main Street, Hartford, CT 06103","cuisineEn":"Italian pasta and wood-fired pizza","cuisineEs":"Pasta italiana y pizza al horno de leña","descriptionEn":"An Italian restaurant on Main Street whose menu features house-made pasta, wood-fired pizzas and Italian entrées.","descriptionEs":"Restaurante italiano en Main Street cuyo menú ofrece pasta casera, pizzas al horno de leña y platos principales italianos.","sourceUrl":"https://sorellahartford.com/","verifiedOn":"2026-12-27"},
    {"name":"Sunberry Restaurant & Bar","address":"65 Pratt Street, Hartford, CT 06103","cuisineEn":"Korean and Asian-inspired dining","cuisineEs":"Cocina coreana y de inspiración asiática","descriptionEn":"A Pratt Street restaurant serving Korean dishes such as bibimbap; its website also lists catering services.","descriptionEs":"Restaurante de Pratt Street con platos coreanos como el bibimbap; su sitio web también indica servicios de catering.","sourceUrl":"https://sunberrycafe.com/","verifiedOn":"2026-12-27"},
  ],
  // East Hartford: five first-party sources, cross-checked against the municipal restaurant guide; no hours or ratings asserted.
  "east-hartford": [
    {"name":"Pho 501","address":"501 Main Street, Suite 5, East Hartford, CT 06118","cuisineEn":"Vietnamese noodle soups","cuisineEs":"Sopas vietnamitas de fideos","descriptionEn":"Vietnamese kitchen specializing in pho and other noodle soups, with takeout and delivery listed on its website.","descriptionEs":"Cocina vietnamita especializada en pho y otras sopas de fideos; su sitio web ofrece pedidos para llevar y entrega.","sourceUrl":"https://pho501.com/","verifiedOn":"2026-12-27"},
    {"name":"Square Peg Pizzeria","address":"130 Long Hill Street, East Hartford, CT 06108","cuisineEn":"Wood-fired pizza and Italian cuisine","cuisineEs":"Pizza al horno de leña y cocina italiana","descriptionEn":"The East Hartford location serves wood-fired pizza, pasta and other Italian dishes; its location page lists dine-in, pickup and delivery.","descriptionEs":"El local de East Hartford sirve pizzas al horno de leña, pastas y otros platos italianos; su página indica servicio en el local, recogida y entrega.","sourceUrl":"https://squarepegpizzeria.com/locations/east-hartford-ct/","verifiedOn":"2026-12-27"},
    {"name":"Mickey's Oceanic Grill","address":"119 Pitkin Street, East Hartford, CT 06108","cuisineEn":"Seafood restaurant","cuisineEs":"Restaurante de mariscos","descriptionEn":"A Pitkin Street seafood restaurant serving lobster rolls, chowder and other seafood dishes. Check the operator for current hours.","descriptionEs":"Restaurante de mariscos en Pitkin Street que ofrece bocadillos de langosta, sopa de almejas y otros platos de mariscos. Confirma el horario con el establecimiento.","sourceUrl":"https://www.mickeysoceanicgrill.com/","verifiedOn":"2026-12-27"},
    {"name":"Savvi's Pizza Restaurant","address":"1555 Main Street, East Hartford, CT","cuisineEn":"Pizza, sandwiches and American entrées","cuisineEs":"Pizza, sándwiches y platos estadounidenses","descriptionEn":"A Main Street restaurant whose menu includes pizzas, burgers, sandwiches and dinner entrées; check current service with the restaurant.","descriptionEs":"Restaurante en Main Street cuyo menú incluye pizzas, hamburguesas, sándwiches y platos principales; consulta el servicio vigente con el restaurante.","sourceUrl":"https://savvispizza.com/","verifiedOn":"2026-12-27"},
    {"name":"Margaritas Mexican Restaurant","address":"350 Roberts Street, East Hartford, CT 06108","cuisineEn":"Mexican restaurant","cuisineEs":"Restaurante mexicano","descriptionEn":"The East Hartford location of Margaritas offers Mexican dining and a private dining option, as listed on its location page.","descriptionEs":"El local de Margaritas en East Hartford ofrece cocina mexicana y una opción de comedor privado, según su página oficial.","sourceUrl":"https://margs.com/locations/connecticut/east-hartford/","verifiedOn":"2026-12-27"},
  ],
  sherman: [
    {"name":"American Pie Company","address":"29 Route 37 Center, Sherman, CT 06784","cuisineEn":"American bakery and restaurant","cuisineEs":"Restaurante estadounidense y panadería","descriptionEn":"A bakery and sit-down restaurant with breakfast dishes and American comfort food; check the operator's menus and hours before visiting.","descriptionEs":"Panadería y restaurante con desayunos y platos caseros estadounidenses; consulta el menú y horario del establecimiento antes de ir.","sourceUrl":"https://www.americanpiecompany.com/menus/breakfast_menu.pdf","verifiedOn":"2026-12-18"},
    {"name":"Limoncello Trattoria Napoletana","address":"1 Route 37 East, Building 1, Sherman, CT 06784","cuisineEn":"Italian trattoria","cuisineEs":"Trattoria italiana","descriptionEn":"The restaurant's menu lists Italian starters, pasta, pizza and other dishes; confirm current service with the restaurant.","descriptionEs":"Su menú incluye entradas italianas, pastas, pizzas y otros platos; confirma el servicio vigente con el restaurante.","sourceUrl":"https://limoncelloct37.com/menu/limoncella_trattoria_napoletana","verifiedOn":"2026-12-18"},
    {"name":"The Daily Market","address":"15 CT-39, Sherman, CT 06784","cuisineEn":"Market and takeaway deli","cuisineEs":"Mercado y delicatessen para llevar","descriptionEn":"A country grocery with a deli ordering counter and catering; not a full-service restaurant.","descriptionEs":"Mercado local con pedidos de delicatessen y catering; no es un restaurante de servicio completo.","sourceUrl":"https://www.thedailymarketct.com/location/the-daily-market/","verifiedOn":"2026-12-18"},
    {"name":"Sacred Grounds Coffee Roasters","address":"1 Route 37 East, Unit 1, Sherman, CT 06784","cuisineEn":"Coffee roastery and retail café","cuisineEs":"Tostadora y cafetería","descriptionEn":"A small-batch coffee roastery with a public retail location; check its website for the current visitor schedule.","descriptionEs":"Tostadora de café en pequeños lotes con un local abierto al público; consulta el horario vigente en su sitio web.","sourceUrl":"https://www.sacredgrounds.coffee/","verifiedOn":"2026-12-18"},
    {"name":"White Silo Farm & Winery","address":"32 Route 37 East, Sherman, CT 06784","cuisineEn":"Seasonal picnic food at a winery","cuisineEs":"Comida de picnic de temporada en una bodega","descriptionEn":"A seasonal farm venue offering picnic lunch boxes and baked items according to its website; not a conventional restaurant. Confirm seasonal availability.","descriptionEs":"Establecimiento agrícola de temporada que ofrece almuerzos para picnic y productos horneados según su sitio web; no es un restaurante convencional. Confirma la disponibilidad.","sourceUrl":"https://whitesilowinery.com/","verifiedOn":"2026-12-18"},
  ],
  easton: [
    {"name":"Silverman's Farm","address":"451 Sport Hill Road, Easton, CT 06612","cuisineEn":"Seasonal farm market and baked goods","cuisineEs":"Mercado agrícola de temporada y repostería","descriptionEn":"A farm market with apple cider donuts and pies listed online; it is a seasonal market, not a restaurant. Check the farm's current hours and season.","descriptionEs":"Mercado agrícola con rosquillas de sidra de manzana y tartas anunciadas en línea; abre por temporada y no es un restaurante. Confirma los horarios y las fechas.","sourceUrl":"https://www.silvermansfarm.com/shop/","verifiedOn":"2026-12-18"},
  ],
  stratford: [
    { name: "Sitting Duck Tavern", address: "3694 Main Street, Stratford, CT 06614", cuisineEn: "New American tavern", cuisineEs: "Taberna de cocina estadounidense contemporánea", descriptionEn: "A Main Street neighborhood tavern serving contemporary American dishes, with a published Stratford location and menu; check the restaurant website for current hours.", descriptionEs: "Taberna de barrio en Main Street con platos estadounidenses contemporáneos, ubicación y menú publicados para Stratford; consulta el sitio del restaurante para confirmar los horarios.", sourceUrl: "https://www.sittingducktavern.com/stratford", verifiedOn: "2026-11-23" },
    { name: "Riverview Bistro", address: "946 Ferry Boulevard, Stratford, CT 06614", cuisineEn: "American riverside bistro", cuisineEs: "Bistró estadounidense junto al río", descriptionEn: "A Ferry Boulevard restaurant overlooking the Housatonic River, with a dining room, bar, private-event room and seasonal patio; verify patio availability and hours before visiting.", descriptionEs: "Restaurante en Ferry Boulevard con vistas al río Housatonic, comedor, bar, salón para eventos privados y patio de temporada; confirma la disponibilidad del patio y los horarios antes de ir.", sourceUrl: "https://www.riverviewstratford.com/about/", verifiedOn: "2026-11-23" }
,
    { name: "Acapulco's", address: "2419 Main Street, Stratford, CT 06615", cuisineEn: "Mexican restaurant", cuisineEs: "Restaurante mexicano", descriptionEn: "A Main Street restaurant listed in Stratford's official 2026 Restaurant Week directory; check its current menu and hours before visiting.", descriptionEs: "Restaurante de Main Street incluido en el directorio oficial de la Semana de Restaurantes de Stratford de 2026; consulta el menú y los horarios actuales antes de visitarlo.", sourceUrl: "https://www.townofstratford.com/page/2026-restaurant-week", verifiedOn: "2026-11-23" },
    { name: "Blue Sky Diner", address: "273 Ferry Boulevard, Stratford, CT 06615", cuisineEn: "Diner", cuisineEs: "Restaurante tipo diner", descriptionEn: "A Ferry Boulevard diner included in the Town of Stratford's 2026 Restaurant Week participant list; confirm current service details before visiting.", descriptionEs: "Diner de Ferry Boulevard incluido en la lista municipal de participantes de la Semana de Restaurantes de Stratford de 2026; confirma los detalles actuales del servicio antes de ir.", sourceUrl: "https://www.townofstratford.com/page/2026-restaurant-week", verifiedOn: "2026-11-23" },
    { name: "Casa Bianca Pizza", address: "2224 Barnum Avenue, Stratford, CT 06615", cuisineEn: "Pizzeria", cuisineEs: "Pizzería", descriptionEn: "A Barnum Avenue pizza restaurant named in Stratford's official 2026 Restaurant Week directory; verify hours and ordering options directly.", descriptionEs: "Pizzería de Barnum Avenue incluida en el directorio oficial de la Semana de Restaurantes de Stratford de 2026; verifica directamente los horarios y las opciones para pedir.", sourceUrl: "https://www.townofstratford.com/page/2026-restaurant-week", verifiedOn: "2026-11-23" }
  ],
  seymour: [
    { name: "Housatonic House", address: "337 Roosevelt Drive, Seymour, CT 06483", cuisineEn: "Riverside American restaurant", cuisineEs: "Restaurante estadounidense junto al río", descriptionEn: "A Roosevelt Drive restaurant overlooking the Housatonic River, with dining and event information on its website; confirm seasonal service before visiting.", descriptionEs: "Restaurante en Roosevelt Drive con vistas al río Housatonic e información sobre comidas y eventos en su sitio web; confirma el servicio de temporada antes de ir.", sourceUrl: "https://thehousatonichouse.com/", verifiedOn: "2026-11-22" },
    { name: "Jimmie's Place", address: "133 Main Street, Seymour, CT 06483", cuisineEn: "American bar and restaurant", cuisineEs: "Bar y restaurante estadounidense", descriptionEn: "A Main Street restaurant and lounge offering wings, sandwiches, rotating specials, events and catering; check the official site for current kitchen hours.", descriptionEs: "Restaurante y bar en Main Street con alitas, sándwiches, especialidades variables, eventos y catering; consulta el sitio oficial para confirmar el horario de cocina.", sourceUrl: "https://www.jimmiesplace.com/", verifiedOn: "2026-11-22" },
    { name: "67 Family Diner", address: "13 Klarides Village, Seymour, CT 06483", cuisineEn: "American diner and comfort food", cuisineEs: "Cafetería tradicional y comida casera estadounidense", descriptionEn: "A Klarides Village diner serving breakfast, lunch and dinner with home-style dishes; verify opening hours on its official website.", descriptionEs: "Cafetería tradicional en Klarides Village con desayunos, almuerzos, cenas y platos caseros; confirma los horarios en su sitio web oficial.", sourceUrl: "https://www.67familydiner.com/", verifiedOn: "2026-11-22" },
    { name: "Dock 34", address: "177 Roosevelt Drive, Seymour, CT 06483", cuisineEn: "Seasonal outdoor waterfront bar and grill", cuisineEs: "Bar y parrilla de temporada al aire libre junto al río", descriptionEn: "An outdoor seasonal riverfront venue serving burgers, lobster rolls and shareable dishes; check its website for seasonal opening before traveling.", descriptionEs: "Local de temporada al aire libre junto al río con hamburguesas, bocadillos de langosta y platos para compartir; consulta su sitio web para confirmar la apertura de temporada.", sourceUrl: "https://www.dock34seymour.com/", verifiedOn: "2026-11-22" },
    { name: "Thai Dish", address: "56 Pearl Street, Seymour, CT 06483", cuisineEn: "Thai and Lao Southeast Asian cuisine", cuisineEs: "Cocina tailandesa, laosiana y del sudeste asiático", descriptionEn: "A Pearl Street restaurant offering Thai and Lao dishes such as pad Thai, curries, papaya salad and noodle soups, with takeout and delivery options. Check the restaurant website for current service hours.", descriptionEs: "Restaurante en Pearl Street con platos tailandeses y laosianos como pad thai, curris, ensalada de papaya y sopas de fideos, además de opciones para llevar y entrega a domicilio. Consulta su sitio web para confirmar el horario actual.", sourceUrl: "https://thaidishct.com/", verifiedOn: "2026-11-22" }
  ],
  oldSaybrook: [
    { name: "Penny Lane Pub", address: "150 Main Street, Old Saybrook, CT 06475", cuisineEn: "English-style pub and American dining", cuisineEs: "Pub de estilo inglés y cocina estadounidense", descriptionEn: "A two-story Main Street pub serving casual meals, changing specials and drinks; check its official website for menus and service times.", descriptionEs: "Pub de dos pisos en Main Street con comidas informales, especialidades que cambian y bebidas; consulta el sitio oficial para ver menús y horarios.", sourceUrl: "https://pennylanepub.net/", verifiedOn: "2026-11-22" },
    { name: "Mirsina's Restaurant", address: "162 Main Street, Old Saybrook, CT 06475", cuisineEn: "Greek and American breakfast and lunch", cuisineEs: "Desayunos y almuerzos griegos y estadounidenses", descriptionEn: "A downtown breakfast-and-lunch restaurant serving Greek and American dishes, including house-made desserts; check its official website for hours.", descriptionEs: "Restaurante céntrico de desayunos y almuerzos con platos griegos y estadounidenses, además de postres caseros; consulta su sitio oficial para conocer los horarios.", sourceUrl: "https://www.mirsinasrestaurant.com/", verifiedOn: "2026-11-22" },
    {"name":"Liv's Oyster Bar","address":"166 Main Street, Old Saybrook, CT 06475","cuisineEn":"Seafood and oyster bar","cuisineEs":"Mariscos y bar de ostras","descriptionEn":"A Main Street dining room focused on oysters, clams, fish and seasonal ingredients, with bar and patio seating; check the restaurant's website for current service days.","descriptionEs":"Restaurante de Main Street especializado en ostras, almejas, pescado e ingredientes de temporada, con mesas en el bar y patio; consulta su web para confirmar los días de servicio.","sourceUrl":"https://livsoysterbar.com/","verifiedOn":"2026-11-22"},
    {"name":"Aspen Restaurant","address":"2 Main Street, Old Saybrook, CT 06475","cuisineEn":"Contemporary American cuisine","cuisineEs":"Cocina estadounidense contemporánea","descriptionEn":"A Main Street restaurant serving contemporary American dishes with international influences; consult its website for menus and reservations.","descriptionEs":"Restaurante de Main Street con platos estadounidenses contemporáneos e influencias internacionales; consulta su sitio web para menús y reservas.","sourceUrl":"https://www.aspenct.com/","verifiedOn":"2026-11-22"},
    {"name":"Fresh Salt","address":"2 Bridge Street, Old Saybrook, CT 06475","cuisineEn":"Waterfront seafood and American dining","cuisineEs":"Mariscos y cocina estadounidense frente al agua","descriptionEn":"A waterfront restaurant at Saybrook Point Resort featuring seafood and American dishes with views of the Connecticut River and Long Island Sound; confirm dining hours directly.","descriptionEs":"Restaurante frente al agua en Saybrook Point Resort con mariscos y platos estadounidenses y vistas al río Connecticut y Long Island Sound; confirma directamente los horarios.","sourceUrl":"https://saybrook.com/dining/","verifiedOn":"2026-11-22"}
  ],
  clinton: [
    {"name":"Chamard Vineyards Bistro","address":"115 Cow Hill Road, Clinton, CT 06413","cuisineEn":"French-inspired vineyard bistro","cuisineEs":"Bistró de viñedo de inspiración francesa","descriptionEn":"A vineyard bistro with seasonal, locally influenced dishes and wine pairings; check the official site for current dining and reservation details.","descriptionEs":"Bistró entre viñedos con platos de temporada e ingredientes locales y maridajes de vino; consulta el sitio oficial para conocer los horarios y las reservas.","sourceUrl":"https://www.chamard.com/bistro","verifiedOn":"2026-11-22"},
    {"name":"Chips' Pub III","address":"24 West Main Street, Clinton, CT 06413","cuisineEn":"American pub and restaurant","cuisineEs":"Pub y restaurante de cocina estadounidense","descriptionEn":"A downtown Clinton pub serving burgers, bar food and full meals, with indoor and outdoor seating; verify current service before visiting.","descriptionEs":"Pub en el centro de Clinton con hamburguesas, platos de bar y comidas completas, con mesas interiores y exteriores; confirma el servicio antes de ir.","sourceUrl":"https://chipspub3.com/","verifiedOn":"2026-11-22"},
    {"name":"Lobster Landing","address":"152 Commerce Street, Clinton, CT 06413","cuisineEn":"Waterfront seafood counter","cuisineEs":"Puesto de mariscos junto al agua","descriptionEn":"A casual waterfront counter specializing in lobster rolls, with other simple menu choices; check seasonal opening days directly.","descriptionEs":"Local informal frente al agua especializado en bocadillos de langosta y otros platos sencillos; confirma directamente los días de apertura de temporada.","sourceUrl":"https://lobsterlandingct.com/","verifiedOn":"2026-11-22"},
    {"name":"J&M Dockside","address":"37 Riverside Drive, Clinton, CT 06413","cuisineEn":"Marina café and seafood","cuisineEs":"Cafetería del puerto deportivo y mariscos","descriptionEn":"A Clinton Town Marina restaurant offering breakfast, lunch, dinner and seafood choices with harbor views; confirm hours directly.","descriptionEs":"Restaurante en el puerto deportivo municipal de Clinton con desayunos, almuerzos, cenas y mariscos, además de vistas al puerto; confirma los horarios directamente.","sourceUrl":"https://www.thejmdockside.com/","verifiedOn":"2026-11-22"},
    {"name":"Aqua Restaurant","address":"34 Riverside Drive, Clinton, CT 06413","cuisineEn":"Seafood and modern American cuisine","cuisineEs":"Mariscos y cocina estadounidense contemporánea","descriptionEn":"A Riverside Drive restaurant featuring seafood, modern American dishes and cocktails; consult its website for current menus and service.","descriptionEs":"Restaurante de Riverside Drive con mariscos, platos estadounidenses contemporáneos y cócteles; consulta su sitio web para conocer el menú y el servicio actual.","sourceUrl":"https://aquaclinton.com/contact/","verifiedOn":"2026-11-22"}
  ],
  guilford: [
    {name:"Chapter One Food & Drink",address:"25 Whitfield Street, Guilford, CT 06437",cuisineEn:"American restaurant and bar",cuisineEs:"Restaurante y bar de cocina estadounidense",descriptionEn:"A Whitfield Street restaurant serving burgers, pasta, soups and other American dishes; check its ordering page for current selections.",descriptionEs:"Restaurante en Whitfield Street con hamburguesas, pastas, sopas y otros platos estadounidenses; consulta su página de pedidos para conocer la oferta actual.",sourceUrl:"https://www.toasttab.com/local/order/chapter-one-guilford",verifiedOn:"2026-11-22"},
    {name:"Amarone",address:"2 Water Street, Guilford, CT 06437",cuisineEn:"Italian restaurant",cuisineEs:"Restaurante italiano",descriptionEn:"An Italian dining option listed by the Shoreline Chamber of Commerce on Water Street; confirm menus and hours with the operator.",descriptionEs:"Opción de cocina italiana en Water Street incluida en el directorio de la Cámara de Comercio de Shoreline; confirma menús y horarios con el establecimiento.",sourceUrl:"https://amaronect.com/",verifiedOn:"2026-11-22"},
    {name:"South Lane Bistro",address:"63 Whitfield Street, Guilford, CT 06437",cuisineEn:"Contemporary American bistro",cuisineEs:"Bistró estadounidense contemporáneo",descriptionEn:"A bistro near Guilford Green with indoor, covered porch and seasonal garden seating; consult its official website for current menus and reservations.",descriptionEs:"Bistró cerca de Guilford Green con mesas interiores, porche cubierto y jardín de temporada; consulta el sitio oficial para menús y reservas vigentes.",sourceUrl:"https://www.southlanebistro.com/",verifiedOn:"2026-11-22"},
    {name:"Guilford Bistro & Grille Café",address:"1016 Boston Post Road, Guilford, CT 06437",cuisineEn:"Italian bistro",cuisineEs:"Bistró italiano",descriptionEn:"A Boston Post Road bistro featuring regional Italian recipes, pasta and takeout; check its official website for current menus and reservations.",descriptionEs:"Bistró en Boston Post Road con recetas italianas regionales, pasta y comida para llevar; consulta su sitio oficial para conocer menús y reservas vigentes.",sourceUrl:"https://www.theguilfordbistro.com/",verifiedOn:"2026-11-22"},
    {name:"Shoreline Diner",address:"345 Boston Post Road, Guilford, CT 06437",cuisineEn:"Diner and American comfort food",cuisineEs:"Cafetería tradicional y comida casera estadounidense",descriptionEn:"A Boston Post Road diner offering breakfast and home-style meals, including dietary-conscious options; confirm current service hours directly.",descriptionEs:"Cafetería tradicional en Boston Post Road con desayunos y comidas caseras, incluidas opciones para distintas necesidades alimentarias; confirma directamente los horarios.",sourceUrl:"https://www.shorelinediner.com/",verifiedOn:"2026-11-22"},
  ],
  madison: [
    {name:"Bar Bouchée",address:"8 Scotland Avenue, Madison, CT 06443",cuisineEn:"French neighborhood bistro",cuisineEs:"Bistró francés de barrio",descriptionEn:"A French bistro near downtown Madison serving dinner and offering indoor and covered patio seating; confirm reservations and hours directly.",descriptionEs:"Bistró francés cerca del centro de Madison con cenas, mesas interiores y patio cubierto; confirma reservas y horarios directamente.",sourceUrl:"https://barbouchee.com/",verifiedOn:"2026-11-22"},
    {name:"Café Allegre",address:"725 Boston Post Road, Madison, CT 06443",cuisineEn:"Italian and Mediterranean restaurant",cuisineEs:"Restaurante italiano y mediterráneo",descriptionEn:"A downtown Madison restaurant offering Italian-Mediterranean dinner and takeout; check the official website for current service and reservations.",descriptionEs:"Restaurante del centro de Madison con cenas y comida para llevar de cocina italo-mediterránea; consulta el sitio oficial para servicio y reservas actuales.",sourceUrl:"https://cafeallegre.com/",verifiedOn:"2026-11-22"},
    {name:"Lenny & Joe's Fish Tale",address:"1301 Boston Post Road, Madison, CT 06443",cuisineEn:"Seafood restaurant",cuisineEs:"Restaurante de mariscos",descriptionEn:"A Madison seafood restaurant with indoor dining, takeout and outdoor picnic seating when weather permits; verify seasonal services directly.",descriptionEs:"Restaurante de mariscos en Madison con comedor interior, comida para llevar y mesas exteriores cuando el clima lo permite; confirma los servicios de temporada.",sourceUrl:"https://www.ljfishtale.com/madison",verifiedOn:"2026-11-22"},
    {name:"Cristy's Madison",address:"73 West Wharf Road, Madison, CT 06443",cuisineEn:"Breakfast and American dining",cuisineEs:"Desayunos y cocina estadounidense",descriptionEn:"A West Wharf Road restaurant with breakfast and dinner menus; consult its website for current opening times.",descriptionEs:"Restaurante en West Wharf Road con menús de desayuno y cena; consulta su sitio web para conocer los horarios actuales.",sourceUrl:"https://www.cristysmadison.com/",verifiedOn:"2026-11-22"},
    {name:"RJ Café & Bistro at RJ Julia",address:"768 Boston Post Road, Madison, CT 06443",cuisineEn:"Bookstore café and light lunch",cuisineEs:"Cafetería de librería y almuerzos ligeros",descriptionEn:"A café within RJ Julia Booksellers offering lunch options, including sandwiches referenced in the bookstore's event listings; check current café hours and menu.",descriptionEs:"Cafetería dentro de RJ Julia Booksellers con opciones de almuerzo, incluidos sándwiches mencionados en los eventos de la librería; consulta el menú y los horarios actuales.",sourceUrl:"https://rjjulia.com/",verifiedOn:"2026-11-22"},
  ],
  fairfield: [
    {name:"The Sinclair",address:"1229 Post Road, Fairfield, CT 06824",cuisineEn:"Contemporary American dining and brunch",cuisineEs:"Cocina estadounidense contemporánea y brunch",descriptionEn:"A Brick Walk restaurant serving American dishes, small plates and daily brunch; check the operator's website for current service details.",descriptionEs:"Restaurante de Brick Walk con platos estadounidenses, porciones para compartir y brunch diario; consulta su sitio oficial para confirmar el servicio actual.",sourceUrl:"https://www.thesinclairct.com/visit",verifiedOn:"2026-11-18"},
    {name:"Barcelona Wine Bar",address:"4180 Black Rock Turnpike, Fairfield, CT 06824",cuisineEn:"Spanish tapas and Mediterranean small plates",cuisineEs:"Tapas españolas y platillos mediterráneos",descriptionEn:"The Fairfield location offers Spanish-inspired tapas, seasonal Mediterranean dishes and a wine list; check the current menu before visiting.",descriptionEs:"El local de Fairfield ofrece tapas de inspiración española, platos mediterráneos de temporada y una carta de vinos; consulta el menú vigente antes de ir.",sourceUrl:"https://barcelonawinebar.com/location/fairfield/",verifiedOn:"2026-11-18"},
    {name:"Brick Walk Tavern",address:"1275 Post Road, Fairfield, CT 06824",cuisineEn:"Seasonal American tavern dining",cuisineEs:"Cocina de taberna estadounidense de temporada",descriptionEn:"A Post Road tavern offering seasonal American dishes, cocktails and private dining; verify current hours with the restaurant.",descriptionEs:"Taberna de Post Road con platos estadounidenses de temporada, cócteles y cenas privadas; confirma los horarios con el restaurante.",sourceUrl:"https://www.brickwalktavern.com/",verifiedOn:"2026-11-18"},
    {name:"The Chelsea",address:"12 Unquowa Place, Fairfield, CT 06824",cuisineEn:"Contemporary American restaurant",cuisineEs:"Restaurante estadounidense contemporáneo",descriptionEn:"A downtown Fairfield restaurant featuring creative takes on familiar American dishes; consult its official menu and hours before visiting.",descriptionEs:"Restaurante del centro de Fairfield con versiones creativas de platos estadounidenses conocidos; consulta su menú y horario oficiales antes de visitarlo.",sourceUrl:"https://www.thechelseaff.com/contact/",verifiedOn:"2026-11-18"},
    {name:"Old Post Tavern",address:"1418 Post Road, Fairfield, CT 06824",cuisineEn:"American tavern dining",cuisineEs:"Cocina de taberna estadounidense",descriptionEn:"A Post Road tavern offering lunch, dinner, Sunday brunch and private events; check the official website for current service details.",descriptionEs:"Taberna de Post Road con almuerzos, cenas, brunch dominical y eventos privados; consulta el sitio oficial para conocer el servicio actual.",sourceUrl:"https://www.oldposttavern.com/",verifiedOn:"2026-11-18"}
  ],
  new_haven: [
    {"name":"Frank Pepe Pizzeria Napoletana","address":"157 Wooster Street, New Haven, CT 06511","cuisineEn":"Coal-fired New Haven apizza","cuisineEs":"Pizza apizza de New Haven al horno de carbón","descriptionEn":"The original Wooster Street location serves coal-fired apizza and offers dine-in and takeout.","descriptionEs":"El local original de Wooster Street sirve apizza al horno de carbón, para comer allí o llevar.","sourceUrl":"https://pepespizzeria.com/locations/connecticut/frank-pepes-new-haven","verifiedOn":"2026-11-18"},
    {"name":"Sally's Apizza","address":"237 Wooster Street, New Haven, CT 06511","cuisineEn":"New Haven-style apizza","cuisineEs":"Apizza al estilo de New Haven","descriptionEn":"The original Wooster Street pizzeria offers dine-in and takeout; confirm current service details with the restaurant.","descriptionEs":"La pizzería original de Wooster Street ofrece servicio en el local y para llevar; confirma los detalles actuales con el restaurante.","sourceUrl":"https://sallysapizza.com/locations/new-haven/","verifiedOn":"2026-11-18"},
    {"name":"Modern Apizza","address":"874 State Street, New Haven, CT 06511","cuisineEn":"Brick-oven apizza","cuisineEs":"Apizza al horno de ladrillo","descriptionEn":"A State Street pizzeria describing its brick-oven pies and characteristically charred crust.","descriptionEs":"Pizzería de State Street que destaca sus pizzas al horno de ladrillo y la corteza tostada característica.","sourceUrl":"https://www.modernapizza.com/","verifiedOn":"2026-11-18"},
    {"name":"Louis' Lunch","address":"261 Crown Street, New Haven, CT 06511","cuisineEn":"Historic hamburger restaurant","cuisineEs":"Hamburguesería histórica","descriptionEn":"A longstanding Crown Street counter serving hamburgers on toast with a small selection of toppings.","descriptionEs":"Local histórico de Crown Street que sirve hamburguesas en pan tostado con una selección limitada de ingredientes.","sourceUrl":"https://louislunch.com/","verifiedOn":"2026-11-18"},
    {"name":"ZINC","address":"964 Chapel Street, New Haven, CT 06510","cuisineEn":"Contemporary American restaurant","cuisineEs":"Restaurante estadounidense contemporáneo","descriptionEn":"A downtown restaurant across from New Haven Green with lunch and dinner service; consult the operator for current hours.","descriptionEs":"Restaurante céntrico frente a New Haven Green con almuerzos y cenas; consulta al establecimiento los horarios vigentes.","sourceUrl":"https://zincnewhaven.com/","verifiedOn":"2026-11-18"},
  ],
  woodbridge: [
    {name:"Katz's Deli",address:"1658 Litchfield Turnpike, Woodbridge, CT 06525",cuisineEn:"Jewish-style deli and sandwiches",cuisineEs:"Delicatessen de estilo judío y sándwiches",descriptionEn:"A Litchfield Turnpike deli offering pastrami, corned beef, knishes, soups and catering; confirm today's selections and hours with the operator.",descriptionEs:"Delicatessen en Litchfield Turnpike con pastrami, carne en conserva, knishes, sopas y catering; confirma la oferta y los horarios del día con el establecimiento.",sourceUrl:"https://www.katzsdeli.net/",verifiedOn:"2026-11-18"},
    {name:"Thai Stories Restaurant",address:"16 Selden Street, Woodbridge, CT 06525",cuisineEn:"Thai curries and noodle dishes",cuisineEs:"Curris tailandeses y platos de fideos",descriptionEn:"A Selden Street Thai restaurant serving curries, pad thai and wok noodles for dine-in and takeout; check current service hours.",descriptionEs:"Restaurante tailandés de Selden Street con curris, pad thai y fideos al wok para comer en el local o llevar; consulta el horario vigente.",sourceUrl:"https://www.thaistoriesrestaurant.com/",verifiedOn:"2026-11-18"},
    {"name":"Blue Check Deli","address":"382 Amity Road, Woodbridge, CT 06525","cuisineEn":"Deli and breakfast sandwiches","cuisineEs":"Delicatessen y sándwiches de desayuno","descriptionEn":"A neighborhood deli serving breakfast, sandwiches and catering; its website notes new local ownership.","descriptionEs":"Delicatessen de barrio con desayunos, sándwiches y catering; su sitio web informa de nuevos propietarios locales.","sourceUrl":"https://www.thebluecheckdeli.com/","verifiedOn":"2026-11-15"},
    {"name":"Solun Tapas Bar","address":"245 Amity Road, Woodbridge, CT 06525","cuisineEn":"Spanish tapas and Mediterranean dining","cuisineEs":"Tapas españolas y cocina mediterránea","descriptionEn":"A restaurant serving shareable tapas, Mediterranean-inspired dishes and wine, with patio dining and private events.","descriptionEs":"Restaurante con tapas para compartir, platos de inspiración mediterránea y vinos, además de patio y eventos privados.","sourceUrl":"https://soluntapasbar.com/","verifiedOn":"2026-11-15"},
    {"name":"Woodbridge Social","address":"12 Selden Street, Woodbridge, CT 06525","cuisineEn":"American restaurant and weekend brunch","cuisineEs":"Restaurante estadounidense y brunch de fin de semana","descriptionEn":"The operator lists burgers, wings, pizza and tacos alongside weekend brunch and a changing draft-beer selection at 12 Selden Street; confirm current menus and hours before visiting.","descriptionEs":"El establecimiento anuncia hamburguesas, alitas, pizza y tacos, además de brunch de fin de semana y cervezas de barril que cambian, en 12 Selden Street; confirma los menús y horarios actuales antes de ir.","sourceUrl":"https://www.woodbridgesocial.com/index","verifiedOn":"2026-11-18"},
    {"name":"Mantras Market & Chef's Table","address":"9 Lucy Street, Woodbridge, CT 06525","cuisineEn":"Farm-to-table market and private dining","cuisineEs":"Mercado de productos locales y cenas privadas","descriptionEn":"A market featuring Connecticut farm produce and prepared foods, plus reservation-based seasonal chef's-table dinners.","descriptionEs":"Mercado con productos agrícolas de Connecticut y comidas preparadas, además de cenas de temporada en mesa del chef con reserva.","sourceUrl":"https://www.mantrasmarket.com/","verifiedOn":"2026-11-15"}
  ],
  naugatuck: [
    {"name":"The Station Restaurant & Bar","address":"195 Water Street, Naugatuck, CT 06770","cuisineEn":"Italian and American restaurant","cuisineEs":"Restaurante italiano y estadounidense","descriptionEn":"A Water Street restaurant with pasta, seafood, American dishes, private events and online menus; check current hours before visiting.","descriptionEs":"Restaurante de Water Street con pasta, mariscos, platos estadounidenses, eventos privados y menús en línea; consulta el horario antes de visitarlo.","sourceUrl":"https://www.stationrestaurantbar.com/","verifiedOn":"2026-11-15"},
    {"name":"Luna Woodfired Pizza","address":"384 North Main Street, Naugatuck, CT 06770","cuisineEn":"Wood-fired pizza and Italian-American dishes","cuisineEs":"Pizza al horno de leña y platos italoestadounidenses","descriptionEn":"A North Main Street pizzeria serving wood-fired pizza, pasta, wings, salads and sandwiches, with online ordering.","descriptionEs":"Pizzería de North Main Street con pizza al horno de leña, pasta, alitas, ensaladas y sándwiches, además de pedidos en línea.","sourceUrl":"https://lunawoodfirepizza.com/","verifiedOn":"2026-11-15"},
    {"name":"Brady's Pub & Restaurant","address":"152 Church Street, Naugatuck, CT 06770","cuisineEn":"American pub dining","cuisineEs":"Comida estadounidense de pub","descriptionEn":"A Church Street pub serving burgers, steaks, wings and house-made soups, with space for private gatherings.","descriptionEs":"Pub de Church Street con hamburguesas, carnes, alitas y sopas caseras, además de espacio para reuniones privadas.","sourceUrl":"https://www.bradysonchurch.com/","verifiedOn":"2026-11-15"},
    {"name":"Salvadoreños Restaurant","address":"65 Rubber Avenue, Naugatuck, CT 06770","cuisineEn":"Salvadoran restaurant","cuisineEs":"Restaurante salvadoreño","descriptionEn":"A Rubber Avenue restaurant with online ordering; consult the restaurant directly for its current menu and service hours.","descriptionEs":"Restaurante de Rubber Avenue con pedidos en línea; consulta directamente el menú y el horario actual.","sourceUrl":"https://www.salvadorenosrestaurant.com/","verifiedOn":"2026-11-15"},
    {"name":"Rose's Tavern","address":"876 Rubber Avenue, Naugatuck, CT 06770","cuisineEn":"Pizza and tavern dining","cuisineEs":"Pizza y comida de taberna","descriptionEn":"A Rubber Avenue tavern with pizza, appetizers, comfort-food dishes, reservations and online ordering.","descriptionEs":"Taberna de Rubber Avenue con pizza, aperitivos, platos caseros, reservas y pedidos en línea.","sourceUrl":"https://rosestavern.com/","verifiedOn":"2026-11-15"}
  ],
  north_branford: [
    { name: "Bobby's Apizza", address: "1181 Foxon Road, North Branford, CT 06471", cuisineEn: "New Haven-style apizza and Italian dishes", cuisineEs: "Apizza al estilo de New Haven y platos italianos", descriptionEn: "A family-run Foxon Road pizzeria offering thin-crust hearth-baked apizza, grinders and Italian dinners; its website notes that it does not deliver.", descriptionEs: "Pizzería familiar de Foxon Road con apizza de masa fina al horno, sándwiches tipo grinder y cenas italianas; su sitio web indica que no ofrece reparto.", sourceUrl: "https://www.bobbysapizza.com/", verifiedOn: "2026-11-12" },
    { name: "Dalton's Restaurant", address: "2429 Foxon Road, North Branford, CT 06471", cuisineEn: "Contemporary Italian dining", cuisineEs: "Cocina italiana contemporánea", descriptionEn: "A Foxon Road restaurant serving contemporary Italian cuisine and taking inquiries for reservations and private events.", descriptionEs: "Restaurante de Foxon Road de cocina italiana contemporánea que atiende consultas sobre reservas y eventos privados.", sourceUrl: "https://www.daltonct.com/visit", verifiedOn: "2026-11-12" },
    { name: "Nataz", address: "280 Branford Road, North Branford, CT 06471", cuisineEn: "Scratch-made dinner restaurant", cuisineEs: "Restaurante de cenas con platos preparados desde cero", descriptionEn: "The North Branford location of Nataz, offering scratch-prepared dinners and reservations; check the restaurant's current service days.", descriptionEs: "Sede de Nataz en North Branford, con cenas preparadas desde cero y reservas; consulta los días de servicio actuales.", sourceUrl: "https://www.natazrest.com/north-branford", verifiedOn: "2026-11-12" },
    { name: "Doody's Totoket Inn", address: "465 Foxon Road, North Branford, CT 06471", cuisineEn: "American restaurant and tavern", cuisineEs: "Restaurante y taberna de cocina estadounidense", descriptionEn: "A family-operated Foxon Road restaurant with sandwiches, salads, entrées and a full bar; the restaurant says its history dates to 1934.", descriptionEs: "Restaurante familiar de Foxon Road con sándwiches, ensaladas, platos principales y bar completo; según el establecimiento, su historia se remonta a 1934.", sourceUrl: "https://www.doodysrestaurant.com/", verifiedOn: "2026-11-12" },
    { name: "Supreme Seafood", address: "999 Foxon Road, North Branford, CT 06471", cuisineEn: "Seafood restaurant and takeout", cuisineEs: "Restaurante de mariscos y comida para llevar", descriptionEn: "A Foxon Road seafood restaurant serving fried seafood and other coastal dishes, with takeout and catering information on its website; check current opening days before visiting.", descriptionEs: "Restaurante de mariscos en Foxon Road con mariscos fritos y otros platos costeros; su sitio web ofrece información sobre pedidos para llevar y catering. Consulta los días de apertura antes de visitarlo.", sourceUrl: "https://www.connecticutseafood.com/", verifiedOn: "2026-11-12" }
  ],
  east_haven: [
    { name: "Tolli's Apizza", address: "410 Main Street, East Haven, CT 06512", cuisineEn: "Brick-oven pizza and Italian dishes", cuisineEs: "Pizza al horno de ladrillo y platos italianos", descriptionEn: "A Main Street pizzeria publishing dine-in, takeout and delivery hours.", descriptionEs: "Pizzería de Main Street que publica horarios de comedor, comida para llevar y entrega a domicilio.", sourceUrl: "https://www.tolliseasthaven.com/", verifiedOn: "2026-11-11" },
    { name: "Sandpiper Restaurant", address: "161 Cosey Beach Avenue, East Haven, CT 06512", cuisineEn: "Seafood and American dishes", cuisineEs: "Mariscos y cocina estadounidense", descriptionEn: "A shoreline restaurant offering seafood, pizza, steak and patio dining.", descriptionEs: "Restaurante junto a la costa que ofrece mariscos, pizza, carnes y comedor en patio.", sourceUrl: "https://sandpiper-easthaven.com/", verifiedOn: "2026-11-11" },
    { name: "Adé Restaurant", address: "212 Main Street, Unit B, East Haven, CT 06512", cuisineEn: "Nigerian and West African cuisine", cuisineEs: "Cocina nigeriana y de África occidental", descriptionEn: "A Main Street restaurant serving Nigerian classics and fusion dishes.", descriptionEs: "Restaurante de Main Street que sirve platos tradicionales nigerianos y opciones de fusión.", sourceUrl: "https://aderestaurant.com/", verifiedOn: "2026-11-11" },
    { name: "Aniello's Pizza and Italian Restaurant", address: "346 Hemingway Avenue, East Haven, CT 06512", cuisineEn: "Pizza and Italian dishes", cuisineEs: "Pizza y platos italianos", descriptionEn: "A Hemingway Avenue restaurant publishing pizza and Italian menu selections.", descriptionEs: "Restaurante de Hemingway Avenue que publica opciones de pizza y platos italianos.", sourceUrl: "https://www.aniellos.com/", verifiedOn: "2026-11-11" },
    { name: "The Rib House", address: "190 Main Street, East Haven, CT 06512", cuisineEn: "Barbecue and American dishes", cuisineEs: "Barbacoa y cocina estadounidense", descriptionEn: "A Main Street restaurant offering ribs, burgers, steaks and catering.", descriptionEs: "Restaurante de Main Street con costillas, hamburguesas, carnes y servicio de catering.", sourceUrl: "https://therib-house.com/", verifiedOn: "2026-11-11" }
  ],
  milford: [
    { name: "Founders House Pub & Patio", address: "117 Broad Street, Milford, CT 06460", cuisineEn: "American restaurant and pub", cuisineEs: "Restaurante y pub de cocina estadounidense", descriptionEn: "A pub and patio restaurant facing Milford Green, with American dishes, weekend brunch and outdoor seating; check the operator's website for current menus and hours.", descriptionEs: "Restaurante con pub y patio frente a Milford Green, con platos estadounidenses, brunch de fin de semana y mesas al aire libre; consulta el sitio oficial para conocer menús y horarios actuales.", sourceUrl: "https://www.milfordfoundershouse.com/", verifiedOn: "2026-11-22" },
    {
      name: "SBC Restaurant & Beer Bar", address: "33 New Haven Avenue, Milford, CT 06460",
      cuisineEn: "American dining and craft beer", cuisineEs: "Cocina estadounidense y cerveza artesanal",
      descriptionEn: "A downtown Milford restaurant by the Wepawaug River serving American dishes, local craft beer and cocktails; check the official site for current menus and hours.",
      descriptionEs: "Restaurante del centro de Milford junto al río Wepawaug con platos estadounidenses, cerveza artesanal local y cócteles; consulta su sitio oficial para ver menús y horarios actuales.",
      sourceUrl: "https://www.sbcrestaurants.com/", verifiedOn: "2026-11-14"
    },
    {
      name: "Colony Grill", address: "36 Broad St, Milford, CT 06460",
      cuisineEn: "Thin-crust bar pizza", cuisineEs: "Pizza fina estilo bar",
      descriptionEn: "The operator lists its downtown Milford location at 36 Broad Street and serves thin-crust bar pies with an optional hot-oil topping; check the current menu before visiting.",
      descriptionEs: "El establecimiento confirma su local del centro de Milford en 36 Broad Street y ofrece pizzas finas de estilo bar con aceite picante opcional; consulta el menú actual antes de ir.",
      sourceUrl: "https://colonygrill.com/locations", verifiedOn: "2026-11-18"
    },
    {
      name: "Stonebridge Restaurant", address: "50 Daniel Street, Milford, CT 06460",
      cuisineEn: "American and seafood", cuisineEs: "Cocina estadounidense y mariscos",
      descriptionEn: "A downtown restaurant overlooking the Wepawaug River with seafood, American dishes and private-event spaces; confirm menus and hours directly.",
      descriptionEs: "Restaurante céntrico con vistas al río Wepawaug, mariscos, platos estadounidenses y espacios para eventos privados; confirma directamente el menú y el horario.",
      sourceUrl: "https://stonebridgerestaurant.com/", verifiedOn: "2026-11-18"
    },
    {
      name: "7 Seas", address: "16 New Haven Avenue, Milford, CT 06460",
      cuisineEn: "Restaurant and bar", cuisineEs: "Restaurante y bar",
      descriptionEn: "A downtown restaurant and bar; consult its published menu and kitchen hours before visiting.",
      descriptionEs: "Restaurante y bar del centro; consulta el menú y los horarios de cocina publicados antes de ir.",
      sourceUrl: "https://www.7seasmilford.com/", verifiedOn: "2026-11-06"
    },
    {
      name: "Reggiano's", address: "487 Bridgeport Avenue, Milford, CT 06460",
      cuisineEn: "Italian", cuisineEs: "Italiana",
      descriptionEn: "An Italian restaurant publishing lunch, dinner and takeout menus. Its website displays inconsistent street numbers (487 and 489); confirm the exact entrance before visiting.",
      descriptionEs: "Restaurante italiano con menús de almuerzo, cena y comida para llevar. Su web muestra números de calle distintos (487 y 489); confirma la entrada antes de ir.",
      sourceUrl: "https://www.reggianosmilford.com/menus", verifiedOn: "2026-11-06"
    },
    {
      name: "Papa's Pizza II", address: "2005 Bridgeport Ave, Milford, CT 06460",
      cuisineEn: "New Haven-style pizza", cuisineEs: "Pizza al estilo de New Haven",
      descriptionEn: "The Bridgeport Avenue location of Papa's Pizza serves brick-oven New Haven-style pies, calzones and cone grinders.",
      descriptionEs: "El local de Papa's Pizza en Bridgeport Avenue ofrece pizzas al horno de ladrillo al estilo de New Haven, calzones y sándwiches tipo cono.",
      sourceUrl: "https://www.papaspizzaonline.com/", verifiedOn: "2026-11-06"
    },
    {
      name: "Scratch Baking", address: "84 Broad Street, Milford, CT 06460",
      cuisineEn: "Bakery and lunch café", cuisineEs: "Panadería y cafetería para almorzar",
      descriptionEn: "A downtown bakery with pastries, sandwiches, lunch offerings and cakes; check the current menu before visiting.",
      descriptionEs: "Panadería del centro con repostería, sándwiches, opciones de almuerzo y pasteles; consulta el menú actual antes de ir.",
      sourceUrl: "https://scratchbakingct.com/", verifiedOn: "2026-11-06"
    }
  ],
  west_haven: [
    { name: "Savin Rock Roasting Company", address: "305 Captain Thomas Boulevard, West Haven, CT 06516", cuisineEn: "American restaurant and slow-roasted meats", cuisineEs: "Restaurante estadounidense y carnes asadas lentamente", descriptionEn: "A Captain Thomas Boulevard restaurant known for slow-roasted meats, sandwiches and traditional American dishes. Confirm current hours and menu directly before visiting.", descriptionEs: "Restaurante de Captain Thomas Boulevard conocido por sus carnes asadas lentamente, sándwiches y platos tradicionales estadounidenses. Confirma directamente los horarios y el menú antes de visitarlo.", sourceUrl: "https://nextdoor.com/pages/savin-rock-roasting-company-west-haven-ct-1/", verifiedOn: "2026-11-23" },
    {
      name: "Zuppardi’s Apizza", address: "179 Union Ave, West Haven, CT 06516",
      cuisineEn: "New Haven-style apizza", cuisineEs: "Apizza al estilo de New Haven",
      descriptionEn: "The original Union Avenue location of the family-run pizzeria, established in 1934, serving New Haven-style apizza.",
      descriptionEs: "El local original de Union Avenue de esta pizzería familiar, fundada en 1934, que sirve apizza al estilo de New Haven.",
      sourceUrl: "https://zuppardisapizza.com/west-haven/", verifiedOn: "2026-11-07"
    },
    {
      name: "744 West Restaurant", address: "744 Boston Post Road, West Haven, CT 06516",
      cuisineEn: "Restaurant and bar", cuisineEs: "Restaurante y bar",
      descriptionEn: "A restaurant on Boston Post Road; check its current menu and hours directly before visiting.",
      descriptionEs: "Restaurante en Boston Post Road; consulta directamente su menú y horario actual antes de ir.",
      sourceUrl: "https://744west.com/", verifiedOn: "2026-11-07"
    },
    {
      name: "Dive Bar & Restaurant", address: "24 Ocean Ave, West Haven, CT 06516",
      cuisineEn: "Coastal American restaurant and bar", cuisineEs: "Restaurante y bar de cocina estadounidense costera",
      descriptionEn: "A casual Ocean Avenue restaurant near Long Island Sound with burgers, shareable plates and indoor and outdoor seating; check its current menu and hours.",
      descriptionEs: "Restaurante informal en Ocean Avenue, cerca de Long Island Sound, con hamburguesas, platos para compartir y mesas interiores y exteriores; consulta el menú y horario actuales.",
      sourceUrl: "https://divebarandrestaurant.com/", verifiedOn: "2026-11-07"
    },
    {
      name: "Lorenzo’s Italian Restaurant", address: "39 Elm St, West Haven, CT 06516",
      cuisineEn: "Italian restaurant", cuisineEs: "Restaurante italiano",
      descriptionEn: "An Italian restaurant on Elm Street with a dining room; consult the restaurant directly for current menus, hours and reservations.",
      descriptionEs: "Restaurante italiano en Elm Street con comedor; consulta directamente los menús, horarios y reservas actuales.",
      sourceUrl: "https://www.lorenzoswh.net/contact", verifiedOn: "2026-11-07"
    },
    {
      name: "Duffy’s Tavern", address: "241 Campbell Avenue, West Haven, CT 06516",
      cuisineEn: "Irish pub and American comfort food", cuisineEs: "Pub irlandés y comida casera estadounidense",
      descriptionEn: "A Campbell Avenue Irish pub and restaurant established in 1983, serving comfort food and Sunday brunch; confirm current kitchen hours.",
      descriptionEs: "Pub irlandés y restaurante de Campbell Avenue fundado en 1983, con platos caseros y brunch dominical; confirma el horario actual de cocina.",
      sourceUrl: "https://www.duffystavern.net/", verifiedOn: "2026-11-07"
    },
    {
      name: "Saray Turkish Restaurant", address: "770 Campbell Avenue, West Haven, CT 06516",
      cuisineEn: "Turkish cuisine", cuisineEs: "Cocina turca",
      descriptionEn: "A Campbell Avenue Turkish restaurant whose published menu includes cold appetizers, kebabs, vegetarian dishes and desserts. Confirm current hours and menu directly.",
      descriptionEs: "Restaurante turco en Campbell Avenue cuyo menú publicado incluye entrantes fríos, kebabs, platos vegetarianos y postres. Confirma directamente el horario y menú actuales.",
      sourceUrl: "https://saraykebab.com/", verifiedOn: "2026-11-14"
    },
    {
      name: "Turkish Kebab House", address: "1157 Campbell Avenue, West Haven, CT 06516",
      cuisineEn: "Turkish kebabs and pide", cuisineEs: "Kebabs y pide turcos",
      descriptionEn: "A Campbell Avenue restaurant listing kebabs, Turkish pide, döner, lahmacun and desserts on its own website. Check current service details before visiting.",
      descriptionEs: "Restaurante en Campbell Avenue que anuncia kebabs, pide turco, döner, lahmacun y postres en su propia web. Comprueba los detalles actuales del servicio antes de ir.",
      sourceUrl: "https://www.turkishkebabhousewesthaven.com/", verifiedOn: "2026-11-14"
    },
    {
      name: "Stowe's Seafood", address: "347 Beach Street, West Haven, CT 06516",
      cuisineEn: "Seafood shack and takeout", cuisineEs: "Marisquería informal y comida para llevar",
      descriptionEn: "A Beach Street seafood restaurant across from the shoreline serving freshly prepared fried seafood and other coastal dishes. Its official site states that payment is cash only.",
      descriptionEs: "Marisquería de Beach Street frente a la costa con mariscos fritos preparados al momento y otros platos costeros. Su sitio oficial indica que solo acepta efectivo.",
      sourceUrl: "https://stowesseafoodct.com/", verifiedOn: "2026-11-15"
    },
  ],
  branford: [
    {
      name: "Rosso Vino", address: "130 Shore Dr, Branford, CT 06405",
      cuisineEn: "Italian restaurant", cuisineEs: "Restaurante italiano",
      descriptionEn: "An Italian restaurant on Shore Drive with a published menu; check current dining hours and reservations with the restaurant.",
      descriptionEs: "Restaurante italiano en Shore Drive con menú publicado; consulta directamente los horarios y las reservas.",
      sourceUrl: "https://rossovino.net/menu/", verifiedOn: "2026-11-07"
    },
    {
      name: "Rossitto's Ristorante", address: "284 E Main Street, Branford, CT 06405",
      cuisineEn: "Italian and modern American", cuisineEs: "Cocina italiana y estadounidense contemporánea",
      descriptionEn: "A family-operated restaurant on East Main Street serving Italian classics and modern American specials.",
      descriptionEs: "Restaurante familiar en East Main Street que ofrece clásicos italianos y especialidades estadounidenses contemporáneas.",
      sourceUrl: "https://www.rossittos.com/", verifiedOn: "2026-11-07"
    },
    {
      name: "LoMonaco's Ristorante", address: "990 West Main Street, Branford, CT 06405",
      cuisineEn: "Italian restaurant", cuisineEs: "Restaurante italiano",
      descriptionEn: "An Italian restaurant on West Main Street; verify its current menu and hours directly before visiting.",
      descriptionEs: "Restaurante italiano en West Main Street; confirma directamente el menú y los horarios antes de visitarlo.",
      sourceUrl: "https://www.lomonacos.com/", verifiedOn: "2026-11-07"
    },
    {
      name: "Nellie's", address: "50 Maple St, Branford, CT 06405",
      cuisineEn: "American restaurant and waterfront dining", cuisineEs: "Restaurante estadounidense junto al agua",
      descriptionEn: "A Maple Street restaurant by the Branford River with an all-day menu and seasonal hours; check the restaurant's website before visiting.",
      descriptionEs: "Restaurante de Maple Street junto al río Branford con menú para todo el día y horarios de temporada; consulta su sitio web antes de ir.",
      sourceUrl: "https://nelliesbranford.com/", verifiedOn: "2026-11-07"
    },
    {
      name: "Lenny's Indian Head Inn", address: "205 South Montowese Street, Branford, CT 06405",
      cuisineEn: "New England seafood and American dishes", cuisineEs: "Mariscos de Nueva Inglaterra y platos estadounidenses",
      descriptionEn: "An Indian Neck restaurant established in 1968 serving New England seafood along with steaks and ribs; check current hours directly.",
      descriptionEs: "Restaurante de Indian Neck fundado en 1968 que sirve mariscos de Nueva Inglaterra, además de carnes y costillas; confirma directamente el horario actual.",
      sourceUrl: "https://www.lennysnow.com/", verifiedOn: "2026-11-07"
    }
  ],
  cheshire: [
    {
      name: "Fuoco Apizza", address: "461 W Main St, Cheshire, CT 06410",
      cuisineEn: "Coal-fired apizza", cuisineEs: "Apizza al horno de carbón",
      descriptionEn: "A West Main Street pizzeria specializing in coal-fired apizza, with takeout and catering information on its official website.",
      descriptionEs: "Pizzería en West Main Street especializada en apizza al horno de carbón; su sitio oficial ofrece información sobre pedidos para llevar y catering.",
      sourceUrl: "https://fuocoapizza.com/contact/", verifiedOn: "2026-11-07"
    },
    {
      name: "Viron Rondo Osteria", address: "1721 Highland Ave, Cheshire, CT 06410",
      cuisineEn: "Italian osteria", cuisineEs: "Osteria italiana",
      descriptionEn: "A Highland Avenue Italian restaurant with lunch and dinner menus and a garden bar; consult its official site for current service details.",
      descriptionEs: "Restaurante italiano en Highland Avenue con menús de almuerzo y cena y bar en el jardín; consulta su sitio oficial para conocer los servicios actuales.",
      sourceUrl: "https://www.vironrondoosteria.com/our-menu/", verifiedOn: "2026-11-07"
    },
    {
      name: "Vespucci's Restaurant", address: "150 Main Street, Cheshire, CT 06410",
      cuisineEn: "Italian restaurant", cuisineEs: "Restaurante italiano",
      descriptionEn: "A Main Street Italian restaurant serving pasta, pizza and other dishes, with catering and reservation information on its website.",
      descriptionEs: "Restaurante italiano en Main Street que sirve pasta, pizza y otros platos; su sitio web incluye información sobre catering y reservas.",
      sourceUrl: "https://vespuccisrestaurant.com/", verifiedOn: "2026-11-07"
    },
    {
      name: "Rossini's Italian Restaurant & Pizza", address: "529 West Main Street, Cheshire, CT 06410",
      cuisineEn: "Italian restaurant and pizza", cuisineEs: "Restaurante italiano y pizzería",
      descriptionEn: "A West Main Street Italian restaurant and pizzeria that says it opened in 1979; check its official menu and opening days before visiting.",
      descriptionEs: "Restaurante italiano y pizzería en West Main Street que indica haber abierto en 1979; consulta su menú oficial y los días de apertura antes de visitarlo.",
      sourceUrl: "https://cheshirerossini.com/", verifiedOn: "2026-11-07"
    },
    {
      name: "Bella'Gio Ristorante & Pizzeria", address: "835 West Main Street, Cheshire, CT 06410",
      cuisineEn: "Italian restaurant and pizza", cuisineEs: "Restaurante italiano y pizzería",
      descriptionEn: "A West Main Street restaurant with pizza and Italian dishes, including a published menu and contact information on its website.",
      descriptionEs: "Restaurante en West Main Street con pizzas y platos italianos; publica su menú y datos de contacto en su sitio web.",
      sourceUrl: "https://www.bellagioct.com/menu", verifiedOn: "2026-11-07"
    }
  ],
  north_haven: [
    {
      name: "J Roo's Restaurant", address: "243 State Street, North Haven, CT 06473",
      cuisineEn: "American, Italian and pizza", cuisineEs: "Cocina estadounidense, italiana y pizza",
      descriptionEn: "A State Street restaurant serving pizza and American and Italian dishes, with group dining and catering information on its website.",
      descriptionEs: "Restaurante en State Street con pizzas y platos estadounidenses e italianos; su sitio web ofrece información sobre comidas para grupos y catering.",
      sourceUrl: "https://www.jroosrestaurant.com/visit", verifiedOn: "2026-11-07"
    },
    {
      name: "Ludal Italian Restaurant", address: "28-30 Broadway, North Haven, CT 06473",
      cuisineEn: "Italian restaurant", cuisineEs: "Restaurante italiano",
      descriptionEn: "A Broadway Italian restaurant offering lunch, dinner, takeout and private-event dining; consult its official site for current service.",
      descriptionEs: "Restaurante italiano en Broadway con almuerzo, cena, comida para llevar y eventos privados; consulta su sitio oficial para conocer el servicio actual.",
      sourceUrl: "https://www.ludalct.com/visit", verifiedOn: "2026-11-07"
    },
    {
      name: "Bellini's Italian Restaurant & Pizza", address: "2 Broadway, North Haven, CT 06473",
      cuisineEn: "Italian restaurant and pizza", cuisineEs: "Restaurante italiano y pizzería",
      descriptionEn: "A Broadway Italian restaurant offering pizza, dining, takeout, catering and banquet menus.",
      descriptionEs: "Restaurante italiano en Broadway con pizzas, servicio de comedor, comida para llevar, catering y menús para banquetes.",
      sourceUrl: "https://bellinispizza.com/?page=contact", verifiedOn: "2026-11-07"
    },
    {
      name: "La Lupa Ristorante", address: "344 Washington Avenue, North Haven, CT 06473",
      cuisineEn: "Italian restaurant and brick-oven pizza", cuisineEs: "Restaurante italiano y pizza al horno de ladrillo",
      descriptionEn: "A Washington Avenue Italian restaurant publishing dinner, pizza, children's and catering menus.",
      descriptionEs: "Restaurante italiano en Washington Avenue que publica menús de cena, pizza, opciones infantiles y catering.",
      sourceUrl: "https://lalupact.com/", verifiedOn: "2026-11-07"
    },
    {
      name: "Giulio's Pizza Restaurant", address: "126 Middletown Avenue, North Haven, CT 06473",
      cuisineEn: "Pizza and Italian dishes", cuisineEs: "Pizza y platos italianos",
      descriptionEn: "A Middletown Avenue pizza restaurant with Italian dinners, appetizers and an adjoining lounge; check current hours before visiting.",
      descriptionEs: "Pizzería en Middletown Avenue con cenas italianas, aperitivos y un salón contiguo; confirma los horarios antes de visitarla.",
      sourceUrl: "https://giuliospizza.com/", verifiedOn: "2026-11-07"
    }
  ],
  orange: [
    {"name":"MISSION BBQ","address":"550 Boston Post Road, Unit A, Orange, CT 06477","cuisineEn":"American barbecue","cuisineEs":"Barbacoa estadounidense","descriptionEn":"A Boston Post Road barbecue restaurant offering dine-in meals, online ordering and catering; check its official location page for current hours and holiday closures.","descriptionEs":"Restaurante de barbacoa en Boston Post Road con servicio de comedor, pedidos en línea y catering; consulta la página oficial del local para conocer los horarios y cierres festivos.","sourceUrl":"https://mission-bbq.com/locations-and-menu/orange-ct/","verifiedOn":"2026-11-15"},
    { name: "Baja's Mexican Restaurant", address: "63 Boston Post Road, Orange, CT 06477", cuisineEn: "California-style Mexican food", cuisineEs: "Comida mexicana al estilo de California", descriptionEn: "A Boston Post Road restaurant offering Mexican dishes, Sunday brunch and dine-in or takeout; check its posted Wednesday-to-Sunday service schedule.", descriptionEs: "Restaurante de Boston Post Road con platos mexicanos, brunch dominical y opciones para comer allí o llevar; consulta su horario publicado de miércoles a domingo.", sourceUrl: "https://bajamexorange.com/", verifiedOn: "2026-11-14" },
    { name: "Coromandel Cuisine of India", address: "185 Boston Post Road, Orange, CT 06477", cuisineEn: "Regional Indian cuisine", cuisineEs: "Cocina regional de la India", descriptionEn: "An Indian restaurant offering tandoori, vegetarian, seafood and biryani selections, with separate lunch and dinner hours published online.", descriptionEs: "Restaurante indio con opciones tandoori, vegetarianas, de mariscos y biryani; publica horarios separados para almuerzo y cena.", sourceUrl: "https://www.coromandelorange.com/", verifiedOn: "2026-11-14" },
    {"name":"Gabriele’s Ristorante Italiano","address":"326 Boston Post Road, Orange, CT 06477","cuisineEn":"Italian restaurant and pizza","cuisineEs":"Restaurante italiano y pizzería","descriptionEn":"A Boston Post Road Italian restaurant serving pasta, pizza, seafood and steaks, with lunch and dinner menus on its official website. Check current service before visiting.","descriptionEs":"Restaurante italiano de Boston Post Road con pasta, pizza, mariscos y carnes; publica menús de almuerzo y cena en su sitio oficial. Consulta el servicio actual antes de ir.","sourceUrl":"https://www.gabrielect.com/","verifiedOn":"2026-11-14"},
    {"name":"Chip's Family Restaurant","address":"321 Boston Post Road, Orange, CT 06477","cuisineEn":"Breakfast and American family dining","cuisineEs":"Desayunos y cocina familiar estadounidense","descriptionEn":"A Boston Post Road family restaurant known for pancakes and offering breakfast, lunch and dinner; consult its website for current menus and hours.","descriptionEs":"Restaurante familiar de Boston Post Road conocido por sus panqueques, con desayunos, almuerzos y cenas; consulta su sitio web para ver los menús y horarios actuales.","sourceUrl":"https://chipsrestaurants.com/chips-family-restaurant-in-orange-ct/","verifiedOn":"2026-11-12"},
    {"name":"Ola Restaurant","address":"350 Boston Post Road, Orange, CT 06477","cuisineEn":"Nuevo Latino cuisine","cuisineEs":"Cocina nuevo latinoamericana","descriptionEn":"A Boston Post Road restaurant presenting Latin-inspired dishes and a bar; its website lists current dining hours and contact information.","descriptionEs":"Restaurante de Boston Post Road con platos de inspiración latinoamericana y bar; su sitio web publica horarios y datos de contacto.","sourceUrl":"https://www.olarestaurantct.com/orange/","verifiedOn":"2026-11-12"},
    {"name":"Puerto Vallarta","address":"377 Boston Post Road, Orange, CT","cuisineEn":"Mexican cuisine","cuisineEs":"Cocina mexicana","descriptionEn":"A Mexican restaurant on Boston Post Road with traditional dishes, tableside guacamole and a cocktail menu; verify current service details directly.","descriptionEs":"Restaurante mexicano en Boston Post Road con platos tradicionales, guacamole preparado junto a la mesa y cócteles; confirma los detalles del servicio directamente.","sourceUrl":"https://puertovallartausa.com/orange","verifiedOn":"2026-11-12"}
  ],

  wallingford: [
    {"name":"Los Parceros Restaurant","address":"253 S Colony Street, Wallingford, CT 06492","cuisineEn":"Colombian cuisine","cuisineEs":"Cocina colombiana","descriptionEn":"A South Colony Street Colombian restaurant; check the restaurant's own site for current ordering and opening hours.","descriptionEs":"Restaurante colombiano de South Colony Street; consulta su sitio oficial para confirmar pedidos y horarios.","sourceUrl":"https://losparcerosrestaurantct.com/","verifiedOn":"2026-11-14"},
    {"name":"Serafino's Restaurant","address":"72 South Turnpike Road, Wallingford, CT 06492","cuisineEn":"Italian restaurant and catering","cuisineEs":"Restaurante italiano y servicio de catering","descriptionEn":"An Italian restaurant offering pasta, pizza and private-event catering; check its website for current menus and reservations.","descriptionEs":"Restaurante italiano con pasta, pizza y servicio de catering para eventos privados; consulta su sitio web para ver menús y reservas.","sourceUrl":"https://serafinorestaurant.com/","verifiedOn":"2026-11-14"},
    {"name":"Trackside Brick Oven Pizzeria","address":"118 Dudley Avenue, Wallingford, CT 06492","cuisineEn":"Brick-oven pizza","cuisineEs":"Pizza al horno de ladrillo","descriptionEn":"A Dudley Avenue brick-oven pizzeria; consult the official location page for current opening days.","descriptionEs":"Pizzería de horno de ladrillo en Dudley Avenue; consulta la página oficial para confirmar los días de apertura.","sourceUrl":"https://tracksidepizzeria.com/location","verifiedOn":"2026-11-14"},
    {"name":"Michael's Trattoria","address":"344 Center Street, Wallingford, CT 06492","cuisineEn":"Italian dining and pizza","cuisineEs":"Cocina italiana y pizza","descriptionEn":"A Center Street Italian restaurant publishing pasta, pizza, seafood and catering menus.","descriptionEs":"Restaurante italiano de Center Street que publica menús de pasta, pizza, mariscos y catering.","sourceUrl":"https://michaelstrattoria.com/menu","verifiedOn":"2026-11-14"},
    {"name":"Los Mariachis Grill","address":"105 North Colony Street, Wallingford, CT 06492","cuisineEn":"Mexican restaurant","cuisineEs":"Restaurante mexicano","descriptionEn":"A North Colony Street Mexican restaurant with online ordering and reservation information on its official site.","descriptionEs":"Restaurante mexicano de North Colony Street con pedidos en línea e información de reservas en su sitio oficial.","sourceUrl":"https://losmariachisgrill.com/reservations/","verifiedOn":"2026-11-14"}
  ],
  hamden: [
    { name: "Eli's on Whitney", address: "2392 Whitney Avenue, Hamden, CT 06518", cuisineEn: "American restaurant and bar", cuisineEs: "Restaurante y bar de cocina estadounidense", descriptionEn: "A Whitney Avenue restaurant serving burgers, steaks, salads and seafood, with a large bar and dining space. Confirm current hours directly.", descriptionEs: "Restaurante de Whitney Avenue con hamburguesas, carnes, ensaladas y mariscos, además de un bar amplio y espacio para comer. Confirma directamente el horario actual.", sourceUrl: "https://elisrg.com/whitney/", verifiedOn: "2026-11-15" },
    { name: "Haven Beer Company", address: "2323 Whitney Avenue, Hamden, CT 06518", cuisineEn: "Craft brewery and American comfort food", cuisineEs: "Cervecería artesanal y comida casera estadounidense", descriptionEn: "A Whitney Avenue brewery and restaurant with a kitchen, taproom, pizza and private gathering spaces; its website describes nearby parking options.", descriptionEs: "Cervecería y restaurante de Whitney Avenue con cocina, sala de degustación, pizza y espacios para reuniones privadas; su web informa sobre opciones de estacionamiento cercanas.", sourceUrl: "https://havenbeerco.com/contact/", verifiedOn: "2026-11-15" },
    { name: "Playwright Irish Pub", address: "1232 Whitney Avenue, Hamden, CT 06517", cuisineEn: "Irish pub and American restaurant", cuisineEs: "Pub irlandés y restaurante estadounidense", descriptionEn: "A Whitneyville pub offering Irish and American lunch and dinner dishes, Sunday Irish breakfast, outdoor decks and banquet facilities. Check the restaurant's site for current service times.", descriptionEs: "Pub de Whitneyville con almuerzos y cenas irlandesas y estadounidenses, desayuno irlandés los domingos, terrazas y salones para eventos. Consulta su sitio web para confirmar los horarios actuales.", sourceUrl: "https://www.playwrightirishpub.com/about-us", verifiedOn: "2026-11-15" },
    { name: "MiKro Depot", address: "0 Depot Avenue, Hamden, CT 06518", cuisineEn: "Gastropub and craft beer", cuisineEs: "Gastropub y cerveza artesanal", descriptionEn: "A restaurant beside the rail trail serving craft beer, shared plates, sandwiches and heartier dishes, with indoor and patio seating and Sunday brunch. Check its current kitchen hours.", descriptionEs: "Restaurante junto al sendero ferroviario con cervezas artesanales, platos para compartir, sándwiches y comidas completas, con mesas interiores, patio y brunch dominical. Confirma el horario de cocina.", sourceUrl: "https://www.mikrodepot.com/", verifiedOn: "2026-11-15" },
    { name: "Ristorante Luce", address: "2987 Whitney Avenue, Hamden, CT 06518", cuisineEn: "Italian restaurant", cuisineEs: "Restaurante italiano", descriptionEn: "A Whitney Avenue Italian restaurant with lunch and dinner menus, seasonal specials and space for group occasions. Consult its official website for reservations and current service days.", descriptionEs: "Restaurante italiano en Whitney Avenue con menús de almuerzo y cena, especialidades de temporada y opciones para reuniones de grupo. Consulta su sitio oficial para reservas y días de servicio actuales.", sourceUrl: "https://ristoranteluce.net/", verifiedOn: "2026-11-15" }
  ],
  meriden: [
    { name: "Ted's Restaurant", address: "1046 Broad Street, Meriden, CT 06450", cuisineEn: "Steamed cheeseburgers", cuisineEs: "Hamburguesas al vapor", descriptionEn: "A Broad Street counter restaurant specializing in steamed cheeseburgers; its official site also describes catering and food trucks.", descriptionEs: "Restaurante de Broad Street especializado en hamburguesas al vapor; su sitio oficial también informa sobre catering y camiones de comida.", sourceUrl: "https://tedsrestaurant.com/contact/", verifiedOn: "2026-11-15" },
    { name: "Huxley's Bookmark Café", address: "1376 East Main Street, Meriden, CT 06450", cuisineEn: "Breakfast and lunch café", cuisineEs: "Cafetería de desayunos y almuerzos", descriptionEn: "An East Main Street café serving breakfast and lunch, including pancakes and French toast; confirm current hours before visiting.", descriptionEs: "Cafetería de East Main Street con desayunos y almuerzos, incluidos panqueques y tostadas francesas; confirma el horario antes de visitarla.", sourceUrl: "https://huxleyscafe.net/", verifiedOn: "2026-11-15" },
    { name: "Lido's Restaurant & Pizzeria", address: "75 Pomeroy Avenue, Meriden, CT 06450", cuisineEn: "Italian restaurant and pizza", cuisineEs: "Restaurante italiano y pizzería", descriptionEn: "A Pomeroy Avenue Italian restaurant offering pizza, pasta, entrées and catering, with current menus on its website.", descriptionEs: "Restaurante italiano de Pomeroy Avenue con pizza, pasta, platos principales y catering; publica sus menús en su sitio web.", sourceUrl: "https://lidositalian.com/", verifiedOn: "2026-11-15" },
    { name: "Illiano's Ristorante & Pizzeria", address: "510 West Main Street, Unit A, Meriden, CT 06451", cuisineEn: "Pizza and Italian dishes", cuisineEs: "Pizza y platos italianos", descriptionEn: "A West Main Street restaurant whose official location page lists dining, ordering and catering options.", descriptionEs: "Restaurante de West Main Street cuya página oficial ofrece información sobre comidas, pedidos y catering.", sourceUrl: "https://meriden.illianosct.com/locations", verifiedOn: "2026-11-15" },
    { name: "The Little Rendezvous", address: "256 Pratt Street, Meriden, CT 06450", cuisineEn: "Coal-fired pizza", cuisineEs: "Pizza al horno de carbón", descriptionEn: "A Pratt Street pizzeria specializing in coal-fired pies; consult the restaurant website for current opening hours and service updates.", descriptionEs: "Pizzería de Pratt Street especializada en pizzas al horno de carbón; consulta el sitio oficial para confirmar horarios y novedades del servicio.", sourceUrl: "https://thelittlevous.com/", verifiedOn: "2026-11-15" }
  ],
};

export function getVerifiedTownRestaurants(slug: string): VerifiedRestaurant[] {
  const legacySlug = slug === 'old-saybrook' ? 'oldSaybrook' : slug.replace(/-/g, '_');
  return verifiedTownRestaurants[slug] ?? verifiedTownRestaurants[legacySlug] ?? [];
}
