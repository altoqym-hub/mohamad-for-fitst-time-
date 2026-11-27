const sources = [
  { id:"solar", color:"#e7b93c", image:"https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=82" },
  { id:"hydro", color:"#55b8dd", image:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/2013-10-03_Fierza_Hydroelectric_Power_Station%2C_Albania_0632.jpg/1280px-2013-10-03_Fierza_Hydroelectric_Power_Station%2C_Albania_0632.jpg" },
  { id:"wind", color:"#bcc5c1", image:"https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1600&q=82" },
  { id:"geothermal", color:"#d95f3e", image:"https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=82" },
  { id:"biomass", color:"#63a95a", image:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=82" },
  { id:"hydrogen", color:"#51c8d4", image:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Sankt_Gallen-power_plant_Kubel-green_hydrogen_production-01ASD.jpg/1280px-Sankt_Gallen-power_plant_Kubel-green_hydrogen_production-01ASD.jpg" }
];

const ui = {
  ar:{name:"العربية",flag:"🇸🇦",
    nav:{home:"الرئيسية",sources:"المصادر",compare:"المقارنة",benefits:"الفوائد",future:"المستقبل"},
    search:{placeholder:"ابحث في المصادر والمصطلحات...",empty:"لا توجد نتائج",open:"فتح"},
    hero:{eyebrow:"طاقة الأرض • طاقة الغد",title:"الطاقة النظيفة... <em>مستقبل كوكبنا</em>",desc:"اكتشف كيف تحوّل الشمس والرياح والمياه والحرارة الأرضية والوقود الحيوي العالم نحو مستقبل منخفض الكربون ومستدام.",explore:"استكشف المصادر",compare:"قارن المصادر"},
    home:{sourcesEyebrow:"مصادر الطاقة المتجددة",sourcesTitle:"من الطبيعة إلى طاقة قابلة للاستخدام",sourcesDesc:"نحو مستقبل طاقة نظيف، تنوع مصادرنا يوفر أمنًا واستدامة وفرصًا اقتصادية.",whyEyebrow:"لماذا التغيير؟",whyTitle:"تحول طاقة يرسم مستقبلًا أفضل",whyDesc:"الطاقة المتجددة هي أساس نظام طاقة أكثر أمانًا ومرونة وكرامة للمجتمع والبيئة."},
    sources:{
      solar:{name:"الطاقة الشمسية",short:"تحويل ضوء الشمس إلى كهرباء عبر الخلايا الكهروضوئية والطاقة الحرارية."},
      hydro:{name:"الطاقة المائية",short:"تحويل حركة المياه إلى طاقة ميكانيكية وكهربائية عبر التوربينات والسدود."},
      wind:{name:"طاقة الرياح",short:"استفادة توربينات الرياح من حركة الهواء لتوليد كهرباء نظيفة."},
      geothermal:{name:"الطاقة الحرارية الأرضية",short:"استخدام حرارة باطن الأرض للتدفئة وتوليد الكهرباء على مدار الساعة."},
      biomass:{name:"طاقة الكتلة الحيوية",short:"تحويل المخلفات العضوية والنباتات إلى الوقود والحرارة والغاز الحيوي."},
      hydrogen:{name:"الهيدروجين الأخضر",short:"إنتاج الهيدروجين بالكهرباء المتجددة عبر التحليل الكهربائي للماء."}
    },
    stats:{capacity:"سعة متجددة مضافة عالميًا خلال 2023",electric:"حصة الطاقة المتجددة من توليد الكهرباء العالمي 2023",source:"سنة مرجعية: بيانات IEA وIRENA"},
    why:[
      ["البيئة","خفض انبعاثات الغازات الدفيئة والتلوث المرتبط بالوقود الأحفوري.","🌿"],
      ["الأمن","تنويع مصادر الطاقة وتقليل اعتماد الدول على الوقود المستورد.","⛨"],
      ["الاقتصاد","خلق فرص عمل وسلاسل تصنيع وخدمات جديدة في مجالات التكنولوجيا.","↗"],
      ["المجتمعات","توسيع الوصول إلى الكهرباء ودعم التنمية المحلية في المناطق البعيدة.","◎"]
    ],
    compare:{eyebrow:"لوحة المقارنة",title:"قارن مصادر الطاقة المتجددة",desc:"اختر مصدرين أو أكثر لمقارنة آلية الإنتاج والاستخدامات والتحديات والأثر البيئي.",labels:["المصدر","الإنتاج","الاستخدامات","المزايا","التحديات","اعتماد الظروف","الأثر البيئي"]},
    benefits:{eyebrow:"قيمة التحول",title:"فوائد تتجاوز توليد الكهرباء",desc:"تربط الطاقة المتجددة أهداف المناخ والتنمية والاقتصاد والأمن ضمن نظام متكامل.",items:[
      ["01","البيئة","تقليل انبعاثات الغازات الدفيئة والملوثات المحلية وتحسين جودة الهواء."],
      ["02","الاقتصاد","تنويع مصادر الإيرادات وإطلاق استثمارات صناعية وفرص عمل طويلة الأمد."],
      ["03","المجتمع","تحسين الوصول إلى الطاقة وتعزيز الخدمات الصحية والتعليمية في المناطق المحلية."],
      ["04","الاستراتيجية","تقليل الاعتماد على الوقود المستورد وزيادة مرونة أمن الطاقة."]
    ]},
    future:{eyebrow:"الرؤية 2050",title:"الابتكار يسرّع التحول الطاقي",desc:"تشكل تقنيات التخزين والشبكات الذكية والذكاء الاصطناعي المدن المستدامة لمستقبل منخفض الكربون.",timeline:[
      ["الآن","توسع المستويات الشبكية","تبلغ التوربينات والألواح الشمسية مستويات أعلى من الانتشار والتكلفة التنافسية."],
      ["القريب","بطاريات أكثر كفاءة","تستمر المواد الجديدة وأنظمة التخزين طويل الأمد في خفض تكلفة المرونة."],
      ["المستقبَل","شبكات مدفوعة بالذكاء الاصطناعي","يتنبأ الذكاء الاصطناعي بالطلب والتوليد ويوازن الشبكات لحظيًا."],
      ["2050","مدن مستدامة","تتصل المباني والمركبات والطاقة المتجددة في أنظمة حضرية منخفضة الانبعاثات."]
    ]},
    sourceDetail:{
      intro:"تعريف ومبدأ العمل",types:"أنواع ومكونات",uses:"الاستخدامات والفوائد",challenges:"التحديات والقيود",
      solar:["الطاقة الشمسية هي طاقة الإشعاع المنبعث من الشمس، ويمكن تحويلها مباشرة إلى كهرباء بالكهروضوئية أو حرارياً لتوليد بخار يدير التوربينات.","تشمل الخلايا أحادية ومتعددة البلورات والخلايا الرقيقة، وهي تختلف في الكفاءة والتكلفة وطريقة التصنيع.","تستخدم في المنازل والمباني والمرافق الصناعية ومحطات شمسية واسعة، وتدعم أنظمة الشبكة المنعزلة والمحمولات.","تحدياتها الرئيسية التقطع تبعًا للنهار والطقس والحاجة إلى المساحة والتخزين وإدارة المواد عند نهاية العمر."],
      hydro:["الطاقة المائية تستفيد من تدفق المياه أو سقوطها لتحويل طاقة الوضع والحركة إلى عمل ميكانيكي يدير مولدًا كهربائيًا.","تشمل محطات السدود والجريان النهرية وطاقة المد والجزر والأمواج، ويحدد تصميمها خصائص الموقع والمياه.","تستخدم لتوليد الكهرباء وخدمات التوازن والتخزين المائي والطاقة الاحتياطية، كما تدعم الري وتنظيم المياه.","تشمل التحديات تغيّرات البيئة المائية، وكفاءة الأنظمة الموسمية، وتأثيرات الغمر والتنقلات السكانية."],
      wind:["طاقة الرياح هي الطاقة الحركية للهواء، وتحولها توربينات الرياح إلى كهرباء عبر دوران ريش المحور والمولد.","تتكون البرج والمراوح ومبيت المكبس والمولد ونظام التحكم والتوجيه، وتتوضع المزارع البرية والبحرية بطرق متفاوتة.","تستخدم لتزويد الشبكات والمرافق والمجتمعات، وتتميز بتوفر الوقود مجانًا وانخفاض الانبعاثات التشغيلية.","تحدياتها التقطع البصري والصوتي ومساحات الأرض والاتصال بالشبكات وصيانة المكونات البحرية."],
      geothermal:["الطاقة الحرارية الأرضية تستخرج الحرارة المخزنة في باطن الأرض، وينبعث مصدرها من حرارة تكوّن الكوكب والانحلال الإشعاعي.","تعتمد المحطات على بخار طبيعي أو مياه ساخنة تدير توربينات أو مضخات حرارية تربط المباني بمصادر حرارية منخفضة العمق.","تستخدم في توليد الكهرباء والتدفئة والتبريد وعمليات الصناعة، وتوفر طاقة مستمرة حيث توجد الموارد الملائمة.","تحدياتها محدودية المواقع الاقتصادية وحفر الآبار وإدارة المياه وارتفاعات الحرارة المحتملة."],
      biomass:["الكتلة الحيوية هي مادة عضوية حديثة منشأها من النباتات والمخلفات الزراعية والغابات والنفايات العضوية.","يمكن حرقها مباشرة أو تحويلها كيميائيًا أو حيويًا إلى غاز حيوي ووقود إيثانول أو ديزل متجدد.","تستخدم في توليد الحرارة والكهرباء والصناعة والنقل، ويمكن للوقود الحيوي تعويض قطاعات يصعب كهربيتها.","تشمل القيود طلبية الأراضي والماء والجمع والنقل، وحماية دورة الكربون وتجنب المنافسة مع الغذاء."],
      hydrogen:["الهيدروجين الأخضر غاز ينتج من الماء بالكهرباء المتجددة عبر التحليل الكهربائي دون انبعاثات كربونية في مرحلة الإنتاج.","يتم فصل الهيدروجين والأكسجين، ثم ضغطه أو تسييله أو تحويله إلى حاملات كيماوية لنقل الطاقة وتخزينها.","يستخدم في الصناعة الثقيلة والنقل طويل المدى وتخزين الموسمي، ويمكنه الربط بين عدة أنظمة طاقة.","تحدياته انخفاض كفاءة التحويل، وتكلفة المحلل والطاقة والتخزين والنقل والبنية التحتية الآمنة."]
    },
    faq:{title:"الأسئلة الشائعة",items:[
      ["هل الطاقة المتجددة خالية من الانبعاثات تمامًا؟","لا توجد تقنية خالية كليًا عبر دورة الحياة؛ إذ تنشأ انبعاثات في التصنيع والنقل والتركيب، لكن تشغيلها عادةً أقل بكثير من الوقود الأحفوري."],
      ["لماذا نحتاج إلى التخزين؟","يربط التخزين الإنتاج بالطلب ويعوض التقطع، ويحافظ على ثبات الشبكة وموثوقيتها."],
      ["هل يمكن الاعتماد بالكامل على المتجددة؟","تحتاج أنظمة مستقرة إلى تنوع تقني وشبكات قوية والاستجابة من الطلب وخيارات تخزين ودعم من أنظمة مرنة."]
    ]},
    footer:{about:"معرفة موثوقة تصنع مستقبلاً أنظف للطاقة والكوكب.",explore:"استكشف",resources:"الموارد",sources:"مصادر موثوقة",rights:"© 2026 Renewable Energy",educational:"موقع علمي وتعليمي"}
  },
  en:{name:"English",flag:"🇬🇧",
    nav:{home:"Home",sources:"Sources",compare:"Compare",benefits:"Benefits",future:"Future"},
    search:{placeholder:"Search sources and terms...",empty:"No results found",open:"Open"},
    hero:{eyebrow:"Earth's energy • Tomorrow's future",title:"Clean energy... <em>our planet's future</em>",desc:"Discover how sunlight, wind, water, Earth's heat and biofuels are building a low-carbon, sustainable future.",explore:"Explore sources",compare:"Compare sources"},
    home:{sourcesEyebrow:"Renewable energy sources",sourcesTitle:"From nature to usable power",sourcesDesc:"A clean energy future relies on diverse sources that improve security, sustainability and economic opportunity.",whyEyebrow:"Why change?",whyTitle:"An energy transition for a better future",whyDesc:"Renewables form the foundation of an energy system that is safer, more resilient and fairer for people and the planet."},
    sources:{
      solar:{name:"Solar Energy",short:"Convert sunlight into electricity using photovoltaic cells and thermal systems."},
      hydro:{name:"Hydropower",short:"Convert the movement and pressure of water into mechanical and electrical energy."},
      wind:{name:"Wind Energy",short:"Use wind turbine blades to turn moving air into clean electricity."},
      geothermal:{name:"Geothermal Energy",short:"Use heat from Earth's interior for continuous power and heating."},
      biomass:{name:"Biomass Energy",short:"Convert organic waste and plants into heat, gas and renewable fuels."},
      hydrogen:{name:"Green Hydrogen",short:"Produce hydrogen from water using renewable electricity in electrolysis."}
    },
    stats:{capacity:"renewable capacity added globally in 2023",electric:"share of global electricity from renewables in 2023",source:"Reference year: IEA and IRENA data"},
    why:[["Environment","Cut greenhouse gas emissions and pollution associated with fossil fuels.","🌿"],["Security","Diversify energy supplies and reduce reliance on imported fuels.","⛨"],["Economy","Create jobs and new manufacturing, infrastructure and service chains.","↗"],["Communities","Expand electricity access and support local development in remote areas.","◎"]],
    compare:{eyebrow:"Comparison dashboard",title:"Compare renewable energy sources",desc:"Select two or more sources to compare generation, uses, benefits, constraints and environmental impact.",labels:["Source","Production","Uses","Advantages","Challenges","Natural dependence","Environmental impact"]},
    benefits:{eyebrow:"The value of change",title:"Benefits beyond electricity",desc:"Renewable energy connects climate, development, economic and security goals in one integrated system.",items:[["01","Environment","Reduce greenhouse gases and local pollution while improving air quality."],["02","Economy","Diversify revenue, attract investment and create lasting jobs."],["03","Society","Improve energy access and strengthen health, education and local services."],["04","Strategy","Reduce dependence on imported fuels and improve energy resilience."]]},
    future:{eyebrow:"Vision 2050",title:"Innovation accelerates the energy transition",desc:"Storage, smart grids and artificial intelligence are shaping sustainable, low-carbon cities.",timeline:[["Today","Grid-scale expansion","Wind and solar technologies continue to grow while costs become increasingly competitive."],["Near future","More efficient batteries","New materials and long-duration storage reduce the cost of flexibility."],["Next","AI-powered grids","AI predicts demand and generation and balances networks in real time."],["2050","Sustainable cities","Buildings, vehicles and renewable systems connect into low-emission urban networks."]]},
    sourceDetail:{intro:"Definition and principle",types:"Types and components",uses:"Uses and benefits",challenges:"Challenges and constraints",
      solar:["Solar energy is the radiation emitted by the Sun. It can be converted directly into electricity through photovoltaics or used thermally to generate steam for turbines.","Technologies include monocrystalline, polycrystalline and thin-film cells, which differ in efficiency, cost and manufacturing.","Uses include homes, buildings, industry and utility-scale plants, as well as off-grid and portable systems.","Key challenges include variability, weather and nighttime demand, land requirements, storage and end-of-life material management."],
      hydro:["Hydropower captures the potential and kinetic energy of moving water and converts it through turbines and generators.","It includes reservoir, run-of-river, tidal and wave systems, with designs tailored to each location.","Uses include grid electricity, balancing, pumped storage and reserve power, alongside water and irrigation management.","Challenges include impacts on aquatic ecosystems, seasonal flow changes, inundation and population displacement."],
      wind:["Wind energy is the kinetic energy of air. Turbines convert it into electricity through rotating blades and a generator.","A turbine includes blades, a rotor, nacelle, generator and control system. Wind farms can be onshore or offshore.","It supplies grids, facilities and communities, using an abundant fuel source with low operational emissions.","Challenges include variability, visual and noise impacts, land use, grid connection and offshore maintenance."],
      geothermal:["Geothermal energy uses heat stored in Earth's crust. It originates from planetary formation heat and radioactive decay.","Plants use natural steam or hot water to drive turbines, while heat pumps transfer low-depth heat to buildings.","Uses include power generation, heating, cooling and industry, providing continuous output at suitable sites.","Challenges include geographically limited resources, drilling, water management and induced seismic risks."],
      biomass:["Biomass is recently biological material from plants, agricultural residues, forestry waste and organic waste.","It can be burned directly or converted chemically or biologically into biogas, ethanol and renewable diesel.","Uses include heat, electricity, industry and transport, and it can serve sectors that are difficult to electrify.","Constraints include land and water demand, collection and transport, and protection of carbon cycles and food supply."],
      hydrogen:["Green hydrogen is hydrogen produced from water using renewable electricity in an electrolyzer.","The process separates hydrogen and oxygen. Hydrogen can be compressed, liquefied or converted for transport and storage.","Uses include heavy industry, long-distance transport and seasonal storage, linking several energy systems.","Challenges include conversion efficiency, electrolyzer and storage costs, infrastructure and safety."]
    },
    faq:{title:"Frequently asked questions",items:[["Is renewable energy completely emission-free?","No technology is entirely emission-free over its life cycle: manufacturing, transport and construction create emissions, but operation is typically much lower than for fossil fuels."],["Why is energy storage needed?","Storage aligns production with demand, reduces variability and maintains network stability and reliability."],["Can we rely entirely on renewables?","Stable systems need technology diversity, strong grids, demand response, storage and other flexible resources."]]},
    footer:{about:"Reliable knowledge for a cleaner energy future and planet.",explore:"Explore",resources:"Resources",sources:"Trusted sources",rights:"© 2026 Renewable Energy",educational:"Science and education portal"}
  },
  fr:{name:"Français",flag:"🇫🇷",
    nav:{home:"Accueil",sources:"Sources",compare:"Comparer",benefits:"Avantages",future:"Avenir"},
    search:{placeholder:"Rechercher dans les sources...",empty:"Aucun résultat",open:"Ouvrir"},
    hero:{eyebrow:"Énergie terrestre • Avenir",title:"Énergie propre... <em>l'avenir de notre planète</em>",desc:"Découvrez comment le soleil, le vent, l'eau, la chaleur terrestre et les biocarburants bâtissent un avenir bas carbone.",explore:"Explorer les sources",compare:"Comparer les sources"},
    home:{sourcesEyebrow:"Sources d'énergie renouvelable",sourcesTitle:"De la nature à une énergie utilisable",sourcesDesc:"Un avenir énergétique propre repose sur des sources diversifiées qui renforcent la sécurité, la durabilité et les opportunités économiques.",whyEyebrow:"Pourquoi changer ?",whyTitle:"Une transition pour un avenir meilleur",whyDesc:"Les énergies renouvelables sont le socle d'un système énergétique plus sûr, résilient et équitable."},
    sources:{
      solar:{name:"Énergie solaire",short:"Transformer la lumière du soleil en électricité grâce aux cellules photovoltaïques."},
      hydro:{name:"Énergie hydraulique",short:"Transformer le mouvement de l'eau en énergie mécanique puis électrique."},
      wind:{name:"Énergie éolienne",short:"Utiliser les pales d'éoliennes pour convertir le mouvement de l'air en électricité."},
      geothermal:{name:"Énergie géothermique",short:"Utiliser la chaleur terrestre pour le chauffage et une production continue."},
      biomass:{name:"Énergie de la biomasse",short:"Transformer les déchets organiques en chaleur, gaz et biocarburants."},
      hydrogen:{name:"Hydrogène vert",short:"Produire de l'hydrogène à partir d'eau avec une électricité renouvelable."}
    },
    stats:{capacity:"de capacité renouvelable ajoutée dans le monde en 2023",electric:"part des renouvelables dans l'électricité mondiale en 2023",source:"Année de référence : données IEA et IRENA"},
    why:[["Environnement","Réduire les gaz à effet de serre et la pollution liée aux combustibles fossiles.","🌿"],["Sécurité","Diversifier les approvisionnements et réduire la dépendance aux carburants importés.","⛨"],["Économie","Créer des emplois et de nouvelles chaînes industrielles et de services.","↗"],["Communautés","Élargir l'accès à l'électricité et soutenir les territoires locaux.","◎"]],
    compare:{eyebrow:"Tableau comparatif",title:"Comparer les sources renouvelables",desc:"Sélectionnez au moins deux sources pour comparer production, usages, avantages, contraintes et impact environnemental.",labels:["Source","Production","Usages","Avantages","Défis","Dépendance naturelle","Impact environnemental"]},
    benefits:{eyebrow:"La valeur du changement",title:"Des bénéfices au-delà de l'électricité",desc:"Les énergies renouvelables relient climat, développement, économie et sécurité.",items:[["01","Environnement","Réduire les gaz à effet de serre et la pollution locale tout en améliorant l'air."],["02","Économie","Diversifier les revenus, attirer les investissements et créer des emplois durables."],["03","Société","Accroître l'accès à l'énergie et renforcer les services locaux."],["04","Stratégie","Réduire la dépendance aux carburants importés et renforcer la résilience."]]},
    future:{eyebrow:"Vision 2050",title:"L'innovation accélère la transition",desc:"Stockage, réseaux intelligents et intelligence artificielle façonnent les villes durables.",timeline:[["Aujourd'hui","Déploiement à grande échelle","Les technologies éolienne et solaire se développent avec des coûts compétitifs."],["Proche avenir","Batteries plus efficaces","Les nouveaux matériaux et le stockage longue durée réduisent le coût de la flexibilité."],["Prochain","Réseaux pilotés par l'IA","L'IA prévoit la demande et la production et équilibre les réseaux en temps réel."],["2050","Villes durables","Bâtiments, véhicules et réseaux renouvelables forment des systèmes urbains bas carbone."]]},
    sourceDetail:{intro:"Définition et principe",types:"Types et composants",uses:"Usages et bénéfices",challenges:"Défis et contraintes",
      solar:["L'énergie solaire provient du rayonnement du Soleil. Elle peut être transformée directement en électricité ou utilisée thermiquement.","Les cellules monocristallines, polycristallines et à couches minces diffèrent par l'efficacité, le coût et la fabrication.","Elle alimente les maisons, bâtiments, industries et grandes centrales, ainsi que les systèmes isolés.","Ses défis sont la variabilité jour-nuit, les conditions météo, l'espace, le stockage et le recyclage."],
      hydro:["L'hydroélectricité utilise l'énergie potentielle et cinétique de l'eau, puis la convertit via turbines et générateurs.","Elle comprend les barrages, systèmes au fil de l'eau, marémotrices et houlomotrices.","Elle fournit l'électricité, l'équilibrage, le stockage par pompage et la réserve, tout en soutenant l'eau et l'irrigation.","Les défis concernent les écosystèmes aquatiques, les variations saisonnières, les zones inondées et les déplacements."],
      wind:["L'énergie éolienne est l'énergie cinétique de l'air. Les turbines la convertissent en électricité grâce à leurs pales.","Elle comprend les pales, le rotor, la nacelle, le générateur et les systèmes de contrôle, en mer ou à terre.","Elle alimente les réseaux, entreprises et communautés avec une faible émission opérationnelle.","Ses défis sont la variabilité, l'impact visuel et sonore, les connexions réseau et la maintenance offshore."],
      geothermal:["La géothermie exploite la chaleur stockée dans la croûte terrestre, issue de la formation terrestre et de la radioactivité.","Les centrales utilisent vapeur ou eau chaude pour des turbines; les pompes thermiques desservent les bâtiments.","Elle produit de l'électricité, du chauffage, du refroidissement et soutient certains procédés industriels.","Les défis sont la géographie limitée, le forage, la gestion de l'eau et les risques sismiques induits."],
      biomass:["La biomasse est une matière organique issue des plantes, résidus agricoles, forêts et déchets organiques.","Elle peut être brûlée directement ou transformée en biogaz, éthanol ou diesel renouvelable.","Elle fournit chaleur, électricité, usages industriels et carburants pour les secteurs difficiles à électrifier.","Les contraintes sont l'eau, les terres, la collecte, le transport et l'équilibre des cycles carbone et alimentaire."],
      hydrogen:["L'hydrogène vert est produit à partir d'eau par électrolyse alimentée par une électricité renouvelable.","Le procédé sépare hydrogène et oxygène; celui-ci peut être comprimé, liquéfié ou converti pour le transport.","Il sert à l'industrie lourde, aux transports longue distance et au stockage saisonnier.","Les défis sont le rendement, les coûts d'équipement, du stockage, des infrastructures et la sécurité."]
    },
    faq:{title:"Questions fréquentes",items:[["Les énergies renouvelables sont-elles sans émission ?","Aucune technologie n'est totalement sans émission sur tout son cycle de vie; fabrication, transport et construction génèrent des émissions, mais l'exploitation est nettement moins carbonée."],["Pourquoi le stockage est-il nécessaire ?","Il synchronise production et demande, compense la variabilité et maintient la stabilité du réseau."],["Peut-on dépendre entièrement des renouvelables ?","Un système stable exige une diversité technologique, des réseaux solides, la gestion de la demande, du stockage et des ressources flexibles."]]},
    footer:{about:"Des connaissances fiables pour un avenir énergétique plus propre.",explore:"Explorer",resources:"Ressources",sources:"Sources fiables",rights:"© 2026 Renewable Energy",educational:"Portail scientifique et éducatif"}
  }
};

const compareData = {
  ar:{
    solar:["الخلايا الكهروضوئية أو الحرارة المركزة","المنازل والصناعة والكهرباء على نطاق واسع","صفر انبعاثات تشغيلية؛ تركيب سريع","النهار والطقس والمساحة والتخزين","مرتفعة اعتمادية على الضوء","منخفض التشغيل؛ يشمل التصنيع وإدارة النهاية"],
    hydro:["توربينات تدور بتحرك المياه","الكهرباء والتخزين والري والضبط","مرنة وقابلة للتخزين","الموقع والتدفق الموسمي والبيئة","مرتفعة اعتمادية على تدفق محدد","متوسطة إلى منخفضة؛ آثار مائية موضعية"],
    wind:["توربينات تحول حركة الريح","شبكات الكهرباء والصناعة والمجتمعات","وقود مجاني وانبعاثات تشغيلية منخفضة","التقطع والموقع والصيانة والشبكات","مرتفعة اعتمادية على الرياح","منخفضة التشغيل؛ أثر بصري وصوتي"],
    geothermal:["بخار أو ماء حار يدير التوربينات","الكهرباء والتدفئة والتبريد والصناعة","إنتاج مستمر ومرونة عالية","الحفر والموقع وإدارة المياه","منخفضة اعتمادية بفضل موارد مستمرة","منخفضة نسبيًا؛ مخاطر حفر موضعية"],
    biomass:["احتراق أو تحويل حيوي وكيميائي","الحرارة والكهرباء والنقل والصناعة","يمكن استخدام المخلفات وتوفير الوقود","الأرض والنقل والماء ودورة الكربون","متوسطة اعتمادية على الإمداد","متغيرة؛ تعتمد على إدارة المشتقات"],
    hydrogen:["تحليل كهربائي للماء بالكهرباء المتجددة","الصناعة والنقل والتخزين طويل الأجل","ناقل مرن وبديل للصناعات الصعبة","الكفاءة والتكلفة والبنية التحتية","مرتفعة اعتمادية على المتجددة والإلكتروليزر","منخفضة عند مصدر نظيف"]
  },
  en:{
    solar:["Photovoltaics or concentrated solar heat","Homes, industry and utility-scale power","Low operating emissions; rapid deployment","Daylight, weather, land and storage","High dependence on sunlight","Low during operation; includes manufacturing and end-of-life"],
    hydro:["Turbines driven by moving water","Power, pumped storage, irrigation and balancing","Flexible and capable of storage","Location, seasonal flow and ecosystems","High dependence on suitable flow","Medium to low; local aquatic impacts"],
    wind:["Turbines convert moving air","Grid power, industry and communities","Free fuel and low operating emissions","Variability, location, maintenance and grid","High dependence on wind","Low operation; visual and noise impacts"],
    geothermal:["Steam or hot water drives turbines","Power, heating, cooling and industry","Continuous output and high flexibility","Drilling, location and water management","Low dependence due to steady heat","Low; possible localized drilling risks"],
    biomass:["Combustion or biological and chemical conversion","Heat, power, transport and industry","Can use waste and provide renewable fuels","Land, transport, water and carbon cycle","Medium dependence on feedstock","Variable; depends on feedstock management"],
    hydrogen:["Water electrolysis with renewable power","Industry, transport and long-duration storage","Flexible carrier for hard-to-electrify sectors","Efficiency, cost and infrastructure","High dependence on renewable supply","Low with a clean production source"]
  },
  fr:{
    solar:["Photovoltaïque ou chaleur solaire concentrée","Maisons, industrie et centrales","Faibles émissions; déploiement rapide","Ensoleillement, météo, espace et stockage","Forte dépendance au soleil","Faible en exploitation; fabrication et recyclage"],
    hydro:["Turbines entraînées par l'eau","Électricité, pompage, irrigation et équilibre","Flexible et capable de stockage","Site, débit saisonnier et écosystèmes","Forte dépendance au débit","Moyen à faible; impacts aquatiques locaux"],
    wind:["Turbines transformant l'air en mouvement","Réseaux, industrie et communautés","Carburant gratuit et faibles émissions","Variabilité, site, maintenance et réseau","Forte dépendance au vent","Faible en exploitation; impacts visuel et sonore"],
    geothermal:["Vapeur ou eau chaude entraînant des turbines","Électricité, chauffage, refroidissement","Production continue et flexible","Forage, site et gestion de l'eau","Faible dépendance grâce à la chaleur","Faible; risques localisés du forage"],
    biomass:["Combustion ou conversion biologique","Chaleur, électricité, transport et industrie","Valorise les déchets et fournit des carburants","Terres, transport, eau et cycle carbone","Dépendance moyenne aux matières","Variable; dépend de la gestion"],
    hydrogen:["Électrolyse avec électricité renouvelable","Industrie, transport et stockage long","Vecteur flexible pour secteurs difficiles","Rendement, coût et infrastructures","Forte dépendance aux renouvelables","Faible avec une production propre"]
  }
};

let lang = localStorage.getItem("renewable-lang") || "ar";
let theme = localStorage.getItem("renewable-theme") || "dark";
const app = document.getElementById("app");

function t(path) {
  return path.split(".").reduce((o,k) => o?.[k], ui[lang]) ?? path;
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.body.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang-flag").textContent = ui[lang].flag;
  document.getElementById("lang-name").textContent = ui[lang].name;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = t(el.dataset.i18n);
    if (typeof value === "string") el.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => el.placeholder = t(el.dataset.i18nPlaceholder));
  document.querySelector(".lang-menu").classList.remove("open");
  renderSourcesMenu();
  renderRoute();
}

function renderSourcesMenu() {
  document.getElementById("sources-menu").innerHTML = sources.map(s =>
    `<a href="#${s.id}" style="--dot:${s.color}"><span style="color:${s.color}">●</span>${t(`sources.${s.id}.name`)}</a>`
  ).join("");
}

function getRoute() {
  return (location.hash.slice(1) || "home").toLowerCase();
}

function homeTemplate() {
  const cards = sources.map(s => `
    <a class="source-card reveal" href="#${s.id}" style="--card-accent:${s.color}">
      <img src="${s.image}" alt="" loading="lazy">
      <div class="source-card-content">
        <small style="color:${s.color}">RENEWABLE / 0${sources.indexOf(s)+1}</small>
        <h3>${t(`sources.${s.id}.name`)}</h3>
        <p>${t(`sources.${s.id}.short`)}</p>
        <span class="card-link">${t("search.open")} <span>↗</span></span>
      </div>
    </a>`).join("");
  return `
  <section class="hero">
    <div class="hero-bg" style="background-image:url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=88')"></div>
    <div class="hero-inner reveal">
      <div class="eyebrow">${t("hero.eyebrow")}</div>
      <h1>${t("hero.title")}</h1>
      <p class="hero-desc">${t("hero.desc")}</p>
      <div class="hero-actions"><a class="btn btn-primary" href="#solar">${t("hero.explore")} <span>→</span></a><a class="btn btn-secondary" href="#compare">${t("hero.compare")}</a></div>
    </div>
    <div class="hero-scroll"><span>SCROLL</span><i>↓</i></div>
  </section>
  <section class="section">
    <div class="section-head reveal"><div><div class="eyebrow">${t("home.sourcesEyebrow")}</div><h2>${t("home.sourcesTitle")}</h2></div><p>${t("home.sourcesDesc")}</p></div>
    <div class="source-grid">${cards}</div>
  </section>
  <div class="stats-strip reveal">
    <div class="stat"><strong>507 GW</strong><span>${t("stats.capacity")}</span></div>
    <div class="stat"><strong>30.3%</strong><span>${t("stats.electric")}</span></div>
    <div class="stat"><strong>IEA · IRENA</strong><span>${t("stats.source")}</span></div>
  </div>
  <section class="section">
    <div class="why-grid">
      <div class="why-image reveal"><img src="https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=1200&q=85" alt="" loading="lazy"></div>
      <div class="reveal"><div class="eyebrow">${t("home.whyEyebrow")}</div><h2 style="font-size:46px;margin:8px 0 28px">${t("home.whyTitle")}</h2>
        <div class="why-list">${t("why").map((item,i)=>`<div class="why-item"><div class="why-icon">${item[2]}</div><div><h3>${item[0]}</h3><p>${item[1]}</p></div></div>`).join("")}</div>
      </div>
    </div>
  </section>
  ${faqTemplate()}`;
}

function sourceTemplate(id) {
  const s = sources.find(x=>x.id===id);
  const d = t(`sourceDetail.${id}`);
  document.documentElement.style.setProperty("--source-accent", s.color);
  document.documentElement.style.setProperty("--source", s.color);
  const aside = sources.map(x=>`<a href="#${x.id}"><span>${t(`sources.${x.id}.name`)}</span><span style="color:${x.color}">↗</span></a>`).join("");
  return `
  <section class="page-hero" style="--source:${s.color}">
    <img src="${s.image}" alt="${t(`sources.${id}.name`)}">
    <div class="page-hero-content reveal"><div class="eyebrow" style="color:#fff">RENEWABLE ENERGY / ${id.toUpperCase()}</div><h1>${t(`sources.${id}.name`)}</h1><p>${t(`sources.${id}.short`)}</p></div>
  </section>
  <section class="section">
    <div class="info-layout">
      <article>
        <div class="content-block reveal"><h2>${t("sourceDetail.intro")}</h2><p>${d[0]}</p></div>
        <div class="diagram reveal" style="--source-accent:${s.color}">
          <div class="diagram-node">${t("sourceDetail.types").split(" ")[0]}</div><div class="diagram-arrow">← →</div><div class="diagram-node">${lang==="ar"?"تحويل":lang==="en"?"Conversion":"Conversion"}</div><div class="diagram-arrow">→</div><div class="diagram-node">${lang==="ar"?"طاقة كهربائية":lang==="en"?"Electricity":"Électricité"}</div>
        </div>
        <div class="content-block reveal"><h2>${t("sourceDetail.types")}</h2><p>${d[1]}</p></div>
        <div class="feature-grid reveal">
          <div class="feature-card"><h3>${t("sourceDetail.uses")}</h3><p>${d[2]}</p></div>
          <div class="feature-card"><h3>${t("sourceDetail.challenges")}</h3><p>${d[3]}</p></div>
        </div>
      </article>
      <aside class="aside-card reveal"><h3>${t("nav.sources")}</h3>${aside}</aside>
    </div>
  </section>`;
}

function compareTemplate() {
  const labels=t("compare.labels");
  const selected=new Set(["solar","wind","hydro"]);
  window.selectedSources=window.selectedSources||selected;
  const chips=sources.map(s=>`<button class="chip ${window.selectedSources.has(s.id)?'active':''}" data-source="${s.id}" style="--chip:${s.color}">● ${t(`sources.${s.id}.name`)}</button>`).join("");
  const rows=[0,1,2,3,4,5].map(row=>`<tr><th>${labels[row+1]}</th>${[...window.selectedSources].map(id=>`<td>${compareData[lang][id][row]}</td>`).join("")}</tr>`).join("");
  const head=[...window.selectedSources].map(id=>`<th>${t(`sources.${id}.name`)}</th>`).join("");
  return `
  <section class="section" style="padding-top:150px">
    <div class="section-head reveal"><div><div class="eyebrow">${t("compare.eyebrow")}</div><h2>${t("compare.title")}</h2></div><p>${t("compare.desc")}</p></div>
    <div class="compare-controls reveal">${chips}</div>
    <div class="compare-table-wrap reveal"><table class="compare-table"><thead><tr><th>${labels[0]}</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>
  </section>`;
}

function benefitsTemplate() {
  return `
  <section class="section" style="padding-top:150px">
    <div class="section-head reveal"><div><div class="eyebrow">${t("benefits.eyebrow")}</div><h2>${t("benefits.title")}</h2></div><p>${t("benefits.desc")}</p></div>
    <div class="benefit-grid">${t("benefits.items").map(x=>`<article class="benefit-card reveal"><span class="num">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join("")}</div>
  </section>`;
}

function futureTemplate() {
  return `
  <section class="section" style="padding-top:150px">
    <div class="section-head reveal"><div><div class="eyebrow">${t("future.eyebrow")}</div><h2>${t("future.title")}</h2></div><p>${t("future.desc")}</p></div>
    <div class="timeline">${t("future.timeline").map(x=>`<article class="timeline-card reveal"><strong>${x[0]}</strong><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join("")}</div>
  </section>
  ${faqTemplate()}`;
}

function faqTemplate() {
  return `<section class="section"><div class="section-head reveal"><div><div class="eyebrow">FAQ</div><h2>${t("faq.title")}</h2></div></div><div class="faq-list">${t("faq.items").map(x=>`<div class="faq-item reveal"><button type="button">${x[0]}<span>+</span></button><p>${x[1]}</p></div>`).join("")}</div></section>`;
}

function renderRoute() {
  const route=getRoute();
  const navRoute=route;
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===navRoute));
  if (route==="home") app.innerHTML=homeTemplate();
  else if (sources.some(s=>s.id===route)) app.innerHTML=sourceTemplate(route);
  else if (route==="compare") app.innerHTML=compareTemplate();
  else if (route==="benefits") app.innerHTML=benefitsTemplate();
  else if (route==="future") app.innerHTML=futureTemplate();
  else app.innerHTML=homeTemplate();
  bindDynamicEvents();
  setupReveal();
  window.scrollTo({top:0,behavior:"smooth"});
}

function bindDynamicEvents() {
  document.querySelectorAll(".faq-item button").forEach(btn=>btn.addEventListener("click",()=>btn.parentElement.classList.toggle("open")));
  document.querySelectorAll(".chip").forEach(chip=>chip.addEventListener("click",()=>{
    const set=window.selectedSources;
    if(set.has(chip.dataset.source)&&set.size>1)set.delete(chip.dataset.source);
    else set.add(chip.dataset.source);
    renderRoute();
  }));
}

function setupReveal() {
  const els=document.querySelectorAll(".reveal");
  if(!("IntersectionObserver" in window)){els.forEach(el=>el.classList.add("visible"));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
  }),{threshold:.12});
  els.forEach(el=>observer.observe(el));
}

document.getElementById("lang-btn").addEventListener("click",e=>{
  e.stopPropagation();document.getElementById("lang-menu").classList.toggle("open");
});
document.querySelectorAll("[data-lang]").forEach(btn=>btn.addEventListener("click",()=>{
  lang=btn.dataset.lang;localStorage.setItem("renewable-lang",lang);applyLanguage();
}));
document.addEventListener("click",()=>document.getElementById("lang-menu").classList.remove("open"));

document.body.classList.toggle("light",theme==="light");
document.getElementById("theme-btn").addEventListener("click",()=>{
  theme=document.body.classList.contains("light")?"dark":"light";
  document.body.classList.toggle("light",theme==="light");
  localStorage.setItem("renewable-theme",theme);
});

document.getElementById("menu-btn").addEventListener("click",()=>document.querySelector(".topbar").classList.toggle("menu-open"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".topbar").classList.remove("menu-open")));

const searchOverlay=document.getElementById("search-overlay");
document.getElementById("search-btn").addEventListener("click",()=>{searchOverlay.classList.add("open");searchOverlay.setAttribute("aria-hidden","false");setTimeout(()=>document.getElementById("search-input").focus(),100)});
document.getElementById("search-close").addEventListener("click",()=>{searchOverlay.classList.remove("open");searchOverlay.setAttribute("aria-hidden","true")});
document.getElementById("search-input").addEventListener("input",e=>{
  const q=e.target.value.trim().toLowerCase();
  const results=[];
  if(q){
    sources.forEach(s=>{
      const name=t(`sources.${s.id}.name`),short=t(`sources.${s.id}.short`);
      if((name+short).toLowerCase().includes(q))results.push(`<a href="#${s.id}"><span>${name}</span><span>↗</span></a>`);
    });
  }
  document.getElementById("search-results").innerHTML=results.join("") || (q?`<span style="color:var(--muted);padding:20px 0">${t("search.empty")}</span>`:"");
});
document.getElementById("search-results").addEventListener("click",()=>searchOverlay.classList.remove("open"));
window.addEventListener("hashchange",renderRoute);
applyLanguage();
