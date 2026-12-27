export const CATEGORIES = [
  'All',
  'Nature',
  'Culture',
  'Architecture',
  'Coastal',
  'Mountains',
  'Hidden Towns',
];

export const destinations = [
  {
    slug: 'hallstatt-austria',
    name: 'Hallstatt',
    country: 'Austria',
    region: 'Salzkammergut, Upper Austria',
    coordinates: "47°33'N 13°38'E",
    lat: 47.5622,
    lon: 13.6493,
    labelOffsetX: 11,
    labelOffsetY: -6,
    elevation: '511 m',
    categories: ['Mountains', 'Hidden Towns', 'Architecture'],
    featuredOrder: 1,
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/1_hallstatt_austria.jpg/1920px-1_hallstatt_austria.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    imageAlt:
      'Timber-framed alpine houses and church spire clinging to the steep western shore of Lake Hallstatt beneath towering limestone peaks',
    imageCredit: 'chensiyuan / CC BY-SA 4.0',
    secondaryImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Blue_Hallstatt_%28204466021%29.jpeg/1920px-Blue_Hallstatt_%28204466021%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    secondaryCaption:
      'Blue hour settling over the Hallstätter See after the final ferry crosses back to Obertraun.',
    secondaryCredit: 'Ioan Sendroiu / CC0',
    shortIntro:
      'A narrow ribbon of 16th-century timber houses wedged between sheer Dachstein limestone and mirror-still dark alpine water.',
    whyVisit: [
      'Before the midday coaches arrive and long after the evening ferry departs, Hallstatt reverts to what it has quietly been for seven millennia: a salt-miners’ lakeside hamlet governed by steep shadows and ringing church bells.',
      'What makes Hallstatt extraordinary is not postcard perfection, but compression. Every garden, boat shed, and steep cobbled stairway is negotiated against mountain rock and cold lake depth, creating an intimacy that rewards early risers and overnight guests.'
    ],
    bestThingsToExplore: [
      {
        title: 'Dawn Walk Along Gosaumühlstraße',
        detail:
          'Walk north from the Marktplatz before 7:00 AM while chimney smoke drifts across the lake and flat-bottomed wooden Plätten boats remain tethered in silence.'
      },
      {
        title: 'Salzwelten & the High Valley Trail',
        detail:
          'Ascend into the Salzberg high valley, site of the world’s oldest continuously worked salt mine, then continue on foot toward the Echerntal waterfalls.'
      },
      {
        title: 'St. Michael’s Chapel & the Painted Ossuary',
        detail:
          'Because flat ground for burial is so scarce, centuries of Hallstatt residents painted floral wreaths and dates onto family skulls kept in the tiny Romanesque Beinhaus.'
      },
      {
        title: 'Ferry Crossing from Hallstatt Bahnhof',
        detail:
          'Arrive by train on the eastern shore and cross the water aboard the Stefanie ferry—the town reveals itself slowly from the lake as it was meant to be approached.'
      }
    ],
    cultureAndFood:
      'Hallstatt’s rhythm is shaped by centuries of salt extraction and alpine forestry. In small wood-panelled Gasthäuser, order freshly caught Reinanke (lake whitefish) pan-fried in brown butter with parsley potatoes, followed by warm Kaiserschmarrn dusted with sugar and plum compote.',
    bestTimeToVisit:
      'Late September to early November for golden larch forests and quiet mist, or late April through May before summer foot traffic peaks.',
    travelTips: [
      'Stay overnight in Hallstatt or across the lake in Obertraun so you experience dawn and dusk in near-solitude.',
      'Arrive by train to Hallstatt Bahnhof and take the wooden boat ferry rather than driving into the congested tunnel parking lots.',
      'Walk uphill into the Echerntal valley—ten minutes beyond the square, the crowds disappear entirely.'
    ],
    relatedSlugs: ['giethoorn-netherlands', 'perast-montenegro', 'albarracin-spain']
  },
  {
    slug: 'chefchaouen-morocco',
    name: 'Chefchaouen',
    country: 'Morocco',
    region: 'Rif Mountains, Northern Morocco',
    coordinates: "35°10'N 05°16'W",
    lat: 35.1688,
    lon: -5.2636,
    labelOffsetX: -72,
    labelOffsetY: 16,
    elevation: '564 m',
    categories: ['Architecture', 'Culture', 'Hidden Towns'],
    featuredOrder: 2,
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg/1920px-Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    imageAlt:
      'Blue-washed terraced houses of Chefchaouen rising against the jagged twin peaks of the Rif Mountains',
    imageCredit: 'Badr Rachadi / CC BY-SA 4.0',
    secondaryImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Place-el-haouta-fountain-chefchaouen-morocco.jpg/1920px-Place-el-haouta-fountain-chefchaouen-morocco.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    secondaryCaption:
      'Mosaic fountain at Place El Haouta, where cool mountain spring water meets quiet morning conversation.',
    secondaryCredit: 'Badr Rachadi / CC BY-SA 4.0',
    shortIntro:
      'A steep Andalusian-influenced mountain medina brushed in powdery chalk-blue, cerulean, and pale indigo beneath the twin horns of Jebel Tisouka.',
    whyVisit: [
      'Founded in 1471 as a mountain refuge, Chefchaouen feels deliberately unhurried compared to Morocco’s imperial cities. Its narrow pedestrian alleys climb like dry riverbeds, painted in shifting layers of limewash and cobalt pigment that cool the stone through midday heat.',
      'Beyond the much-photographed stairways lies a living mountain craft town of wool weavers, woodworkers, and neighborhood communal bread ovens still fired every morning.'
    ],
    bestThingsToExplore: [
      {
        title: 'Upper Medina Lanes of El Kharrazin',
        detail:
          'Climb above the central plaza into the residential upper quarters where hand-painted doors, woven wool blankets, and sleeping cats define the streetscape.'
      },
      {
        title: 'Ras El Maa Spring',
        detail:
          'At the northeastern edge of the medina, cold mountain water cascades past old stone washbasins and small mint-tea tables shaded by fig trees.'
      },
      {
        title: 'Sunset from the Spanish Mosque Hill',
        detail:
          'A gentle twenty-minute stone path climbs above the town to a quiet whitewashed hillside mosque overlooking the entire blue amphitheater at dusk.'
      },
      {
        title: 'Talassemtane Cedar Forests & Akchour',
        detail:
          'Forty minutes away, limestone gorges, emerald pools, and ancient Atlantic cedar trails reveal the wild Rif landscape surrounding the town.'
      }
    ],
    cultureAndFood:
      'Chefchaouen is renowned across northern Morocco for jben—fresh, lightly salted goat cheese often served warm with olive oil and mountain wildflower honey. Look for bissara (velvety fava bean soup drizzled with cumin and local oil) at breakfast, and slow-simmered tagines with preserved lemon and Rif mountain olives.',
    bestTimeToVisit:
      'March to May when wildflowers cover the Rif slopes, or October to November for crisp air and luminous late-afternoon light.',
    travelTips: [
      'Explore the medina between 6:30 and 9:00 AM when bakers carry wooden trays to neighborhood ovens and light hits the alleys softly.',
      'Respect residential doorways—many iconic staircases are private family thresholds.',
      'Bring a warm layer even in spring; at 560 meters elevation, mountain evenings cool rapidly.'
    ],
    relatedSlugs: ['albarracin-spain', 'gokarna-india', 'perast-montenegro']
  },
  {
    slug: 'faroe-islands',
    name: 'Faroe Islands',
    country: 'Faroe Islands',
    region: 'North Atlantic Archipelago',
    coordinates: "62°00'N 06°47'W",
    lat: 62.0079,
    lon: -6.79,
    labelOffsetX: 10,
    labelOffsetY: 4,
    elevation: '0 – 880 m',
    categories: ['Coastal', 'Nature', 'Mountains'],
    featuredOrder: 3,
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Saksun_-_Faroe_Islands.jpg/1920px-Saksun_-_Faroe_Islands.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    imageAlt:
      'Grass-roofed stone cottages of Saksun tucked into a dramatic amphitheater valley overlooking a tidal lagoon in the Faroe Islands',
    imageCredit: 'Thomas Heins / CC BY 4.0',
    secondaryImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Cliffs_near_Gj%C3%B3gv.jpg/1920px-Cliffs_near_Gj%C3%B3gv.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    secondaryCaption:
      'Basalt sea cliffs near Gjógv on Eysturoy, sculpted by relentless North Atlantic swells and drifting sea mist.',
    secondaryCredit: 'Stig Nygaard / CC BY 2.0',
    shortIntro:
      'Eighteen volcanic islands adrift between Iceland and Norway—where turf-roofed hamlets cling to basalt fjords and weather rewrites the horizon every ten minutes.',
    whyVisit: [
      'Few places on earth feel as elemental as the Faroe Islands. Treeless valleys fold sharply into dark sea lochs, waterfalls blow upward in Atlantic gusts, and tiny villages of painted timber and living grass roofs sit quietly at the ends of single-lane mountain tunnels.',
      'Travel here is measured by light and tide rather than checklists. A single morning can deliver silver mist, sharp sunbreaks, and sudden squalls—each transforming the same ridge into a different landscape.'
    ],
    bestThingsToExplore: [
      {
        title: 'Saksun Tidal Lagoon & Dúvugarðar',
        detail:
          'At low tide, walk the dark-sand estuary beneath steep waterfall-streaked walls toward the open Atlantic surf.'
      },
      {
        title: 'The Natural Sea Gorge of Gjógv',
        detail:
          'Named after its 200-meter basalt cleft, this northern Eysturoy village shelters wooden boats in a narrow natural harbor below sheer seabird cliffs.'
      },
      {
        title: 'Old Cairn Trail Above Tórshavn & Kirkjubøur',
        detail:
          'Follow ancient stacked-stone cairns over the moorland ridge from the tiny wooden capital to medieval stone ruins and a 900-year-old turf farmhouse.'
      },
      {
        title: 'Gásadalur & Vágar’s Western Cliffs',
        detail:
          'Stand along the windswept edge where the Múlafossur stream drops straight off the cliff into ocean spray while fulmars glide motionless on the updrafts.'
      }
    ],
    cultureAndFood:
      'Faroese cuisine revolves around wind-fermentation (ræst), cold-water fish, and mountain lamb. Seek out bowls of rich lamb soup, freshly steamed langoustines, rhubarb preserves, and dark rye bread baked in small village cafés—alongside Tinganes, where red turf-roofed wooden government buildings still stand open to quiet foot traffic.',
    bestTimeToVisit:
      'May through early September for long subarctic twilight and accessible ridge trails; September and October for dramatic moody skies and crisp solitude.',
    travelTips: [
      'Pack waterproof shells and sturdy boots even on clear mornings—Faroese weather changes rapidly across each tunnel.',
      'Check local hiking trail guidelines and respect private infield grass pastures around small villages like Saksun.',
      'Allow unhurried driving margins: sheep frequently nap beside road verges and single-lane tunnels have passing bays.'
    ],
    relatedSlugs: ['svaneti-georgia', 'hallstatt-austria', 'shirakawa-go-japan']
  },
  {
    slug: 'giethoorn-netherlands',
    name: 'Giethoorn',
    country: 'Netherlands',
    region: 'Overijssel, Weerribben-Wieden',
    coordinates: "52°44'N 06°04'E",
    lat: 52.74,
    lon: 6.078,
    labelOffsetX: -70,
    labelOffsetY: -8,
    elevation: '0 m',
    categories: ['Hidden Towns', 'Nature', 'Culture'],
    featuredOrder: 4,
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Bridges_over_the_Giethoorn_canals.jpg/1280px-Bridges_over_the_Giethoorn_canals.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    imageAlt:
      'View from a boat gliding beneath arched wooden footbridges along the narrow thatched-cottage canals of Giethoorn',
    imageCredit: 'Lars Curfs / CC BY-SA 3.0',
    secondaryImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Giethoorn_Netherlands_flckr05.jpg/1920px-Giethoorn_Netherlands_flckr05.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    secondaryCaption:
      'Morning reflections along the Binnenpad footpath, where more than 170 arched wooden bridges link tiny peat islands.',
    secondaryCredit: 'PhotoBobil / CC BY 2.0',
    shortIntro:
      'A peat-cutters’ fenland village threaded by narrow waterways and 170 timber bridges, where mailboats glide past thatched gardens and cars stop at the edge.',
    whyVisit: [
      'Carved out of centuries of peat harvesting in the wetland marshes of Overijssel, Giethoorn’s historic center has no paved roads—only narrow canals, reed-fringed islands, and footpaths shaded by weeping willows and hydrangeas.',
      'Step off the main Binnenpad canal into the surrounding Weerribben-Wieden National Park and you enter Europe’s largest low-moor fenland: a hushed labyrinth of water lilies, black terns, and mirror-calm lakes.'
    ],
    bestThingsToExplore: [
      {
        title: 'Early Morning Paddle on the Bovenwijde Lake',
        detail:
          'Rent a whisper-quiet electric boat or canoe at dawn to slip through the side canals into the wide reed-bordered lake before tour boats awaken.'
      },
      {
        title: 'Walk the Full Length of Binnenpad',
        detail:
          'Stroll south toward Giethoorn-Zuid where tourist shops fade into quiet 18th-century farmhouses with steeply pitched reed roofs.'
      },
      {
        title: 'Cycling Through Weerribben-Wieden',
        detail:
          'Follow raised cycling dykes past traditional windmills, marsh meadows, and quiet villages like Dwarsgracht and Belt-Schutsloot.'
      },
      {
        title: 'Museum Giethoorn ’t Olde Maat Uus',
        detail:
          'Step inside an authentic preserved farmhouse to understand how generations lived, farmed, and transported cattle entirely by flat-bottomed punter boats.'
      }
    ],
    cultureAndFood:
      'Life in the Kop van Overijssel moves with wetland seasons—reed harvesting in winter, boating and gardening in summer. Stop at a waterside terrace for warm apple tart with whipped cream, smoked eel or freshwater pike-perch, and crisp local farmhouse cheeses.',
    bestTimeToVisit:
      'April to June for lush blossoms and migrating marsh birds, or September to October when morning mist hangs low over the canals.',
    travelTips: [
      'Explore neighboring Dwarsgracht—just ten minutes away by bike—for the same thatched canal architecture with almost no visitors.',
      'Arrive early in the morning or stay overnight so you hear only birdsong and lapping water.',
      'Choose a canoe or quiet punter boat over crowded canal cruises to reach narrow side channels.'
    ],
    relatedSlugs: ['hallstatt-austria', 'perast-montenegro', 'shirakawa-go-japan']
  },
  {
    slug: 'gokarna-india',
    name: 'Gokarna',
    country: 'India',
    region: 'Uttara Kannada, Karnataka',
    coordinates: "14°32'N 74°19'E",
    lat: 14.5479,
    lon: 74.3188,
    labelOffsetX: 10,
    labelOffsetY: 6,
    elevation: '12 m',
    categories: ['Coastal', 'Culture', 'Nature'],
    featuredOrder: 5,
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Om_Beach_Gokarna_-_2.jpg/1920px-Om_Beach_Gokarna_-_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    imageAlt:
      'Curving golden shoreline of Om Beach framed by rocky laterite headlands and coconut palms in Gokarna, India',
    imageCredit: 'Vinodtiwari2608 / CC BY-SA 4.0',
    secondaryImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Boat_Service_at_Om_Beach.jpg/1920px-Boat_Service_at_Om_Beach.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    secondaryCaption:
      'Painted wooden coastal boats resting on the tide line along the scalloped coves of Gokarna.',
    secondaryCredit: 'Ratishsn / CC BY-SA 4.0',
    shortIntro:
      'Where ancient temple lanes, Sanskrit chants, and laterite coastal cliffs meet a chain of unhurried Arabian Sea coves reachable mainly on foot.',
    whyVisit: [
      'Gokarna holds two worlds in effortless equilibrium. Inland, narrow whitewashed lanes surround the centuries-old Mahabaleshwar Temple and the stepped waters of Kotiteertha pond; just over the red laterite ridge, quiet crescent beaches unfold along the Konkan coast.',
      'Unlike noisier beach resorts further north, Gokarna’s southern coves—Half Moon and Paradise—still have no motorable roads, preserving a rare cadence of ocean swell, cashew groves, and unhurried dusk.'
    ],
    bestThingsToExplore: [
      {
        title: 'The Five-Beach Coastal Headland Walk',
        detail:
          'Follow the red-earth footpath linking Kudle, Om, Half Moon, and Paradise beaches across breezy clifftops fringed with wild grasses and palms.'
      },
      {
        title: 'Dawn at Kotiteertha Tank & Car Street',
        detail:
          'Walk through old town at sunrise as brass bells chime, flower sellers string jasmine garlands, and traditional tiled roofs catch the first humid gold.'
      },
      {
        title: 'Mirjan Fort & Aghanashini Backwaters',
        detail:
          'A short drive inland reveals a moss-draped 16th-century laterite fortress beside peaceful mangrove estuaries and salt pans.'
      },
      {
        title: 'Yana Karst Rock Formations',
        detail:
          'Head into the evergreen Western Ghats foothills to encounter two towering crystalline black limestone spires rising out of dense forest.'
      }
    ],
    cultureAndFood:
      'Gokarna’s culinary heart is rooted in Karavali coastal Karnataka cooking. Seek out crisp neer dosa, kokum-spiced fish curries, steaming filter coffee poured in steel tumblers along Car Street, and traditional banana-leaf vegetarian thalis served in quiet family-run mess halls.',
    bestTimeToVisit:
      'November to February for clear skies, warm seas, and gentle dry sea breezes; late September offers dramatic green post-monsoon cliffs.',
    travelTips: [
      'Dress modestly when walking through the historic temple town and around Kotiteertha pond.',
      'Carry a headlamp if lingering for sunset at Half Moon or Paradise Beach, as headland trails are unlit after dark.',
      'Take the Konkan Railway to Gokarna Road station for one of India’s most scenic coastal train journeys.'
    ],
    relatedSlugs: ['chefchaouen-morocco', 'perast-montenegro', 'faroe-islands']
  },
  {
    slug: 'albarracin-spain',
    name: 'Albarracín',
    country: 'Spain',
    region: 'Sierra de Albarracín, Aragon',
    coordinates: "40°24'N 01°26'W",
    lat: 40.408,
    lon: -1.4437,
    labelOffsetX: -76,
    labelOffsetY: 4,
    elevation: '1,182 m',
    categories: ['Architecture', 'Hidden Towns', 'Mountains'],
    featuredOrder: 6,
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Albarrac%C3%ADn%2C_Teruel%2C_Espa%C3%B1a%2C_2014-01-10%2C_DD_157-159_HDR.JPG/1920px-Albarrac%C3%ADn%2C_Teruel%2C_Espa%C3%B1a%2C_2014-01-10%2C_DD_157-159_HDR.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    imageAlt:
      'Rose-tinted medieval stone ramparts and terracotta roofs of Albarracín clinging to a rocky bend above the Guadalaviar River',
    imageCredit: 'Diego Delso / CC BY-SA 3.0',
    secondaryImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Albarrac%C3%ADn%2C_Teruel%2C_Espa%C3%B1a%2C_2014-01-10%2C_DD_007.JPG/1920px-Albarrac%C3%ADn%2C_Teruel%2C_Espa%C3%B1a%2C_2014-01-10%2C_DD_007.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    secondaryCaption:
      'The ochre hillside fortress walls winding along the arid ridge above Albarracín’s old cathedral tower.',
    secondaryCredit: 'Diego Delso / CC BY-SA 3.0',
    shortIntro:
      'A high-altitude rose-plaster hill town encircled by a sharp bend of the Guadalaviar River, seemingly sculpted directly out of Teruel’s red gypsum cliffs.',
    whyVisit: [
      'Set nearly 1,200 meters high in sparsely populated Aragon, Albarracín feels miraculously suspended in time. Its half-timbered houses lean out over impossibly narrow alleys, coated in local yeso rojo—a warm pinkish gypsum plaster that glows amber in low winter light.',
      'Once an independent Moorish taifa kingdom and later a medieval frontier stronghold, the town rewards slow wandering up stepped passageways where wrought-iron door knockers and carved wooden eaves survive intact.'
    ],
    bestThingsToExplore: [
      {
        title: 'Rampart Walk to Torre del Andador',
        detail:
          'Climb the 11th-century stone fortifications hugging the ridge for sweeping views across the terracotta roofs and pine-studded mountains.'
      },
      {
        title: 'Calle Azagra & Casa de la Julianeta',
        detail:
          'Trace the impossibly crooked medieval lanes where overhanging upper floors nearly touch above your head.'
      },
      {
        title: 'Riverside Footpath Along the Guadalaviar',
        detail:
          'Descend below the cliffs to follow wooden footbridges along the gorge, looking straight up at houses perched on sheer rock.'
      },
      {
        title: 'Pinares de Rodeno Red-Sandstone Pine Forest',
        detail:
          'Just outside town, mossy pine woods shelter dramatic red sandstone boulders and prehistoric Levantine rock art.'
      }
    ],
    cultureAndFood:
      'Aragonese highland cooking is honest and warming: try ternasco (slow-roasted mountain lamb), migas studded with grapes and local cured ham from Teruel, artisan sheep’s cheese aged in mountain cellars, and wild mushroom dishes in autumn.',
    bestTimeToVisit:
      'April to June or late September through November, when crisp highland sunshine illuminates the pink plaster walls without summer midday heat.',
    travelTips: [
      'Park below the old town near the river—the medieval lanes inside the walls are steep and almost entirely pedestrian.',
      'Stay in a restored timber-beamed casa rural inside the historic quarter to hear the town settle into silence after dusk.',
      'Wear shoes with grip; polished river-stone cobbles become slick after morning dew or rain.'
    ],
    relatedSlugs: ['chefchaouen-morocco', 'hallstatt-austria', 'svaneti-georgia']
  },
  {
    slug: 'shirakawa-go-japan',
    name: 'Shirakawa-go',
    country: 'Japan',
    region: 'Shōgawa Valley, Gifu Prefecture',
    coordinates: "36°15'N 136°54'E",
    lat: 36.2578,
    lon: 136.9062,
    labelOffsetX: -78,
    labelOffsetY: -8,
    elevation: '500 m',
    categories: ['Architecture', 'Mountains', 'Culture'],
    featuredOrder: 7,
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Ogi_Shirakawa06n3200.jpg/1920px-Ogi_Shirakawa06n3200.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    imageAlt:
      'Steeply pitched thatched gassho-zukuri wooden farmhouses nestled beside terraced rice paddies in the mountain valley of Shirakawa-go, Japan',
    imageCredit: '663highland / CC BY 2.5',
    secondaryImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Ogi_Shirakawa-g%C5%8D%2C_Gifu%2C_Japan.jpg/1920px-Ogi_Shirakawa-g%C5%8D%2C_Gifu%2C_Japan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    secondaryCaption:
      'Mountain mist drifting above Ogimachi’s dark timber eaves and irrigated village channels.',
    secondaryCredit: '663highland / CC BY 2.5',
    shortIntro:
      'A secluded Japanese Alpine valley of steep thatched-roof farmhouses built without nails to withstand some of the deepest winter snowfalls on earth.',
    whyVisit: [
      'Enclosed by the rugged peaks of Mount Haku in Gifu Prefecture, Shirakawa-go’s Ogimachi village preserves gassho-zukuri architecture—massive cedar-and-rope farmhouses whose roofs angle at 60 degrees like hands pressed in prayer.',
      'These houses were engineered for mutual survival: vast multi-story attics sheltered silkworm cultivation during snowbound months, and entire neighborhoods still gather in yui cooperative workdays to re-thatch a roof together.'
    ],
    bestThingsToExplore: [
      {
        title: 'Wada House & Kanda House Attics',
        detail:
          'Climb steep timber ladders into smoky upper-floor lofts to see rope-lashed beams darkened by centuries of hearth smoke and vintage silk looms.'
      },
      {
        title: 'Shiroyama Tenshukaku Overlook at Dawn',
        detail:
          'Walk up the forested path early in the morning before tour buses arrive to gaze down on mist rising from rice paddies and dark thatched silhouettes.'
      },
      {
        title: 'Quiet Canal Lanes & Myozenji Temple',
        detail:
          'Wander along crystal-clear snowmelt irrigation ditches where carp swim beside weathered cedar barns and a rare thatched-roof temple.'
      },
      {
        title: 'Neighboring Suganuma & Ainokura in Gokayama',
        detail:
          'Continue thirty minutes north into neighboring Toyama Prefecture for even quieter, smaller hamlets untouched by day-trip bustle.'
      }
    ],
    cultureAndFood:
      'Stay overnight in a traditional minshuku farmhouse to dine around an irori sunken charcoal hearth. Sample hoba miso (sweet fermented miso grilled on a dried magnolia leaf with mountain vegetables), handmade soba noodles, grilled river sweetfish (ayu), and local doburoku unfiltered sake.',
    bestTimeToVisit:
      'January to February for deep silent snowbanks, May when flooded rice paddies mirror the thatched roofs, or late October for brilliant autumn foliage.',
    travelTips: [
      'Book an overnight minshuku stay months ahead—after 4:30 PM the village becomes profoundly quiet and atmospheric.',
      'Remember Ogimachi is a living residential community; stay on public paths and keep voices soft along residential lanes.',
      'Combine Shirakawa-go with nearby Takayama and the quieter Gokayama hamlets by mountain bus.'
    ],
    relatedSlugs: ['svaneti-georgia', 'hallstatt-austria', 'giethoorn-netherlands']
  },
  {
    slug: 'perast-montenegro',
    name: 'Perast',
    country: 'Montenegro',
    region: 'Bay of Kotor, Adriatic Coast',
    coordinates: "42°29'N 18°41'E",
    lat: 42.4867,
    lon: 18.6989,
    labelOffsetX: 10,
    labelOffsetY: 14,
    elevation: '4 m',
    categories: ['Coastal', 'Architecture', 'Hidden Towns'],
    featuredOrder: 8,
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Widok_na_Perast_od_strony_morza_05.JPG/1920px-Widok_na_Perast_od_strony_morza_05.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    imageAlt:
      'Venetian baroque limestone palaces and bell tower of Perast lining the calm emerald waters of the Bay of Kotor beneath dark mountains',
    imageCredit: 'Marcin Konsek / CC BY-SA 4.0',
    secondaryImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Wyspa_%C5%9Bw._Jerzego_w_Pera%C5%9Bcie_02.jpg/1920px-Wyspa_%C5%9Bw._Jerzego_w_Pera%C5%9Bcie_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    secondaryCaption:
      'Cypress-cloaked Sveti Đorđe islet resting quietly across the narrow strait from Perast’s stone quay.',
    secondaryCredit: 'Marcin Konsek / CC BY-SA 4.0',
    shortIntro:
      'A single sun-bleached waterfront street of Venetian stone palazzi and sixteen tiny churches facing two cypress-crowned islets in the Bay of Kotor.',
    whyVisit: [
      'While cruise ships anchor off nearby Kotor, Perast remains astonishingly hushed—a mile-long baroque sea-captains’ town where traffic is barred from the promenade and the Adriatic feels as still as an alpine fjord.',
      'Weathered stone stairways climb through bougainvillea and wild pomegranate trees behind crumbling noble palaces, while church bells echo cleanly off the steep limestone amphitheater of Mount Lovćen.'
    ],
    bestThingsToExplore: [
      {
        title: 'Row or Boat to Our Lady of the Rocks',
        detail:
          'Cross the narrow channel at first light to the man-made stone islet built over centuries by sailors dropping rocks around a submerged reef.'
      },
      {
        title: 'St. Nicholas Bell Tower Climb',
        detail:
          'Ascend the 55-meter Venetian belfry for an unobstructed view of Perast’s terracotta roofs and the twin islets floating in dark blue water.'
      },
      {
        title: 'Swimming from Old Stone Jetties',
        detail:
          'No sand beaches here—locals sunbathe on warm limestone piers and slip straight into clear, mountain-ringed bay water.'
      },
      {
        title: 'Upper Village Footpath Among Abandoned Palazzi',
        detail:
          'Leave the waterfront to explore Perast’s silent upper lane, where carved crests, cypresses, and ruined stone courtyards tell of maritime wealth.'
      }
    ],
    cultureAndFood:
      'Perast’s cuisine blends Venetian maritime heritage with Montenegrin mountain produce. Dine right at water’s edge on black cuttlefish risotto, freshly harvested Boka Bay mussels steamed in white wine and garlic, grilled Adriatic sea bream, and crisp local Vranac or Krstač wine.',
    bestTimeToVisit:
      'May to June or September to mid-October, when the bay water stays swimmable and the promenade feels peacefully uncrowded.',
    travelTips: [
      'Skip midday peak hours and plan a slow evening along the quay—the golden reflection on the limestone facades is unforgettable.',
      'Take the local coastal bus from Kotor (20 minutes) to avoid limited summer parking outside the town gates.',
      'Bring water shoes if swimming from the weathered stone jetties.'
    ],
    relatedSlugs: ['hallstatt-austria', 'albarracin-spain', 'gokarna-india']
  },
  {
    slug: 'svaneti-georgia',
    name: 'Svaneti (Ushguli)',
    country: 'Georgia',
    region: 'Upper Svaneti, Greater Caucasus',
    coordinates: "42°55'N 43°00'E",
    lat: 42.9192,
    lon: 43.0156,
    labelOffsetX: 11,
    labelOffsetY: 5,
    elevation: '2,100 m',
    categories: ['Mountains', 'Nature', 'Culture'],
    featuredOrder: 9,
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Ushguli_Svaneti_Georgia.JPG/1920px-Ushguli_Svaneti_Georgia.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    imageAlt:
      'Cluster of medieval stone Svan defensive watchtowers in Ushguli beneath the snow-clad slopes of Mount Shkhara in the Greater Caucasus',
    imageCredit: 'Florian Pinel / CC BY-SA 3.0',
    secondaryImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Chazhashi_church_and_Mt_Shkhara_%28Photo_A._Muhranoff%2C_2011%29.jpg/1280px-Chazhashi_church_and_Mt_Shkhara_%28Photo_A._Muhranoff%2C_2011%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    secondaryCaption:
      'Chazhashi’s stone chapel and defensive towers beneath the snow-covered ridges of Mount Shkhara in Upper Svaneti.',
    secondaryCredit: 'Aleksey Muhranoff / CC BY-SA 3.0',
    shortIntro:
      'Europe’s highest continuously inhabited mountain community—a cluster of medieval stone watchtowers guarding wild glacial valleys beneath 5,000-meter Caucasus peaks.',
    whyVisit: [
      'Cut off by deep snow for half the year until recent decades, Upper Svaneti preserved its own ancient Kartvelian language, polyphonic mountain songs, and hundreds of square stone koshkebi defense towers dating from the 9th to 12th centuries.',
      'In Ushguli, horses wander muddy slate lanes below the colossal ice wall of Mount Shkhara (5,193 m), and hospitality remains fiercely personal—shared around family tables inside stone-walled guesthouses.'
    ],
    bestThingsToExplore: [
      {
        title: 'Four-Day Ridge Trek from Mestia to Ushguli',
        detail:
          'Walk village-to-village across alpine meadows, glacial river crossings, and birch groves, sleeping each night in welcoming Svan family homes.'
      },
      {
        title: 'Lamaria Church Beneath Mount Shkhara',
        detail:
          'Visit the small 9th-century stone chapel perched on a grassy knoll at Ushguli’s edge, framed directly by Georgia’s highest glacier.'
      },
      {
        title: 'Shkhara Glacier Valley Walk',
        detail:
          'Follow the braided Enguri River three hours upstream from Ushguli through wildflower pastures right to the raw moraine of the glacier.'
      },
      {
        title: 'Medieval Frescoes of Adishi & Ipari',
        detail:
          'Remote stone chapels across the valleys guard luminous medieval frescoes—often opened by a neighboring village key-keeper.'
      }
    ],
    cultureAndFood:
      'Svanetian mountain food is robust and deeply fragrant thanks to Svanetian salt—a hand-pounded blend of rock salt, blue fenugreek, coriander, marigold, and wild garlic. Order kubdari (spiced hand-chopped meat baked inside flaky hearth bread), tashmijabi (cheesy cornmeal-potato mash), and homemade plum tkemali.',
    bestTimeToVisit:
      'Late June to late September when high mountain passes are clear of snow and wildflower meadows are in bloom; early October brings fiery autumn forests.',
    travelTips: [
      'Allow at least four days in Upper Svaneti—the journey up the dramatic Enguri gorge from Zugdidi takes half a day alone.',
      'Carry cash in Georgian lari; ATMs exist in Mestia but not in Ushguli or smaller trekking villages.',
      'Book family-run guesthouses with dinner and breakfast included for the richest cultural and culinary experience.'
    ],
    relatedSlugs: ['faroe-islands', 'shirakawa-go-japan', 'albarracin-spain']
  }
];

export function getDestinationBySlug(slug) {
  return destinations.find((d) => d.slug === slug);
}

export function getCountries() {
  return ['All Countries', ...Array.from(new Set(destinations.map((d) => d.country))).sort()];
}
