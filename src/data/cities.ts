// Static geographic database for Geo·Lab 3D Earth Atlas
export interface CityNews {
  source: string;
  title: string;
  ago: string;
}

export interface CityData {
  id: string;
  name: string;
  flag: string;
  country: string;
  lat: number;
  lng: number;
  timezone: string;
  continent: string;
  population: string;
  desc: string;
  history: string;
  news: CityNews[];
}

export const CITIES_DATA: CityData[] = [
  {
    id: "new-york",
    name: "New York",
    flag: "🇺🇸",
    country: "United States",
    lat: 40.7128,
    lng: -74.0060,
    timezone: "America/New_York",
    continent: "North America",
    population: "8.3 million (8.8m metro)",
    desc: "A globally central metropolis of art, business, fashion, and technology, famed for its iconic skyline and neon grid.",
    history: "Originally established as a Dutch trading post called New Amsterdam in 1624, the city was renamed New York in 1664 when captured by the English.",
    news: [
      { source: "Times Science", title: "Hudson River Estuary experiences unexpected biodiversity boom.", ago: "2h ago" },
      { source: "EcoNYC Daily", title: "Central Park pilot testing high-density urban micro-forest grids.", ago: "5h ago" },
      { source: "GeoLab Dispatch", title: "Local astronomical observatory captures stunning solar alignment.", ago: "12h ago" }
    ]
  },
  {
    id: "london",
    name: "London",
    flag: "🇬🇧",
    country: "United Kingdom",
    lat: 51.5074,
    lng: -0.1278,
    timezone: "Europe/London",
    continent: "Europe",
    population: "8.9 million",
    desc: "A highly influential historic capital bridging old world architectural styles with modern mercantile energy.",
    history: "Founded by the Romans as Londinium around 43 AD, London contains elements of its ancient wall alongside modern structures like the Shard.",
    news: [
      { source: "Thames Watch", title: "Thames Barrier undergoing full structural diagnostics ahead of high tides.", ago: "1h ago" },
      { source: "Museum Grid", title: "Rare Tudor relic discovered during architectural survey near City of London.", ago: "4h ago" },
      { source: "UK Eco", title: "New electric public transit routes activated across East London districts.", ago: "9h ago" }
    ]
  },
  {
    id: "tokyo",
    name: "Tokyo",
    flag: "🇯🇵",
    country: "Japan",
    lat: 35.6762,
    lng: 139.6503,
    timezone: "Asia/Tokyo",
    continent: "Asia",
    population: "14.0 million (37.4m metro)",
    desc: "The world's most populous metropolitan zone, combining towering neon structures with preserved, quiet shrines.",
    history: "Originally a small fishing village named Edo, the city became the de facto capital of Japan in 1603 under the Tokugawa Shogunate.",
    news: [
      { source: "Tech Japan", title: "Tokyo metro tests low-energy kinetic flooring tiles inside high-traffic stations.", ago: "3h ago" },
      { source: "Asia Urban", title: "Sumida River restoration project reports return of native avian populations.", ago: "6h ago" },
      { source: "Nature Lab", title: "Mount Fuji research facility deploys remote seismic monitoring array.", ago: "1d ago" }
    ]
  },
  {
    id: "sydney",
    name: "Sydney",
    flag: "🇦🇺",
    country: "Australia",
    lat: -33.8688,
    lng: 151.2093,
    timezone: "Australia/Sydney",
    continent: "Oceania",
    population: "5.3 million",
    desc: "A massive coastal city famous for its sail-shaped opera house and gorgeous sandstone cliffs tracing the Tasman Sea.",
    history: "Inhabited by Indigenous Australians for at least 30,000 years, Sydney became the first British penal colony in Australia in 1788.",
    news: [
      { source: "Port Watch", title: "Sydney Harbour bioluminescent plankton events observed near Middle Harbour.", ago: "1h ago" },
      { source: "Southern Star", title: "Solar array grid surpasses 55% peak municipal target near Western Sydney.", ago: "3h ago" },
      { source: "GeoLab AU", title: "Thermal tracking project charts urban canopy heat patterns in historic districts.", ago: "8h ago" }
    ]
  },
  {
    id: "paris",
    name: "Paris",
    flag: "🇫🇷",
    country: "France",
    lat: 48.8566,
    lng: 2.3522,
    timezone: "Europe/Paris",
    continent: "Europe",
    population: "2.1 million (11.1m metro)",
    desc: "The historic city of light, showcasing iconic Beaux-Arts boulevards, monumental landmarks, and romantic cafes.",
    history: "Grew from a 3rd-century BC Celtic settlement on the Île de la Cité (Lutetia) into the leading medieval center of European philosophy.",
    news: [
      { source: "Seine Weekly", title: "Seine ecological cleanup efforts record highest water quality in 60 years.", ago: "2h ago" },
      { source: "Paris Urban", title: "Car-free zones expanded again across the central historical 4th arrondissement.", ago: "5h ago" },
      { source: "Art Science", title: "Louvre digital archive updates with ultra-high resolution multispectral maps.", ago: "1d ago" }
    ]
  },
  {
    id: "delhi",
    name: "Delhi",
    flag: "🇮🇳",
    country: "India",
    lat: 28.6139,
    lng: 77.2090,
    timezone: "Asia/Kolkata",
    continent: "Asia",
    population: "16.7 million (32.9m metro)",
    desc: "A massive territory blending bustling medieval markets with elegant colonial sandstone monuments.",
    history: "Inhabited continuously since the 6th century BC, serving as the historical capital of the Delhi Sultanate and Mughal Empire.",
    news: [
      { source: "Delhi Science", title: "Major urban forest micro-grids launched in Dwarka to lower summer heat peaks.", ago: "4h ago" },
      { source: "Heritage Trust", title: "Restoration of historic Baoli (stepwell) structures returns freshwater reserves.", ago: "12h ago" },
      { source: "Tech Delhi", title: "Rooftop solar initiative scales up, adding 150MW to local clean grid.", ago: "1d ago" }
    ]
  },
  {
    id: "moscow",
    name: "Moscow",
    flag: "🇷🇺",
    country: "Russia",
    lat: 55.7558,
    lng: 37.6173,
    timezone: "Europe/Moscow",
    continent: "Europe",
    population: "13.0 million",
    desc: "The northernmost megacity, where the striking onion domes of St. Basil's sit next to soaring glass skyscrapers.",
    history: "First mentioned in historical records in 1147, it grew to become the capital of the Grand Duchy, the Tsardom, and the USSR.",
    news: [
      { source: "Nordic Tech", title: "New electric river tram lines expanded to connect direct peripheral suburbs.", ago: "5h ago" },
      { source: "Mosva Eco", title: "State forestry survey reports high badger and deer activity in Sokolniki Park.", ago: "9h ago" },
      { source: "GeoLab RU", title: "Permafrost monitoring stations report updated remote telemetry results.", ago: "1d ago" }
    ]
  },
  {
    id: "rio",
    name: "Rio de Janeiro",
    flag: "🇧🇷",
    country: "Brazil",
    lat: -22.9068,
    lng: -43.1729,
    timezone: "America/Sao_Paulo",
    continent: "South America",
    population: "6.7 million (13.6m metro)",
    desc: "A lush, dramatic coastal metropolis tucked between steep green peaks and sweeping sand beaches.",
    history: "Founded by the Portuguese in 1565. Served as the capital of the Kingdom of Portugal during the Napoleonic Invasions.",
    news: [
      { source: "Rio Green", title: "Tijuca Rainforest restoration project catalogs new species of bromeliads.", ago: "3h ago" },
      { source: "Guanabara Sci", title: "Advanced marine barrier systems successfully filter storm-runoff currents.", ago: "7h ago" },
      { source: "Carioca Eco", title: "Solar initiatives expand to supply 40% of public school electricity needs.", ago: "14h ago" }
    ]
  },
  {
    id: "shanghai",
    name: "Shanghai",
    flag: "🇨🇳",
    country: "China",
    lat: 31.2304,
    lng: 121.4737,
    timezone: "Asia/Shanghai",
    continent: "Asia",
    population: "26.3 million",
    desc: "A massive financial hub where European colonial facades on the Bund contrast with modern supertall skyscrapers.",
    history: "Evolved from a quiet fishing town into Germany, British, and US concession zones after the Treaty of Nanjing in 1842.",
    news: [
      { source: "Pudong Tech", title: "Experimental self-driving maglev-shuttle routes cross central finance sector.", ago: "2h ago" },
      { source: "East Ocean", title: "Yangtze River estuary ecological reserve records surge in local finless porpoises.", ago: "5h ago" },
      { source: "GeoLab Shanghai", title: "Subtle crustal tilt tracking system successfully calibrated inside Jin Mao Tower.", ago: "18h ago" }
    ]
  },
  {
    id: "dubai",
    name: "Dubai",
    flag: "🇦🇪",
    country: "United Arab Emirates",
    lat: 25.2048,
    lng: 55.2708,
    timezone: "Asia/Dubai",
    continent: "Asia",
    population: "3.5 million",
    desc: "A high-tech desert oasis known for futuristic architecture, artificial archipelagos, and luxury aviation.",
    history: "Started as a small 18th-century fishing and pearling settlement which unified into the modern UAE state structure in 1971.",
    news: [
      { source: "Gulf Green", title: "Massive mangrove forestation project achieves 1.2 million sapling target.", ago: "2h ago" },
      { source: "Desert Tech", title: "Burj Khalifa solar-panel system gets AI-monitored self-cleaning dust-wiper bots.", ago: "6h ago" },
      { source: "Aviation Lab", title: "New air-traffic control system rolls out dynamic thermodynamic wind vectoring.", ago: "1d ago" }
    ]
  },
  {
    id: "buenos-aires",
    name: "Buenos Aires",
    flag: "🇦🇷",
    country: "Argentina",
    lat: -34.6037,
    lng: -58.3816,
    timezone: "America/Argentina/Buenos_Aires",
    continent: "South America",
    population: "3.0 million (15.6m metro)",
    desc: "A rich cultural hub noted for its grand European layout, fiery tango salons, and historic neighborhoods.",
    history: "Founded in 1536, it resisted British invasions in 1806 and went on to lead Argentina's war of independence in 1810.",
    news: [
      { source: "Plata Monitor", title: "Plata River silt deposits monitored via high-frequency satellite imaging.", ago: "3h ago" },
      { source: "Palermo Verde", title: "Urban gardens project provides organic distribution to local central markets.", ago: "8h ago" },
      { source: "GeoLab AR", title: "Museum of Natural History uncovers massive Megatherium fossil in Patagonia.", ago: "1d ago" }
    ]
  },
  {
    id: "singapore",
    name: "Singapore",
    flag: "🇸🇬",
    country: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
    timezone: "Asia/Singapore",
    continent: "Asia",
    population: "5.6 million",
    desc: "A highly advanced garden-city state featuring cutting-edge biosphere domes and supertree solar canopies.",
    history: "An ancient trading port known as Temasek, it was refounded in 1819 by Stamford Raffles as a modern British outpost.",
    news: [
      { source: "Sg Science", title: "Marina Bay Supertrees upgrade solar-collectors to record 30% conversion efficiency.", ago: "1h ago" },
      { source: "Rainforest Lab", title: "MacRitchie Reservoir survey detects rare species of native freshwater crabs.", ago: "4h ago" },
      { source: "Changi Tech", title: "Water recycling hub achieves 100% processing efficiency metrics.", ago: "10h ago" }
    ]
  },
  {
    id: "seoul",
    name: "Seoul",
    flag: "🇰🇷",
    country: "South Korea",
    lat: 37.5665,
    lng: 126.9780,
    timezone: "Asia/Seoul",
    continent: "Asia",
    population: "9.7 million (26.0m metro)",
    desc: "A hyper-connected metropolis where ancient Joseon palaces sit beside high-speed glass skyscrapers.",
    history: "Settled as Hanseong in 18 BC, it served as the royal capital of the Joseon Dynasty for over five centuries.",
    news: [
      { source: "Han River Sci", title: "Han River water temp monitors track early summer thermal thermal currents.", ago: "3h ago" },
      { source: "Tech Seoul", title: "Gyeongbokgung palace launches augmented reality real-time layout projection.", ago: "8h ago" },
      { source: "Korea Eco", title: "City introduces fully electric automated freight trucks for overnight delivery.", ago: "16h ago" }
    ]
  },
  {
    id: "cairo",
    name: "Cairo",
    flag: "🇪🇬",
    country: "Egypt",
    lat: 30.0444,
    lng: 31.2357,
    timezone: "Africa/Cairo",
    continent: "Africa",
    population: "9.5 million (22.0m metro)",
    desc: "An ancient dusty jewel on the Nile, linking centuries of Islamic architecture with the nearby Giza pyramids.",
    history: "Founded in 969 AD by the Fatimid dynasty, Cairo succeeded ancient Memphis as the cultural epicenter of the Arab world.",
    news: [
      { source: "Nile Watch", title: "Grand Egyptian Museum deploys high-safety preservation environmental pods.", ago: "4h ago" },
      { source: "Cairo Urban", title: "Advanced desert-greening corridor project plants 10,000 native acacia trees.", ago: "9h ago" },
      { source: "Desert Geo", title: "Giza plateau underground lidar mapping maps previously uncharted cavities.", ago: "1d ago" }
    ]
  },
  {
    id: "mexico-city",
    name: "Mexico City",
    flag: "🇲🇽",
    country: "Mexico",
    lat: 19.4326,
    lng: -99.1332,
    timezone: "America/Mexico_City",
    continent: "North America",
    population: "9.2 million (22.5m metro)",
    desc: "A high-altitude capital built on the primary Aztec basin, renowned for street food and colonial architecture.",
    history: "Erected directly over the Aztec capital Tenochtitlan, founded in 1325, which sat on an island in the middle of Lake Texcoco.",
    news: [
      { source: "Valley Monitor", title: "Seismic sensor grid in Chapultepec upgraded to sub-millisecond precision.", ago: "2h ago" },
      { source: "Aztec Eco", title: "Xochimilco chinampas (floating gardens) report high water-retention rates.", ago: "7h ago" },
      { source: "CDMX Tech", title: "Metro energy grid transitions to 30% geothermal solar hybrid inputs.", ago: "15h ago" }
    ]
  },
  {
    id: "cape-town",
    name: "Cape Town",
    flag: "🇿🇦",
    country: "South Africa",
    lat: -33.9249,
    lng: 18.4241,
    timezone: "Africa/Johannesburg",
    continent: "Africa",
    population: "4.6 million",
    desc: "The breathtaking southern tip of Africa, dominated by the flat-topped plateau of Table Mountain.",
    history: "Historically served as a crucial harbor and supply station for Dutch West India ships sailing to East Africa.",
    news: [
      { source: "Table Coast", title: "Table Mountain fynbos vegetation survey shows zero invasive species growth.", ago: "3h ago" },
      { source: "Ocean Lab", title: "False Bay researchers monitor migration of local great white shark pods.", ago: "8h ago" },
      { source: "Cape Tech", title: "Atlantic current wind energy plant hits maximum generation during storms.", ago: "18h ago" }
    ]
  },
  {
    id: "istanbul",
    name: "Istanbul",
    flag: "🇹🇷",
    country: "Turkey",
    lat: 41.0082,
    lng: 28.9784,
    timezone: "Europe/Istanbul",
    continent: "Europe",
    population: "15.4 million",
    desc: "A beautiful intercontinental city connecting Europe and Asia across the deep, currents-filled Bosphorus.",
    history: "Formerly Byzantium and Constantinople, it was the historic imperial capital of the Roman, Byzantine, and Ottoman empires.",
    news: [
      { source: "Bosphorus Sci", title: "Undersea current turbines in Bosphorus generate record megawatt hour targets.", ago: "1h ago" },
      { source: "Golden Horn", title: "Archaeologists restore 5th-century Byzantine water cistern nahe Sultanahmet.", ago: "5h ago" },
      { source: "Istanbul Daily", title: "High-definition seismic monitoring system reports stable continental plates.", ago: "12h ago" }
    ]
  },
  {
    id: "bangkok",
    name: "Bangkok",
    flag: "🇹🇭",
    country: "Thailand",
    lat: 13.7563,
    lng: 100.5018,
    timezone: "Asia/Bangkok",
    continent: "Asia",
    population: "8.3 million (14.6m metro)",
    desc: "A rich network of canals and grand golden temples, with vibrant street life and dense commercial blocks.",
    history: "Grew from a small trade station during the Ayutthaya Kingdom to the royal seat of the Chakri Dynasty in 1782.",
    news: [
      { source: "Chao Phraya", title: "Chao Phraya River flood barriers report successful defense against storm surges.", ago: "4h ago" },
      { source: "Thai Eco", title: "Bangkok green-spaces project transforms old railway lines into linear parks.", ago: "11h ago" },
      { source: "Siam Tech", title: "Electric canal passenger boats roll out across secondary historic lock systems.", ago: "1d ago" }
    ]
  },
  {
    id: "los-angeles",
    name: "Los Angeles",
    flag: "🇺🇸",
    country: "United States",
    lat: 34.0522,
    lng: -118.2437,
    timezone: "America/Los_Angeles",
    continent: "North America",
    population: "3.9 million (13.2m metro)",
    desc: "A sprawling coastal basin of movies, music, aerospace, and car culture, framed by the rugged San Gabriel spikes.",
    history: "Founded in 1781 by Spanish governor Felipe de Neve as 'El Pueblo de la Reina de los Ángeles' in colonial Alta California.",
    news: [
      { source: "Pacific Watch", title: "Santa Monica marine sanctuary reports high dolphin pod activity near coast.", ago: "3h ago" },
      { source: "Griffith Science", title: "Solar telescope captures solar flare eruption with high-definition optical filters.", ago: "9h ago" },
      { source: "LA Basin Eco", title: "New water recycling hubs achieve 50 million galloon daily purify targets.", ago: "1d ago" }
    ]
  },
  {
    id: "berlin",
    name: "Berlin",
    flag: "🇩🇪",
    country: "Germany",
    lat: 52.5200,
    lng: 13.4050,
    timezone: "Europe/Berlin",
    continent: "Europe",
    population: "3.7 million",
    desc: "A creative and historic European capital, defined by grand classical columns, concrete monuments, and graffiti art.",
    history: "Divided by the infamous Wall during the Cold War from 1961 to 1989, it is now an integrated technological hub.",
    news: [
      { source: "Spree Eco", title: "Spree river floating filtration platforms cleared for swimming tests.", ago: "4h ago" },
      { source: "Berlin Tech", title: "Experimental electric road bike Lanes trace historical Berlin Wall trail.", ago: "8h ago" },
      { source: "Tempelhof Lab", title: "Former airport fields converted into wildflower bee sanctuary zones.", ago: "1d ago" }
    ]
  },
  {
    id: "toronto",
    name: "Toronto",
    flag: "🇨🇦",
    country: "Canada",
    lat: 43.6532,
    lng: -79.3832,
    timezone: "America/Toronto",
    continent: "North America",
    population: "2.9 million (6.2m metro)",
    desc: "A soaring Canadian skyline on Lake Ontario, acting as a global center of finance, AI research, and diverse cultures.",
    history: "Evolved from Fort Rouillé in 1750, then incorporated as York in 1793, before renaming to Toronto in 1834.",
    news: [
      { source: "Lake Ontario Science", title: "Automated water-quality sensors detect record clarity in Toronto Inner Harbour.", ago: "2h ago" },
      { source: "AI Canada", title: "University of Toronto engineering labs announce new neural-network spatial model.", ago: "7h ago" },
      { source: "CN Watch", title: "CN Tower structural health check completes ahead of seasonal high-wind checks.", ago: "12h ago" }
    ]
  },
  {
    id: "lagos",
    name: "Lagos",
    flag: "🇳🇬",
    country: "Nigeria",
    lat: 6.5244,
    lng: 3.3792,
    timezone: "Africa/Lagos",
    continent: "Africa",
    population: "15.3 million (24.0m metro)",
    desc: "An energetic African megacity spread across islands, peninsulas, and lagoons, driving finance and Nollywood.",
    history: "A historical Yoruba settlement called Eko, it grew into a crucial colonial Atlantic port under British control.",
    news: [
      { source: "Lagos Lagoon", title: "Lekki coastal protection program installs durable wave-breaker defenses.", ago: "5h ago" },
      { source: "Eko Atlantic", title: "Advanced modular solar grid starts supplying energy to local financial hubs.", ago: "10h ago" },
      { source: "Tech Nigeria", title: "Lagos technology incubator reports launch of major sub-Saharan spatial project.", ago: "1d ago" }
    ]
  },
  {
    id: "sao-paulo",
    name: "São Paulo",
    flag: "🇧🇷",
    country: "Brazil",
    lat: -23.5505,
    lng: -46.6333,
    timezone: "America/Sao_Paulo",
    continent: "South America",
    population: "12.3 million (22.0m metro)",
    desc: "A massive concrete jungle of residential towers, bustling avenues, elite art museums, and gourmet eateries.",
    history: "Founded by Jesuit missionaries in 1554, it experienced a massive late-19th-century boom driven by coffee exports.",
    news: [
      { source: "Paulista Watch", title: "Avenida Paulista green roof gardens report major cooling effect on local microclimates.", ago: "3h ago" },
      { source: "SP Tech", title: "Advanced traffic coordination algorithms reduce peak hour gridlock metrics by 15%.", ago: "6h ago" },
      { source: "Ibirapuera Science", title: "Lake oxygenation arrays report stable levels for local fish populations.", ago: "1d ago" }
    ]
  },
  {
    id: "mumbai",
    name: "Mumbai",
    flag: "🇮🇳",
    country: "India",
    lat: 19.0760,
    lng: 72.8777,
    timezone: "Asia/Kolkata",
    continent: "Asia",
    population: "12.5 million (21.0m metro)",
    desc: "A bustling coastal peninsula of Bollywood, Victorian Gothic structures, and major corporate headquarters.",
    history: "Forged from seven distinct islands which were unified by British engineers over decades of land reclamation.",
    news: [
      { source: "Arabian Marine", title: "Sanjay Gandhi National Park biologists track leopard population movements.", ago: "1h ago" },
      { source: "Mumbai Tech", title: "Coastal Road Project integrates advanced ocean-surge absorption blocks.", ago: "4h ago" },
      { source: "Gateway News", title: "Bioluminescent algae blooms create spectacular blue displays in Chowpatty.", ago: "8h ago" }
    ]
  },
  {
    id: "jakarta",
    name: "Jakarta",
    flag: "🇮🇩",
    country: "Indonesia",
    lat: -6.2088,
    lng: 106.8456,
    timezone: "Asia/Jakarta",
    continent: "Asia",
    population: "10.6 million (31.2m metro)",
    desc: "A massive, dynamic global city currently deploying heavy seawalls to balance alluvial soil settlement.",
    history: "Established as Sunda Kelapa, it later became Batavia under the Netherlands, before being renamed Jakarta in 1942.",
    news: [
      { source: "Jakarta Bay", title: "Giant Sea Wall project completes secondary floodgate sector in North Jakarta.", ago: "2h ago" },
      { source: "MRT Science", title: "Deep underground subway boring machines bypass historical brick ruins in Central.", ago: "7h ago" },
      { source: "Eco Indonesia", title: "Rainwater harvesting tanks installed across 500 capital city schools.", ago: "13h ago" }
    ]
  },
  {
    id: "karachi",
    name: "Karachi",
    flag: "🇵🇰",
    country: "Pakistan",
    lat: 24.8607,
    lng: 67.0011,
    timezone: "Asia/Karachi",
    continent: "Asia",
    population: "14.9 million (20.3m metro)",
    desc: "A vast, energetic coastal giant on the Arabian Sea, serving as Pakistan's primary engine of trade and culture.",
    history: "A historically small fortified settlement called Kolachi, it grew into a colossal deepwater trading hub in the 19th century.",
    news: [
      { source: "Karachi Marine", title: "Clifton coast restoration programs track successful mangrove replanting progress.", ago: "3h ago" },
      { source: "Indus Sci", title: "Local universities collaborate on massive Arabian Sea thermal tracking project.", ago: "9h ago" },
      { source: "Sindh Tech", title: "Solar panels installed in central industrial districts generate 40MW clean energy.", ago: "1d ago" }
    ]
  },
  {
    id: "manila",
    name: "Manila",
    flag: "🇵🇭",
    country: "Philippines",
    lat: 14.5995,
    lng: 120.9842,
    timezone: "Asia/Manila",
    continent: "Asia",
    population: "1.8 million (14.4m metro)",
    desc: "The historic Spanish-walled center of Intramuros sits inside a soaring modern archipelago megacity.",
    history: "Evolved from Maynila, a pre-Hispanic polity ruled by Rajahs, into the chief hub of the Spanish global silver trade.",
    news: [
      { source: "Manila Bay", title: "Manila Bay rehabilitation project reports best water purity indicators in a decade.", ago: "4h ago" },
      { source: "Intramuros Trust", title: "Historic Spanish battlements receive physical reinforcement and preservation layers.", ago: "11h ago" },
      { source: "Pasig Watch", title: "Automated floating river trash-interceptor bots harvest 10 tons of plastics.", ago: "1d ago" }
    ]
  },
  {
    id: "athens",
    name: "Athens",
    flag: "🇬🇷",
    country: "Greece",
    lat: 37.9838,
    lng: 23.7275,
    timezone: "Europe/Athens",
    continent: "Europe",
    population: "3.1 million",
    desc: "The legendary birthplace of Western philosophy and democracy, overlooked by the columned Parthenon ruins.",
    history: "Historically dominated the Mediterranean during the 5th century BC, nurturing thinkers like Socrates, Plato, and Aristotle.",
    news: [
      { source: "Acropolis Watch", title: "Underground structural diagnostics on the Parthenon verify seismic safety.", ago: "2h ago" },
      { source: "Olive Eco", title: "Attica olive grove restoration tracks recovery following summer heat waves.", ago: "8h ago" },
      { source: "Greek Tech", title: "Digital scanning project maps 40,000 ancient artifacts in high-definition 3D.", ago: "1d ago" }
    ]
  },
  {
    id: "madrid",
    name: "Madrid",
    flag: "🇪🇸",
    country: "Spain",
    lat: 40.4168,
    lng: -3.7038,
    timezone: "Europe/Madrid",
    continent: "Europe",
    population: "3.3 million",
    desc: "A highly central European capital displaying spectacular baroque palaces and world-famous fine art museums.",
    history: "Became the capital of the global Spanish Empire under King Philip II in 1561, centered around the Royal Alcázar.",
    news: [
      { source: "Prado Sci", title: "Prado Museum rolls out multispectral optical diagnostic sensors for canvas checks.", ago: "2h ago" },
      { source: "Madrid Green", title: "Manzanares River eco-corridor registers surge in local beaver and otter sights.", ago: "5h ago" },
      { source: "Retiro News", title: "Retiro Park ancient cypress tree gets custom deep-soil moisture monitors.", ago: "11h ago" }
    ]
  },
  {
    id: "rome",
    name: "Rome",
    flag: "🇮🇹",
    country: "Italy",
    lat: 41.9028,
    lng: 12.4964,
    timezone: "Europe/Rome",
    continent: "Europe",
    population: "2.8 million",
    desc: "The iconic Eternal City, boasting ancient Colosseum arches, baroque fountains, and the sovereign Vatican enclave.",
    history: "According to myth, founded in 753 BC by Romulus and Remus, expanding to conquer the entire Mediterranean world.",
    news: [
      { source: "Tiber Watch", title: "Ancient stone embankments undergo physical restoration near Vatican quarters.", ago: "3h ago" },
      { source: "Colosseum Sci", title: "Vibration sensors monitor Colosseum brick health during deep underground metro builds.", ago: "8h ago" },
      { source: "Roman Echo", title: "Subterranean catacomb lidar scan maps structural pathways to millimetric detail.", ago: "1d ago" }
    ]
  },
  {
    id: "vancouver",
    name: "Vancouver",
    flag: "🇨🇦",
    country: "Canada",
    lat: 49.2827,
    lng: -123.1207,
    timezone: "America/Vancouver",
    continent: "North America",
    population: "675,000 (2.6m metro)",
    desc: "A gorgeous modern city framed by snowy coastal ranges and deep Pacific fjords, leading regional film production.",
    history: "Grew from Gastown in 1867 around sawmill operations which expanded after the transcontinental railroad arrived in 1887.",
    news: [
      { source: "Pacific Woods", title: "Stanley park old-growth cedar trees tracked using smart temperature bands.", ago: "2h ago" },
      { source: "Fjord Monitor", title: "Burrard Inlet marine drone registers recovery in native salmon populations.", ago: "6h ago" },
      { source: "Van Tech", title: "Clean energy grids achieve zero carbon emission target across Vancouver Core.", ago: "15h ago" }
    ]
  },
  {
    id: "reykjavik",
    name: "Reykjavík",
    flag: "🇮🇸",
    country: "Iceland",
    lat: 64.1466,
    lng: -21.9426,
    timezone: "Atlantic/Reykjavik",
    continent: "Europe",
    population: "135,000",
    desc: "A small, colorful volcanic capital powered fully by geothermal energy, overlooking a cold north bay.",
    history: "Site of the first permanent Norse settlement in Iceland in 874 AD, founded by legendary explorer Ingólfur Arnarson.",
    news: [
      { source: "Ice Geo", title: "Reykjanes peninsula volcanic fracture lines show stable internal pressure metrics.", ago: "1h ago" },
      { source: "Green Reykjavik", title: "Geothermal district-heating loops upgrade to smart flow control pumps.", ago: "5h ago" },
      { source: "Aurora Sci", title: "High-sensitivity auroral camera captures brilliant coronal storm event.", ago: "9h ago" }
    ]
  },
  {
    id: "nairobi",
    name: "Nairobi",
    flag: "🇰🇪",
    country: "Kenya",
    lat: -1.2921,
    lng: 36.8219,
    timezone: "Africa/Nairobi",
    continent: "Africa",
    population: "4.4 million",
    desc: "East Africa's financial engine, where wild lions rove in the unique national park directly adjacent to skyscrapers.",
    history: "Founded in 1899 as a simple rail depot on the Uganda Railway, it quickly grew to replace Mombasa as the capital.",
    news: [
      { source: "Lion Watch", title: "Nairobi National Park registers highest lion cub birth rates in five years.", ago: "4h ago" },
      { source: "Savannah Sci", title: "Rooftop solar projects roll out across 200 downtown high-rise complexes.", ago: "7h ago" },
      { source: "Kenya tech", title: "Underground water mapping project discovers major clean aquifer near Athi River.", ago: "1d ago" }
    ]
  },
  {
    id: "auckland",
    name: "Auckland",
    flag: "🇳🇿",
    country: "New Zealand",
    lat: -36.8485,
    lng: 174.7633,
    timezone: "Pacific/Auckland",
    continent: "Oceania",
    population: "1.6 million",
    desc: "The City of Sails, draped across dozens of dormant volcanic cones between two distinct harbors.",
    history: "Acquired by the British Crown in 1840 under the Treaty of Waitangi, serving as New Zealand's early capital.",
    news: [
      { source: "Hauraki Echo", title: "Hauraki Gulf whale watching tracking maps high blue whale presence near bay.", ago: "3h ago" },
      { source: "Volcano Sci", title: "Rangitoto dormant thermal monitors return fully normal baseline readings.", ago: "8h ago" },
      { source: "NZ Eco", title: "Auckland transport introduces smart double-decker zero-emission buses.", ago: "14h ago" }
    ]
  },
  {
    id: "lima",
    name: "Lima",
    flag: "🇵🇪",
    country: "Peru",
    lat: -12.0464,
    lng: -77.0428,
    timezone: "America/Lima",
    continent: "South America",
    population: "9.6 million",
    desc: "A vast arid coastal capital which blends classic Spanish cathedrals with sheer Pacific ocean cliffs.",
    history: "Founded in 1535 by Francisco Pizarro as the 'City of the Kings', acting as Spain's grandest South American capital.",
    news: [
      { source: "Andean Eco", title: "Coastal fog catchers in Lima hills compile record 10,000 liters of freshwater.", ago: "4h ago" },
      { source: "Inca Archeology", title: "Pre-Inca skeletal burial vault discovered near Huaca Pucllana ruins.", ago: "9h ago" },
      { source: "Pacific Currents", title: "El Niño maritime tracking boats deploy deep thermal sensory strings.", ago: "1d ago" }
    ]
  },
  {
    id: "stockholm",
    name: "Stockholm",
    flag: "🇸🇪",
    country: "Sweden",
    lat: 59.3293,
    lng: 18.0686,
    timezone: "Europe/Stockholm",
    continent: "Europe",
    population: "980,000 (1.6m metro)",
    desc: "An architectural marvel spanning 14 island blocks in an archipelago, leading global green initiatives.",
    history: "First fortified by Birger Jarl in 1252 to protect Lake Mälaren from Baltic sea raiders and pirate fleets.",
    news: [
      { source: "Nordic Wave", title: "Stockholm archipelago electric commuter ferries hit zero-vibration goals.", ago: "2h ago" },
      { source: "Baltic Monitor", title: "Baltic water oxygenation testing arrays note return of native gray seals.", ago: "6h ago" },
      { source: "Svea Tech", title: "Underground thermal district-cooling lines expand connectivity to Kista Science City.", ago: "13h ago" }
    ]
  },
  {
    id: "hong-kong",
    name: "Hong Kong",
    flag: "🇭🇰",
    country: "Hong Kong SAR",
    lat: 22.3193,
    lng: 114.1694,
    timezone: "Asia/Hong_Kong",
    continent: "Asia",
    population: "7.4 million",
    desc: "A hyper-dense vertical metropolis packed between dramatic green peaks and a deep maritime harbor.",
    history: "Ceded to the British Empire in 1842 after the First Opium War, transforming into a global financial gateway.",
    news: [
      { source: "Victoria Watch", title: "Victoria Harbour ferry currents tracked via advanced floating sensory nets.", ago: "1h ago" },
      { source: "HK Geo", title: "Smart landslide warning grids calibrated across steep island peaks.", ago: "6h ago" },
      { source: "Lantau Eco", title: "Wetlands conservation area catalogs rare bird migratory stopover peaks.", ago: "12h ago" }
    ]
  },
  {
    id: "beijing",
    name: "Beijing",
    flag: "🇨🇳",
    country: "China",
    lat: 39.9042,
    lng: 116.4074,
    timezone: "Asia/Shanghai",
    continent: "Asia",
    population: "21.5 million",
    desc: "The massive historic and modern Chinese center, housing the sprawling Forbidden City and monumental squares.",
    history: "Established over 3,000 years ago, it served as the royal seat for the Liao, Jin, Yuan, Ming, and Qing dynasties.",
    news: [
      { source: "Forbidden Sci", title: "Forbidden City wooden structures mapped via high-resolution structural laser.", ago: "2h ago" },
      { source: "Hebei Eco", title: "Great Green Wall forest barrier reports massive reduction in seasonal dust storms.", ago: "7h ago" },
      { source: "Tech Beijing", title: "Autonomous public transit cars expand testing boundaries in suburban sectors.", ago: "18h ago" }
    ]
  },
  {
    id: "guangzhou",
    name: "Guangzhou",
    flag: "🇨🇳",
    country: "China",
    lat: 23.1291,
    lng: 113.2644,
    timezone: "Asia/Shanghai",
    continent: "Asia",
    population: "18.7 million",
    desc: "A massive trade metropolis on the Pearl River, noted for historical temples and futuristic towers.",
    history: "Historically known as Canton, it served as the sole maritime terminal for foreign trade during the Canton System.",
    news: [
      { source: "Pearl Monitor", title: "Pearl River tidal wave-energy arrays undergo structural testing.", ago: "5h ago" },
      { source: "Canton Trade", title: "Canton Fair complex rolls out solar smart glass panels on exhibition halls.", ago: "10h ago" },
      { source: "Yue Eco", title: "Baiyun Mountain botanical preserve records growth in rare native orchids.", ago: "1d ago" }
    ]
  },
  {
    id: "shenzhen",
    name: "Shenzhen",
    flag: "🇨🇳",
    country: "China",
    lat: 22.5431,
    lng: 114.0579,
    timezone: "Asia/Shanghai",
    continent: "Asia",
    population: "17.6 million",
    desc: "The hardware capital of the world, bridging Hong Kong to mainland China with cutting-edge electronics hubs.",
    history: "Exploded from a collection of fishing villages in 1979 when designated as China's first Special Economic Zone.",
    news: [
      { source: "SZ Hardware", title: "Silicon-valley-standard testing lab rolls out ultra-fast circuit prototyping.", ago: "2h ago" },
      { source: "Deng Eco", title: "SZ Bay mangrove boardwalk monitors record recovery of local egrets.", ago: "6h ago" },
      { source: "Futian Grid", title: "Robotic delivery drones clear flight test grids for suburban areas.", ago: "11h ago" }
    ]
  },
  {
    id: "chengdu",
    name: "Chengdu",
    flag: "🇨🇳",
    country: "China",
    lat: 30.5728,
    lng: 104.0668,
    timezone: "Asia/Shanghai",
    continent: "Asia",
    population: "21.2 million",
    desc: "A lush Sichuan hub legendary for giant pandas, teahouses, and highly spiced culinary menus.",
    history: "Established during the Zhou Dynasty, it has incredibly maintained its name and geographical center for 2,300 years.",
    news: [
      { source: "Panda Lab", title: "Chengdu Giant Panda base reports birth of healthy triplet cubs.", ago: "3h ago" },
      { source: "Sichuan Eco", title: "Min River hydroelectric array upgrades flow sensor microcontrollers.", ago: "8h ago" },
      { source: "Shu News", title: "Sanxingdui archaeological site uncovers rare detailed gold bronze mask.", ago: "1d ago" }
    ]
  },
  {
    id: "xian",
    name: "Xi’an",
    flag: "🇨🇳",
    country: "China",
    lat: 34.3416,
    lng: 108.9398,
    timezone: "Asia/Shanghai",
    continent: "Asia",
    population: "13.0 million",
    desc: "An ancient capital enclosed by complete historic city walls, guarding the incredible Terracotta Army.",
    history: "Known as Chang'an, it was the royal terminus of the Silk Road and the capital of the historic Tang Dynasty.",
    news: [
      { source: "Terracotta Sci", title: "Lidar scanning identifies several new terracotta warrior fragments under surface.", ago: "4h ago" },
      { source: "Wall Watch", title: "Great Tang City Wall historical preservation project deploys stress sensors.", ago: "9h ago" },
      { source: "Guanzhong Eco", title: "Qinling mountain scientific preserve tracks rare golden snub-nosed monkeys.", ago: "1d ago" }
    ]
  },
  {
    id: "hangzhou",
    name: "Hangzhou",
    flag: "🇨🇳",
    country: "China",
    lat: 30.2741,
    lng: 120.1551,
    timezone: "Asia/Shanghai",
    continent: "Asia",
    population: "12.3 million",
    desc: "A stunningly romantic city centered on the West Lake, famed for green tea estates and massive e-commerce tech centers.",
    history: "Praised by Marco Polo as the finest city in the world when it served as the Southern Song Dynasty's capital.",
    news: [
      { source: "West Lake Sci", title: "Autonomous lake cleaning droids clear floating debris with stellar efficiency.", ago: "2h ago" },
      { source: "Longjing Eco", title: "Tea estate microclimate stations record optimal rainfall levels for autumn harvest.", ago: "6h ago" },
      { source: "Alibaba Tech", title: "New cloud computing network optimizes municipal traffic lights automatically.", ago: "12h ago" }
    ]
  },
  {
    id: "chongqing",
    name: "Chongqing",
    flag: "🇨🇳",
    country: "China",
    lat: 29.5630,
    lng: 106.5516,
    timezone: "Asia/Shanghai",
    continent: "Asia",
    population: "32.1 million",
    desc: "A vertical mountainous megacity where monorails slice directly through high-rise apartment blocks.",
    history: "Served as the provisional wartime capital of China during WWII, fortified by natural mountain cliffs.",
    news: [
      { source: "Yangtze Monitor", title: "Three Gorges Reservoir structural diagnostics confirm optimal flow rates.", ago: "3h ago" },
      { source: "Mountain Rail", title: "Intercity monorail trains upgrade to quiet electromagnetic wheels.", ago: "8h ago" },
      { source: "Jialing Eco", title: "Cliffs greening project adds vertical creepers over 50 municipal cliff-blocks.", ago: "1d ago" }
    ]
  },
  {
    id: "vienna",
    name: "Vienna",
    flag: "🇦🇹",
    country: "Austria",
    lat: 48.2082,
    lng: 16.3738,
    timezone: "Europe/Vienna",
    continent: "Europe",
    population: "1.9 million",
    desc: "The world's cultural capital of classical music, imperial palaces, and historic rich pastries.",
    history: "The imperial seat of the Habsburg Empire, nurturing iconic composers like Mozart, Beethoven, and Schubert.",
    news: [
      { source: "Danube Eco", title: "Danube Island wild reserve registers increase in local waterfowl populations.", ago: "4h ago" },
      { source: "Palace Trust", title: "Schönbrunn Palace conservatory upgrades to automated humidity systems.", ago: "9h ago" },
      { source: "Vienna Tech", title: "Smart grid thermal loops expansion successfully deployed to central district.", ago: "1d ago" }
    ]
  },
  {
    id: "chicago",
    name: "Chicago",
    flag: "🇺🇸",
    country: "United States",
    lat: 41.8781,
    lng: -87.6298,
    timezone: "America/Chicago",
    continent: "North America",
    population: "2.7 million (9.6m metro)",
    desc: "The architectural birthplace of the skyscraper, framing the sparkling blue waters of Lake Michigan.",
    history: "Rose from Fort Dearborn in 1803 to rebuild rapidly after the catastrophic Great Chicago Fire of 1871.",
    news: [
      { source: "Michigan Eco", title: "Lake Michigan water clarity indices hit highest rates in several summers.", ago: "3h ago" },
      { source: "Shedd Science", title: "Aquarium researchers track native sturgeon breeding patterns in lake.", ago: "8h ago" },
      { source: "Loop Transit", title: "CTA elevated tracks undergo automated acoustic vibration diagnostics.", ago: "14h ago" }
    ]
  },
  {
    id: "san-francisco",
    name: "San Francisco",
    flag: "🇺🇸",
    country: "United States",
    lat: 37.7749,
    lng: -122.4194,
    timezone: "America/Los_Angeles",
    continent: "North America",
    population: "815,000 (4.7m metro)",
    desc: "A hilly bay capital of technology, foggy ocean views, and the majestic red span of the Golden Gate.",
    history: "Exploded during the 1849 California Gold Rush, transforming from a tiny mission town into a global boomtown.",
    news: [
      { source: "Bay Monitor", title: "Farallon Islands sanctuary reports peak return of elephant seals.", ago: "2h ago" },
      { source: "Golden Gate", title: "Bridge wind-tuned dampening slats successfully reduce drag during storms.", ago: "5h ago" },
      { source: "Silicon Science", title: "SF tech hub debuts holographic modeling software for geographical maps.", ago: "10h ago" }
    ]
  },
  {
    id: "miami",
    name: "Miami",
    flag: "🇺🇸",
    country: "United States",
    lat: 25.7617,
    lng: -80.1918,
    timezone: "America/New_York",
    continent: "North America",
    population: "440,000 (6.1m metro)",
    desc: "A tropical, colorful Latin American gateway displaying striking Art Deco blocks and pristine oceanic bays.",
    history: "Founded in 1896, it is the only major American city envisioned and established by a woman, businesswoman Julia Tuttle.",
    news: [
      { source: "Biscayne Eco", title: "Biscayne Bay coral nurseries report high resilience across planted colonies.", ago: "3h ago" },
      { source: "Everglades Watch", title: "Alligator migration patterns tracked live using thermal drone cameras.", ago: "7h ago" },
      { source: "Miami Tech", title: "City installs advanced concrete drainage blocks to manage high-tide flooding.", ago: "15h ago" }
    ]
  },
  {
    id: "washington",
    name: "Washington",
    flag: "🇺🇸",
    country: "United States",
    lat: 38.9072,
    lng: -77.0369,
    timezone: "America/New_York",
    continent: "North America",
    population: "690,000 (6.3m metro)",
    desc: "The seat of US federal authority, featuring world-class neoclassical monuments and sprawling park corridors.",
    history: "Planned in 1791 by engineer Pierre L'Enfant on a swampy Potomac Basin wedge between Maryland and Virginia.",
    news: [
      { source: "Potomac Eco", title: "Potomac River water quality restoration tracks stable bass populations.", ago: "4h ago" },
      { source: "Smithsonian Sci", title: "Air and Space Museum completes digital solar wind database archive.", ago: "9h ago" },
      { source: "Mall Watch", title: "National Mall cherry blossom trees get smart ground-water sensors.", ago: "16h ago" }
    ]
  },
  {
    id: "montreal",
    name: "Montreal",
    flag: "🇨🇦",
    country: "Canada",
    lat: 45.5017,
    lng: -73.5673,
    timezone: "America/Toronto",
    continent: "North America",
    population: "1.8 million (4.3m metro)",
    desc: "A spectacular French-speaking Canadian cultural hub centered on the steep slopes of Mount Royal.",
    history: "Founded as Ville-Marie in 1642, this St. Lawrence trading fort evolved into the historical financial core of Canada.",
    news: [
      { source: "St. Lawrence Eco", title: "St. Lawrence beluga whale migration registers stable numbers near bay.", ago: "2h ago" },
      { source: "McGill Science", title: "Montreal developers release ultra-cold resistant solar panel coatings.", ago: "6h ago" },
      { source: "Vieux-Port Eco", title: "Old Port promenade completes brick restorative reinforcement projects.", ago: "11h ago" }
    ]
  },
  {
    id: "havana",
    name: "Havana",
    flag: "🇨🇺",
    country: "Cuba",
    lat: 23.1136,
    lng: -82.3666,
    timezone: "America/Havana",
    continent: "North America",
    population: "2.1 million",
    desc: "An evocative, colorful capital of classic cars, historic Spanish fortresses, and high-tempo salsa beats.",
    history: "Founded by Spain in 1519, Havana was a vital staging terminal for treasure-laden Spanish galleon fleets.",
    news: [
      { source: "Malecón Watch", title: "Malecón breakwater wall undergoes physical reconstruction and repair.", ago: "4h ago" },
      { source: "Habana Eco", title: "Organic city gardens project expands to yield 5,000 tons of vegetables.", ago: "9h ago" },
      { source: "Cuban Tech", title: "Historic Spanish Castillo digitizing project maps classic stone masonry.", ago: "18h ago" }
    ]
  },
  {
    id: "amsterdam",
    name: "Amsterdam",
    flag: "🇳🇱",
    country: "Netherlands",
    lat: 52.3676,
    lng: 4.9041,
    timezone: "Europe/Amsterdam",
    continent: "Europe",
    population: "870,000 (2.5m metro)",
    desc: "A charming, progressive metropolis set on concentric canal rings, leading regional urban bike transit.",
    history: "Prospered as an elite global trade core during the Dutch Golden Age of the 17th century.",
    news: [
      { source: "Amstel Eco", title: "Canal cleaning operations retrieve 15,000 discarded bicycles this season.", ago: "2h ago" },
      { source: "Dutch Tech", title: "Floating neighborhood project IJburg expands with 50 new eco-villas.", ago: "6h ago" },
      { source: "Rijksmuseum", title: "Rembrandt canvas undergoes advanced chemical-spectrometry imaging.", ago: "12h ago" }
    ]
  },
  {
    id: "barcelona",
    name: "Barcelona",
    flag: "🇪🇸",
    country: "Spain",
    lat: 41.3851,
    lng: 2.1734,
    timezone: "Europe/Madrid",
    continent: "Europe",
    population: "1.60 million",
    desc: "The vibrant Mediterranean jewel of Catalonia, displaying Gaudí's incredible organic modern arches.",
    history: "Evolved from a Roman military camp (Barcino) in the 1st century BC to command the medieval county of Barcelona.",
    news: [
      { source: "Sagrada Watch", title: "Central tower structural reinforcements completed ahead of autumn storms.", ago: "3h ago" },
      { source: "Cat Eco", title: "Collserola national park tracks return of nesting golden eagles.", ago: "8h ago" },
      { source: "Barca Tech", title: "Eco-bus initiative completes full transition to hydrogen power grids.", ago: "1d ago" }
    ]
  },
  {
    id: "lisbon",
    name: "Lisbon",
    flag: "🇵🇹",
    country: "Portugal",
    lat: 38.7223,
    lng: -9.1393,
    timezone: "Europe/Lisbon",
    continent: "Europe",
    population: "505,000 (2.8m metro)",
    desc: "A sun-drenched capital set on steep hills overlooking the Tajus estuary, famous for yellow trams.",
    history: "One of the oldest cities in Western Europe, it was a central military launcher during the Age of Discoveries.",
    news: [
      { source: "Tejo Monitor", title: "Tejo River water salinity levels remain stable for coastal bird colonies.", ago: "2h ago" },
      { source: "Lisboa Eco", title: "Historical yellow streetcars upgrade to modern kinetic-recovery breaking.", ago: "5h ago" },
      { source: "Sintra Sci", title: "Castle monitoring sensors detect zero structural shift of ancient masonry.", ago: "12h ago" }
    ]
  },
  {
    id: "dublin",
    name: "Dublin",
    flag: "🇮🇪",
    country: "Ireland",
    lat: 53.3498,
    lng: -6.2603,
    timezone: "Europe/Dublin",
    continent: "Europe",
    population: "544,000 (1.4m metro)",
    desc: "A cozy, literary European capital on the River Liffey, holding beautiful Georgian brick blocks.",
    history: "Founded as a specialized Viking trading base in the 9th century, later expanding into Ireland's capital.",
    news: [
      { source: "Liffey Eco", title: "Liffey salmon run counts track healthy return of ocean migratory stocks.", ago: "4h ago" },
      { source: "Eire Tech", title: "Dublin industrial parks transition to 40% wind-generated turbine power.", ago: "9h ago" },
      { source: "Trinity Sci", title: "Book of Kells preservation cameras compile deep multispectral color scan.", ago: "1d ago" }
    ]
  },
  {
    id: "copenhagen",
    name: "Copenhagen",
    flag: "🇩🇰",
    country: "Denmark",
    lat: 55.6761,
    lng: 12.5683,
    timezone: "Europe/Copenhagen",
    continent: "Europe",
    population: "600,000 (1.3m metro)",
    desc: "The harbor capital of design, cozy bistros, and iconic canals, leading global wind technology centers.",
    history: "Originating as a small 10th-century Viking fishing base, it became the capital of Denmark in the 15th century.",
    news: [
      { source: "Øresund Watch", title: "Øresund bridge wind sensors track optimal wind speed currents for turbines.", ago: "2h ago" },
      { source: "Danish Tech", title: "Harbor bath water quality sensors register 100% safety parameters.", ago: "6h ago" },
      { source: "Eco Copenhagen", title: "City bike grid reports record 400,000 daily active commuter logs.", ago: "14h ago" }
    ]
  },
  {
    id: "prague",
    name: "Prague",
    flag: "🇨🇿",
    country: "Czech Republic",
    lat: 50.0755,
    lng: 14.4378,
    timezone: "Europe/Prague",
    continent: "Europe",
    population: "1.3 million",
    desc: "The City of a Hundred Spires, showcasing intact gothic towers and beautiful baroque bridge spans.",
    history: "The seat of Holy Roman Emperor Charles IV, Prague served as a leading node of Central European science and art.",
    news: [
      { source: "Vltava Monitor", title: "Charles Bridge stone columns scanned using high-density acoustic monitors.", ago: "3h ago" },
      { source: "Czech Eco", title: "City parks expand wildflower strips to boost urban bee pollination rates.", ago: "8h ago" },
      { source: "Bohemia Sci", title: "Astronomical Clock gears receive millimetric physical calibration checks.", ago: "1d ago" }
    ]
  },
  {
    id: "budapest",
    name: "Budapest",
    flag: "🇭🇺",
    country: "Hungary",
    lat: 47.4979,
    lng: 19.0402,
    timezone: "Europe/Budapest",
    continent: "Europe",
    population: "1.7 million",
    desc: "A grand Danube cities-pair famed for therapeutic thermal spas, classical opera houses, and ruin bars.",
    history: "Formed in 1873 by uniting flat-eastern Pest with hilly-western Buda and historic Óbuda across the Danube.",
    news: [
      { source: "Danube Eco", title: "Danube shoreline restoration project reports recovery of wetlands fauna.", ago: "4h ago" },
      { source: "Szechenyi Sci", title: "Thermal spring temperature sensors indicate steady geothermal flow.", ago: "9h ago" },
      { source: "Magyar Tech", title: "Metro Line 1 historic brick vaulting undergoes physical inspection.", ago: "1d ago" }
    ]
  },
  {
    id: "oslo",
    name: "Oslo",
    flag: "🇳🇴",
    country: "Norway",
    lat: 59.9139,
    lng: 10.7522,
    timezone: "Europe/Oslo",
    continent: "Europe",
    population: "700,000",
    desc: "A sleek, fjord-facing capital emphasizing clean lines, electric vehicles, and beautiful waterfront architectures.",
    history: "Founded in 1040 AD by King Harald Hardrada, it renamed to Christiania following a fire, before restoring 'Oslo' in 1925.",
    news: [
      { source: "Oslofjord Sci", title: "Undersea marine drone cameras map recovery of cold-water corals.", ago: "2h ago" },
      { source: "Norse Eco", title: "Urban garbage power-generation plant hits optimal burn efficiency metrics.", ago: "7h ago" },
      { source: "Sleek Oslo", title: "City electric-vehicle chargers surpass 95% total municipal share targets.", ago: "13h ago" }
    ]
  },
  {
    id: "zurich",
    name: "Zurich",
    flag: "🇨🇭",
    country: "Switzerland",
    lat: 47.3769,
    lng: 8.5417,
    timezone: "Europe/Zurich",
    continent: "Europe",
    population: "430,000 (1.4m metro)",
    desc: "An pristine Alpine financial giant framing the crystal clear waters of Lake Zurich and Limmat river.",
    history: "Established as the Roman tax custom post Turicum, it emerged as a vital center of the Swiss Reformation in 1519.",
    news: [
      { source: "Limmat Watch", title: "Limmat river water temperature monitor tracks cold spring glacier melt.", ago: "1h ago" },
      { source: "Swiss Tech", title: "ETH Zurich research lab debuts new low-power spatial layout rendering.", ago: "5h ago" },
      { source: "Zurich Eco", title: "Mountain forest buffer zones note zero soil displacement during snowmelts.", ago: "11h ago" }
    ]
  },
  {
    id: "warsaw",
    name: "Warsaw",
    flag: "🇵🇱",
    country: "Poland",
    lat: 52.2297,
    lng: 21.0122,
    timezone: "Europe/Warsaw",
    continent: "Europe",
    population: "1.8 million",
    desc: "A magnificent capital that fully rebuilt its destroyed historic brick sector, leading Central European tech hubs.",
    history: "Nicknamed the Phoenix City, it restored its iconic 17th-century Old Town completely from detailed historic paintings.",
    news: [
      { source: "Vistula Monitor", title: "Vistula wild riverbank corridors catalog record return of nesting swans.", ago: "3h ago" },
      { source: "Polonia Eco", title: "City installs dynamic electric tram networks across eastern Prague districts.", ago: "8h ago" },
      { source: "Warszawa Sci", title: "Copernicus Science Center updates interactive solar planetary layouts.", ago: "1d ago" }
    ]
  },
  {
    id: "brussels",
    name: "Brussels",
    flag: "🇧🇪",
    country: "Belgium",
    lat: 50.8503,
    lng: 4.3517,
    timezone: "Europe/Brussels",
    continent: "Europe",
    population: "1.2 million",
    desc: "The administrative heart of Europe, combining historic guilds with modern glass European Union blocks.",
    history: "Grew from a 10th-century swamp castle on the Senne River into the magnificent capital of the Duchy of Brabant.",
    news: [
      { source: "Brussels Eco", title: "Grand Place historic stones treated with specialized eye-safe sealant layers.", ago: "2h ago" },
      { source: "Atomium Sci", title: "Atomium structural engineers verify steel framework integrity parameters.", ago: "6h ago" },
      { source: "EU Watch", title: "European environmental agency rolls out advanced circular forest initiatives.", ago: "12h ago" }
    ]
  },
  {
    id: "marrakech",
    name: "Marrakech",
    flag: "🇲🇦",
    country: "Morocco",
    lat: 31.6295,
    lng: -7.9811,
    timezone: "Africa/Casablanca",
    continent: "Africa",
    population: "1.0 million",
    desc: "The Red City of Morocco, boasting a labyrinth in the Medina, vibrant souks, and stunning clay ramparts.",
    history: "Founded in 1062 by the Almoravid dynasty, it served as the royal seat of early Moroccan empires.",
    news: [
      { source: "Medina Daily", title: "Medina clay walls receive physical reinforcement using traditional lime plasters.", ago: "4h ago" },
      { source: "Atlas Watch", title: "High atlas snow melt reservoirs report stable levels for Marrakech agriculture.", ago: "9h ago" },
      { source: "Sahara Eco", title: "Desert solar grid expands, providing sustainable energy to outer provinces.", ago: "1d ago" }
    ]
  },
  {
    id: "casablanca",
    name: "Casablanca",
    flag: "🇲🇦",
    country: "Morocco",
    lat: 33.5731,
    lng: -7.5898,
    timezone: "Africa/Casablanca",
    continent: "Africa",
    population: "3.4 million",
    desc: "A massive Atlantic port metropolis, combining French colonial architectural styles with modern mercantile hubs.",
    history: "Served as a key pirate outpost, then was completely rebuilt by Spain in 1755 after a massive earthquake.",
    news: [
      { source: "Atlantic Sci", title: "Casablanca artificial harbor breakwaters scanned using sonar drones.", ago: "3h ago" },
      { source: "Morocco Eco", title: "Hassan II mosque solar panel integration completes secondary block tests.", ago: "7h ago" },
      { source: "Casa Tech", title: "New dynamic light-rail networks expand commuter links to southern zones.", ago: "14h ago" }
    ]
  },
  {
    id: "addis-ababa",
    name: "Addis Ababa",
    flag: "🇪🇹",
    country: "Ethiopia",
    lat: 9.0192,
    lng: 38.7525,
    timezone: "Africa/Addis_Ababa",
    continent: "Africa",
    population: "3.4 million (5.0m metro)",
    desc: "A massive high-altitude capital, serving as the diplomatic headquarters of the African Union.",
    history: "Founded in 1886 by Emperor Menelik II, choose for its hot sulphur springs and stunning eucalyptus fields.",
    news: [
      { source: "Entoto Watch", title: "Entoto Park scientific preserve registers decline in regional soil erosion.", ago: "4h --" },
      { source: "Addis Eco", title: "Central city solar-canopy transport hubs initiate daily trial routes.", ago: "9h ago" },
      { source: "Abyssinia Sci", title: "National Museum upgrades thermal storage pods for 'Lucy' hominid cast.", ago: "1d ago" }
    ]
  },
  {
    id: "accra",
    name: "Accra",
    flag: "🇬🇭",
    country: "Ghana",
    lat: 5.6037,
    lng: -0.1870,
    timezone: "Africa/Accra",
    continent: "Africa",
    population: "2.3 million (4.0m metro)",
    desc: "A coastal West African capital of colorful beach markets, vibrant arts, and grand national monuments.",
    history: "Grew around British, Dutch, and Danish forts built in the 17th century to coordinate trade in West Africa.",
    news: [
      { source: "Accra Beach", title: "Labadi coastal cleanup project deploys sand-cleaning autonomous bots.", ago: "3h ago" },
      { source: "Ghana Tech", title: "National solar farms map expanding to target 120MW peak clean inputs.", ago: "8h ago" },
      { source: "Adinkra Eco", title: "Traditional textile waste processors deploy solar compost recycling grids.", ago: "15h ago" }
    ]
  },
  {
    id: "dakar",
    name: "Dakar",
    flag: "🇸🇳",
    country: "Senegal",
    lat: 14.7167,
    lng: -17.4677,
    timezone: "Africa/Dakar",
    continent: "Africa",
    population: "1.1 million (3.2m metro)",
    desc: "On the westernmost point of Africa, Dakar maps a bustling Atlantic port of high-tempo rhythms and markets.",
    history: "Evolved from a tiny fishing settlement on the Cap-Vert peninsula into a vital French colonial Atlantic capital.",
    news: [
      { source: "Cap-Vert Ocean", title: "Almadies reef tracking project logs high species richness indices.", ago: "2h ago" },
      { source: "Senegal Eco", title: "Ter (Regional Express Train) solar lines show exceptional energy savings.", ago: "6h ago" },
      { source: "Atlantic Sci", title: "Goree Island historical battlements undergo digital lidar preservation scan.", ago: "12h ago" }
    ]
  },
  {
    id: "johannesburg",
    name: "Johannesburg",
    flag: "🇿🇦",
    country: "South Africa",
    lat: -26.2041,
    lng: 28.0473,
    timezone: "Africa/Johannesburg",
    continent: "Africa",
    population: "4.4 million (9.6m metro)",
    desc: "The City of Gold, representing South Africa's massive financial center built over early gold mines.",
    history: "Exploded overnight during the Witwatersrand Gold Rush of 1886, transforming from a farm to a metropolis.",
    news: [
      { source: "Soweto Sci", title: "Soweto solar micro-grid pilot program supplies energy to 2,000 households.", ago: "4h ago" },
      { source: "Rand Monitor", title: "Underground structural soundings inside deep historic gold shafts complete.", ago: "10h ago" },
      { source: "Joburg Eco", title: "Municipal urban forest project claims 5 million trees planted in urban zones.", ago: "1d ago" }
    ]
  },
  {
    id: "tunis",
    name: "Tunis",
    flag: "🇹🇳",
    country: "Tunisia",
    lat: 36.8065,
    lng: 10.1815,
    timezone: "Africa/Tunis",
    continent: "Africa",
    population: "630,000 (2.7m metro)",
    desc: "A beautiful Mediterranean capital, bridging ancient Carthage ruins with modern neoclassical columns.",
    history: "Succeeded nearby Carthage as the dominant regional trade terminal under the medieval Hafsid dynasty.",
    news: [
      { source: "Carthage Trust", title: "Ancient Roman thermals of Antoninus undergo millimetric drone scan.", ago: "3h ago" },
      { source: "Tunis Lagoon", title: "Lagoon ecological water gate sensors show record water purity metrics.", ago: "8h ago" },
      { source: "Medina Watch", title: "Traditional brick tile restorer schools train 200 youths in heritage craft.", ago: "15h ago" }
    ]
  },
  {
    id: "algiers",
    name: "Algiers",
    flag: "🇩🇿",
    country: "Algeria",
    lat: 36.7525,
    lng: 3.0360,
    timezone: "Africa/Algiers",
    continent: "Africa",
    population: "3.4 million",
    desc: "Algiers the White, featuring brilliant white buildings rising from a steep bay looking onto the Mediterranean.",
    history: "Its ancient Kasbah was designated a UNESCO World Heritage site, guarding 17th-century Ottoman fortresses.",
    news: [
      { source: "Algiers Bay", title: "Deep seaport wave-braking blocks upgraded to reinforced eco-concrete grids.", ago: "3h ago" },
      { source: "Kasbah Watch", title: "Structural restoration project reinforces 50 historical homes in upper Kasbah.", ago: "9h ago" },
      { source: "Algeria Eco", title: "Coastal solar dynamic array hits 50MW municipal output targets.", ago: "1d ago" }
    ]
  },
  {
    id: "kinshasa",
    name: "Kinshasa",
    flag: "🇨🇩",
    country: "Democratic Republic of the Congo",
    lat: -4.4419,
    lng: 15.2663,
    timezone: "Africa/Kinshasa",
    continent: "Africa",
    population: "15.6 million",
    desc: "A gargantuan, vibrant megacity on the Congo River, noted for highly expressive fashion and music.",
    history: "Established as Leopoldville in 1881, it grew to replace Boma as the capital of the vast Congo basin.",
    news: [
      { source: "Congo Flow", title: "Congo River hydroelectric turbine diagnostic check confirms stability.", ago: "4h ago" },
      { source: "Kinshasa Eco", title: "Urban park project establishes 20-hectare wildlife preserve.", ago: "9h ago" },
      { source: "Kongo Tech", title: "Solar smart street lamps roll out across central business loop sector.", ago: "17h ago" }
    ]
  },
  {
    id: "dar-es-salaam",
    name: "Dar es Salaam",
    flag: "🇹🇿",
    country: "Tanzania",
    lat: -6.7924,
    lng: 39.2083,
    timezone: "Africa/Dar_es_Salaam",
    continent: "Africa",
    population: "6.4 million",
    desc: "A massive East African coastal hub on the Indian Ocean, representing Tanzania's largest city and trade gate.",
    history: "Founded in 1862 by Sultan Majid bin Said of Zanzibar, its name literally translates to 'Haven of Peace'.",
    news: [
      { source: "Haven Marine", title: "Port of Dar es Salaam installs low-carbon automated crane electric grids.", ago: "3h ago" },
      { source: "Tanzania Eco", title: "Coastal reef restoration teams report high species return over installed domes.", ago: "8h ago" },
      { source: "Dar tech", title: "New rapid electric bus grids cover 80% of transit commuter corridors.", ago: "14h ago" }
    ]
  }
];
