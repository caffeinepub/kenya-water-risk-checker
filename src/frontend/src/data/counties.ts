import { type CountyData, CountyRiskLevel } from "../backend";

export const KENYA_COUNTY_NAMES: string[] = [
  "Baringo",
  "Bomet",
  "Bungoma",
  "Busia",
  "Elgeyo-Marakwet",
  "Embu",
  "Garissa",
  "Homa Bay",
  "Isiolo",
  "Kajiado",
  "Kakamega",
  "Kericho",
  "Kiambu",
  "Kilifi",
  "Kirinyaga",
  "Kisii",
  "Kisumu",
  "Kitui",
  "Kwale",
  "Laikipia",
  "Lamu",
  "Machakos",
  "Makueni",
  "Mandera",
  "Marsabit",
  "Meru",
  "Migori",
  "Mombasa",
  "Murang'a",
  "Nairobi",
  "Nakuru",
  "Nandi",
  "Narok",
  "Nyandarua",
  "Nyamira",
  "Nyeri",
  "Samburu",
  "Siaya",
  "Taita-Taveta",
  "Tana River",
  "Tharaka-Nithi",
  "Trans-Nzoia",
  "Turkana",
  "Uasin Gishu",
  "Vihiga",
  "Wajir",
  "West Pokot",
];

export const SAMPLE_COUNTIES: CountyData[] = [
  {
    name: "Baringo",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Erratic rainfall patterns",
      "Overgrazing leading to land degradation",
      "Increased pastoral conflicts over water sources",
    ],
    conservationTips: [
      "Construct sand dams to harvest runoff",
      "Practice rotational grazing",
      "Establish community water committees",
    ],
  },
  {
    name: "Bomet",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Seasonal stream depletion",
      "Agricultural water demand peaks",
    ],
    conservationTips: [
      "Mulch tea farms to retain soil moisture",
      "Harvest rainwater from rooftops",
    ],
  },
  {
    name: "Bungoma",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Sugar cane irrigation overuse",
      "Deforestation of Mt. Elgon slopes",
      "Population growth straining supply",
    ],
    conservationTips: [
      "Adopt drip irrigation for sugar farms",
      "Reforest Mt. Elgon catchment areas",
      "Fix leaking pipes in distribution network",
    ],
  },
  {
    name: "Busia",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Reliance on Lake Victoria with pollution concerns",
      "Frequent flooding damaging infrastructure",
    ],
    conservationTips: [
      "Invest in water purification facilities",
      "Build elevated water storage tanks",
      "Promote household grey water recycling",
    ],
  },
  {
    name: "Elgeyo-Marakwet",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: ["Highland irrigation schemes under pressure"],
    conservationTips: [
      "Maintain traditional furrow irrigation systems",
      "Plant indigenous trees along riverbanks",
    ],
  },
  {
    name: "Embu",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Mt. Kenya glacial retreat reducing dry season flows",
    ],
    conservationTips: [
      "Protect Mt. Kenya forest catchment",
      "Use water-efficient crop varieties",
    ],
  },
  {
    name: "Garissa",
    riskLevel: CountyRiskLevel.critical,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Extremely arid climate with under 300mm annual rainfall",
      "Tana River seasonal flooding followed by drought",
      "High population growth in urban Garissa",
      "Overextracted boreholes",
    ],
    conservationTips: [
      "Install solar-powered boreholes in remote areas",
      "Construct hafirs (water pans) for livestock",
      "Rainwater harvesting during El Niño floods",
      "Reduce water loss in distribution by 30%",
    ],
  },
  {
    name: "Homa Bay",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Pollution of Lake Victoria affecting quality",
      "Seasonal drought stressing smallholder farms",
    ],
    conservationTips: [
      "Protect lake shoreline from agricultural runoff",
      "Harvest rainwater for domestic use",
    ],
  },
  {
    name: "Isiolo",
    riskLevel: CountyRiskLevel.critical,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Semi-arid terrain with unreliable rainfall",
      "Pastoralist conflicts over water points",
      "LAPSSET corridor development straining resources",
      "Ewaso Nyiro River drying seasonally",
    ],
    conservationTips: [
      "Expand Isiolo Borehole network",
      "Establish water kiosks in remote manyattas",
      "Engage communities in watershed management",
      "Develop small-scale water harvesting dams",
    ],
  },
  {
    name: "Kajiado",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Nairobi metro expansion reducing recharge areas",
      "Maasai pastoralism water competition",
      "Declining water table in Athi-Kaputiei plains",
    ],
    conservationTips: [
      "Protect natural springs with community fencing",
      "Implement tiered water pricing to reduce waste",
      "Support Maasai traditional water conservation",
    ],
  },
  {
    name: "Kakamega",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Kakamega Forest degradation reducing rainfall",
      "Industrial and agricultural pollution of rivers",
    ],
    conservationTips: [
      "Rehabilitate Kakamega Forest buffer zones",
      "Establish effluent treatment for sugarcane processors",
    ],
  },
  {
    name: "Kericho",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: ["Tea estates consuming large volumes"],
    conservationTips: [
      "Recycle process water in tea factories",
      "Protect Mau Forest upper catchment",
    ],
  },
  {
    name: "Kiambu",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Nairobi suburban sprawl exceeding supply capacity",
      "Athi River pollution limiting usable sources",
      "Unplanned water connections causing losses",
    ],
    conservationTips: [
      "Fix ageing Ruiru-Juja pipeline infrastructure",
      "Enforce riparian land protection rules",
      "Install smart water meters in urban areas",
    ],
  },
  {
    name: "Kilifi",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Coastal aquifer salinization from sea intrusion",
      "Tourism industry driving high demand",
      "Marafa Depression aquifer depletion",
    ],
    conservationTips: [
      "Construct coastal rainwater reservoirs",
      "Regulate borehole extraction near the coast",
      "Promote water-efficient tourism practices",
    ],
  },
  {
    name: "Kirinyaga",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: ["Mt. Kenya forest clearing reducing Tana headwaters"],
    conservationTips: [
      "Support Tana River water users associations",
      "Maintain irrigation canals in rice schemes",
    ],
  },
  {
    name: "Kisii",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: ["High population density stressing local springs"],
    conservationTips: [
      "Protect spring sources with catchment fencing",
      "Adopt community spring water management",
    ],
  },
  {
    name: "Kisumu",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Lake Victoria water quality degradation",
      "Aging Kisumu water treatment infrastructure",
      "Informal settlement water access deficit",
    ],
    conservationTips: [
      "Upgrade Kisumu water treatment plant",
      "Extend piped water to informal settlements",
      "Monitor lake water quality monthly",
    ],
  },
  {
    name: "Kitui",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Semi-arid climate with bimodal short rains",
      "Tiva River drying season increasingly prolonged",
      "Charcoal burning destroying watershed cover",
    ],
    conservationTips: [
      "Scale up sand dam construction along Tiva River",
      "Promote community-managed water pans",
      "Incentivize alternative livelihoods to charcoal",
    ],
  },
  {
    name: "Kwale",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Coastal saltwater intrusion into aquifers",
      "Titanium mining impacting water table",
      "Limited piped water coverage in rural areas",
    ],
    conservationTips: [
      "Monitor and cap over-exploited coastal boreholes",
      "Install community rainwater tanks in schools",
      "Require mining companies to offset water use",
    ],
  },
  {
    name: "Laikipia",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Ewaso Nyiro River conflicts between ranchers and pastoralists",
      "Elephant-human conflict around water points",
    ],
    conservationTips: [
      "Establish water-sharing agreements between communities",
      "Support wildlife-friendly water point design",
    ],
  },
  {
    name: "Lamu",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Island geography limiting freshwater sources",
      "Seawater intrusion into shallow wells",
      "LAPSSET port development pressure",
    ],
    conservationTips: [
      "Install desalination units for island communities",
      "Construct elevated rainwater cisterns",
      "Protect mangrove aquifer recharge zones",
    ],
  },
  {
    name: "Machakos",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Athi River pollution near industrial areas",
      "Rapid urbanization of Machakos Town",
    ],
    conservationTips: [
      "Invest in wastewater treatment facilities",
      "Promote rooftop rainwater collection in new buildings",
    ],
  },
  {
    name: "Makueni",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Frequent drought cycles in lower zones",
      "Athi-Kapiti plains aquifer overextraction",
      "Smallholder irrigation inefficiency",
    ],
    conservationTips: [
      "Expand sand dam program along Athi tributaries",
      "Train farmers on water harvesting earthworks",
      "Promote drought-tolerant crop varieties",
    ],
  },
  {
    name: "Mandera",
    riskLevel: CountyRiskLevel.critical,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Hyper-arid climate averaging under 200mm rainfall",
      "River Dawa seasonal and contested with Ethiopia",
      "Deep groundwater costly to extract",
      "Refugee influx stressing limited resources",
    ],
    conservationTips: [
      "Develop solar boreholes for remote villages",
      "Construct communal rainwater tanks at mosques and schools",
      "Negotiate transboundary water agreement with Ethiopia",
      "Distribute water trucking efficiently during droughts",
    ],
  },
  {
    name: "Marsabit",
    riskLevel: CountyRiskLevel.critical,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Vast arid lowlands with sparse rainfall",
      "Lake Turkana level fluctuations",
      "Pastoralist population dependent on few boreholes",
      "Chalbi Desert expansion",
    ],
    conservationTips: [
      "Restore and protect Marsabit Forest for cloud water harvesting",
      "Install wind-powered pumps on deep boreholes",
      "Create pastoral water route mapping",
      "Support inter-communal water peace agreements",
    ],
  },
  {
    name: "Meru",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Mt. Kenya upper forest clearing",
      "Irrigation schemes for miraa (khat) cultivation",
    ],
    conservationTips: [
      "Restore Ngare Ndare forest water towers",
      "Regulate miraa plantation water use with permits",
    ],
  },
  {
    name: "Migori",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Artisanal gold mining polluting Migori River",
      "Deforestation of Kuja River catchment",
    ],
    conservationTips: [
      "Prohibit mercury use near water sources",
      "Plant riparian vegetation along Migori River",
    ],
  },
  {
    name: "Mombasa",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Island city with no groundwater; relies on distant Mzima Springs",
      "Aging Mombasa pipeline with 40% non-revenue water losses",
      "Port and tourism driving very high per capita demand",
    ],
    conservationTips: [
      "Rehabilitate Mzima-Mombasa pipeline urgently",
      "Mandatory water recycling for hotels and industry",
      "Develop emergency desalination reserve capacity",
    ],
  },
  {
    name: "Murang'a",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: ["Upper Tana catchment deforestation"],
    conservationTips: [
      "Maintain tea farm shade trees",
      "Support Upper Tana-Nairobi Water Fund programs",
    ],
  },
  {
    name: "Nairobi",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Rapid population growth exceeding water infrastructure",
      "High non-revenue water losses (40%+)",
      "Nairobi River basin degradation",
      "Climate variability reducing Tana inflows",
    ],
    conservationTips: [
      "Fix leaking mains to reduce non-revenue water",
      "Implement water demand management in industry",
      "Protect Aberdare and Mt. Kenya water towers",
      "Expand wastewater reuse for irrigation",
    ],
  },
  {
    name: "Nakuru",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Lake Nakuru level fluctuations affecting flamingo ecosystem",
      "Industrial growth around Nakuru Town",
    ],
    conservationTips: [
      "Monitor Lake Nakuru catchment water balance",
      "Invest in industrial water recycling plants",
    ],
  },
  {
    name: "Nandi",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Tea and coffee irrigation pressure on seasonal streams",
    ],
    conservationTips: [
      "Protect Nandi Hills forest water towers",
      "Use drip irrigation for smallholder tea nurseries",
    ],
  },
  {
    name: "Narok",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Mara River flow reduction affecting Maasai Mara",
      "Wheat farming expanding into Mau catchment",
    ],
    conservationTips: [
      "Restore Mau Forest ecosystem services",
      "Regulate large-scale wheat irrigation permits",
    ],
  },
  {
    name: "Nyandarua",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: ["Aberdare Forest encroachment for farming"],
    conservationTips: [
      "Maintain Aberdare National Park buffer zones",
      "Support potato farmers with drip irrigation kits",
    ],
  },
  {
    name: "Nyamira",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: ["Tea processing wastewater polluting streams"],
    conservationTips: [
      "Install effluent treatment at tea factories",
      "Protect spring sources in Manga hills",
    ],
  },
  {
    name: "Nyeri",
    riskLevel: CountyRiskLevel.low,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Mt. Kenya glaciers retreating reducing year-round flows",
    ],
    conservationTips: [
      "Protect Mt. Kenya forest from logging",
      "Support Nyeri Water Supply Company efficiency programs",
    ],
  },
  {
    name: "Samburu",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Semi-arid with prolonged dry seasons",
      "Ewaso Nyiro River highly seasonal",
      "Pastoralist drought vulnerability",
    ],
    conservationTips: [
      "Expand community water pan network",
      "Train communities in rainwater harvesting earthworks",
      "Support drought early warning systems",
    ],
  },
  {
    name: "Siaya",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Lake Victoria access limited by distance for inland communities",
      "Waterborne disease risk from shallow wells",
    ],
    conservationTips: [
      "Extend piped water to rural Siaya wards",
      "Promote household water treatment and storage",
    ],
  },
  {
    name: "Taita-Taveta",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Tsavo ecosystem drying affecting river flows",
      "Sisal and horticulture water demand",
      "Mzima Springs pressure from Mombasa pipeline",
    ],
    conservationTips: [
      "Protect Taita Hills cloud forest for moisture capture",
      "Regulate horticulture farm water abstraction",
      "Develop local rainwater storage for Tsavo communities",
    ],
  },
  {
    name: "Tana River",
    riskLevel: CountyRiskLevel.critical,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Tana River reduced flow from upstream abstraction",
      "Orma-Pokomo inter-community resource conflicts",
      "Tana Delta ecosystem degradation",
      "Extreme heat increasing evaporation rates",
    ],
    conservationTips: [
      "Establish minimum environmental flow requirements for Tana River",
      "Promote delta wetland conservation",
      "Mediate community water-sharing agreements",
      "Develop solar pumping for remote homesteads",
    ],
  },
  {
    name: "Tharaka-Nithi",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Tharaka lowlands prone to drought",
      "Nithi River stressed by upper catchment farming",
    ],
    conservationTips: [
      "Construct micro-dams on Tharaka seasonal streams",
      "Promote drought-resistant crops in lowland areas",
    ],
  },
  {
    name: "Trans-Nzoia",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Maize irrigation for large-scale farms",
      "Mt. Elgon catchment deforestation",
    ],
    conservationTips: [
      "Adopt conservation tillage to improve soil water retention",
      "Reforest Mt. Elgon slopes with indigenous species",
    ],
  },
  {
    name: "Turkana",
    riskLevel: CountyRiskLevel.critical,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Most arid county: rainfall under 250mm annually",
      "Lake Turkana level declining from Omo River dams",
      "Nomadic pastoralism with limited water infrastructure",
      "Oil extraction competing with pastoral water needs",
    ],
    conservationTips: [
      "Scale up solar water pumping projects",
      "Invest in Turkana Basin groundwater mapping",
      "Establish permanent water points along pastoral routes",
      "Strengthen cross-border water governance with Ethiopia",
    ],
  },
  {
    name: "Uasin Gishu",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Eldoret rapid urban growth stressing Sosiani River",
      "Wheat and maize farming irrigation demand",
    ],
    conservationTips: [
      "Upgrade Eldoret Water Supply infrastructure",
      "Promote minimum-tillage farming to conserve soil moisture",
    ],
  },
  {
    name: "Vihiga",
    riskLevel: CountyRiskLevel.medium,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Highest population density in Kenya straining water supply",
      "Springs being contaminated by poor sanitation",
    ],
    conservationTips: [
      "Protect and rehabilitate community springs",
      "Expand piped water schemes for densely populated areas",
    ],
  },
  {
    name: "Wajir",
    riskLevel: CountyRiskLevel.critical,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Arid zone receiving under 250mm rainfall",
      "Seasonal flooding followed by severe drought",
      "Extensive pastoralism dependent on boreholes",
      "Conflict limiting water infrastructure maintenance",
    ],
    conservationTips: [
      "Rehabilitate existing boreholes with solar pumps",
      "Harvest flash flood water into underground cisterns",
      "Support women-led water committees in villages",
      "Develop early warning drought response plans",
    ],
  },
  {
    name: "West Pokot",
    riskLevel: CountyRiskLevel.high,
    lastUpdated: BigInt(Date.now() * 1_000_000),
    contributingFactors: [
      "Semi-arid lowlands with unpredictable rains",
      "Pastoralist conflicts over water points",
      "Limited water supply infrastructure in remote areas",
    ],
    conservationTips: [
      "Construct valley dams on Kerio River tributaries",
      "Train communities on borehole maintenance",
      "Establish conflict resolution mechanisms for water sharing",
    ],
  },
];
