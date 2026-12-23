/* ═══════════════════════════════════════════════════════════
   Morocco Explorer v3 — content data (EN / FR / AR)
   Every user-facing string is { en, fr, ar }.
   ═══════════════════════════════════════════════════════════ */
(function () {
  const T = (en, fr, ar) => ({ en, fr, ar });
  // x(): an "experience" — a thing to do, tagged with the travel styles it suits
  const x = (styles, en, fr, ar) => ({ s: styles, t: T(en, fr, ar) });

  /* weight: editorial tie-breaker for sorting, never shown to visitors.
     comfort index per month (Jan→Dec), 1 = harsh, 5 = ideal. Editorial estimate. */
  const DESTINATIONS = [
    {
      id: 'marrakech', color: '#B5432C', type: 'imperial', weight: 4.9,
      coords: [31.6295, -7.9811], focus: '8% 45%',
      tags: ['culture', 'traditions', 'food', 'history', 'luxury', 'family'],
      months: [3, 3, 4, 5, 4, 2, 1, 1, 3, 5, 4, 3],
      highs: [18, 20, 23, 25, 29, 33, 37, 37, 33, 28, 22, 19],
      stay: 3, budget: [450, 1100, 3000],
      name: T('Marrakech', 'Marrakech', 'مراكش'),
      tagline: T('The red city that never sleeps', 'La ville rouge qui ne dort jamais', 'المدينة الحمراء التي لا تنام'),
      desc: T(
        'Souks that smell of cumin and cedar, riads hiding gardens behind plain doors, and a main square that turns into an open-air theatre every evening.',
        'Des souks qui sentent le cumin et le cèdre, des riads qui cachent des jardins derrière de simples portes, et une grande place qui se transforme chaque soir en théâtre à ciel ouvert.',
        'أسواق تفوح منها رائحة الكمون والأرز، ورياضات تخبّئ حدائقها خلف أبواب بسيطة، وساحة كبرى تتحول كل مساء إلى مسرح مفتوح.'),
      exps: [
        x(['culture', 'family'], 'Watch Jemaa el-Fna fill up at sunset', 'Voir la place Jemaa el-Fna se remplir au coucher du soleil', 'شاهد ساحة جامع الفنا تمتلئ عند الغروب'),
        x(['culture'], 'Get lost in the souks, then find the Ben Youssef Madrasa', 'Se perdre dans les souks, puis trouver la médersa Ben Youssef', 'تُه في الأسواق ثم اهتدِ إلى مدرسة ابن يوسف'),
        x(['luxury'], 'Spend a long afternoon in a hammam and spa', 'Passer un long après-midi au hammam et au spa', 'اقضِ عصراً طويلاً في الحمام التقليدي والسبا'),
        x(['family', 'culture'], 'Majorelle Garden and the Yves Saint Laurent museum', 'Jardin Majorelle et musée Yves Saint Laurent', 'حديقة ماجوريل ومتحف إيف سان لوران'),
        x(['adventure', 'luxury'], 'Quad or camel ride in the Agafay stone desert', 'Balade en quad ou à dos de chameau dans le désert d’Agafay', 'جولة بالدراجة الرباعية أو الجمل في صحراء أكفاي'),
        x(['family', 'luxury'], 'Horse carriage ride around the old ramparts', 'Tour en calèche le long des remparts', 'جولة بالعربة الخيّالة حول الأسوار القديمة'),
        x(['culture', 'adventure'], 'Cooking class that starts at the spice market', 'Cours de cuisine qui commence au marché aux épices', 'درس طبخ يبدأ من سوق التوابل'),
      ],
      dish: T('Tangia', 'Tangia', 'الطنجية'),
      dishDesc: T('Lamb slow-cooked for hours in a clay jar, a Marrakech speciality.', 'Agneau mijoté des heures dans une jarre en terre, spécialité de Marrakech.', 'لحم ضأن يُطهى ببطء لساعات في جرّة فخارية، تخصص مراكشي.'),
      tip: T('Go to Jemaa el-Fna twice: once at 5 pm for the storytellers, once after dark for the food stalls.', 'Allez deux fois place Jemaa el-Fna : à 17 h pour les conteurs, puis à la nuit tombée pour les stands de cuisine.', 'زر ساحة جامع الفنا مرتين: عند الخامسة مساءً للحلايقية، ثم بعد حلول الظلام لأكشاك الطعام.'),
      near: T('Ourika Valley, Ait Ben Haddou, Essaouira', 'Vallée de l’Ourika, Aït Ben Haddou, Essaouira', 'وادي أوريكا، آيت بن حدو، الصويرة'),
      access: T('Direct flights from most of Europe. Train from Casablanca in about 3 hours.', 'Vols directs depuis la plupart des villes d’Europe. Train depuis Casablanca en 3 h environ.', 'رحلات مباشرة من معظم مدن أوروبا. القطار من الدار البيضاء في نحو 3 ساعات.'),
    },
    {
      id: 'merzouga', color: '#D9731F', type: 'desert', weight: 4.8,
      coords: [31.0802, -4.0126], focus: '94% 60%',
      tags: ['desert', 'adventure', 'hidden', 'luxury', 'traditions'],
      months: [3, 4, 5, 5, 3, 1, 1, 1, 3, 5, 5, 3],
      highs: [18, 21, 25, 29, 33, 38, 41, 40, 35, 29, 23, 18],
      stay: 2, budget: [450, 1100, 2800],
      name: T('Merzouga', 'Merzouga', 'مرزوكة'),
      tagline: T('Dunes as tall as a cathedral', 'Des dunes hautes comme des cathédrales', 'كثبان في علو الكاتدرائيات'),
      desc: T(
        'Erg Chebbi rises out of flat stone plains like a wave of orange sand. Sleep in a desert camp, wake before the sun, and watch the dunes change colour.',
        'L’Erg Chebbi surgit des plaines de pierre comme une vague de sable orange. Dormez dans un camp, levez-vous avant le soleil et regardez les dunes changer de couleur.',
        'يرتفع عرق الشبّي من سهول الحجر المستوية كموجة من الرمل البرتقالي. بِت في مخيم صحراوي، واستيقظ قبل الشمس، وراقب الكثبان وهي تغيّر لونها.'),
      exps: [
        x(['adventure', 'family', 'culture'], 'Camel trek into the dunes for sunset', 'Méharée dans les dunes au coucher du soleil', 'رحلة على الجمال داخل الكثبان عند الغروب'),
        x(['adventure', 'luxury', 'culture'], 'Night in a desert camp with drums and stars', 'Nuit en camp dans le désert, tambours et étoiles', 'ليلة في مخيم صحراوي بين الطبول والنجوم'),
        x(['adventure', 'family'], 'Sandboarding down Erg Chebbi', 'Sandboard sur l’Erg Chebbi', 'التزلج على رمال عرق الشبّي'),
        x(['adventure'], '4x4 loop through nomad villages and dry lakes', 'Circuit en 4x4 entre villages nomades et lacs asséchés', 'جولة بسيارة رباعية الدفع بين قرى الرحّل والبحيرات الجافة'),
        x(['culture'], 'Gnawa music session by the fire', 'Soirée de musique gnaoua autour du feu', 'أمسية موسيقى كناوة قرب النار'),
        x(['luxury'], 'Sunrise from the top of the highest dune', 'Lever du soleil depuis la plus haute dune', 'شروق الشمس من أعلى كثيب'),
      ],
      dish: T('Madfouna', 'Madfouna', 'المدفونة'),
      dishDesc: T('The “Berber pizza” — bread stuffed with meat and onions, baked under the sand.', 'La « pizza berbère » : un pain farci de viande et d’oignons, cuit sous le sable.', '«بيتزا الأمازيغ»: خبز محشو باللحم والبصل يُخبز تحت الرمل.'),
      tip: T('Bring a scarf for the wind and a warm layer: desert nights drop below 10 °C most of the year.', 'Prenez un chèche contre le vent et une couche chaude : les nuits du désert passent sous 10 °C presque toute l’année.', 'خذ وشاحاً للرياح وطبقة دافئة: ليالي الصحراء تنزل تحت 10 درجات معظم أيام السنة.'),
      near: T('Rissani, Khamlia, Todra Gorge', 'Rissani, Khamlia, gorges du Todra', 'الريصاني، خميليا، مضايق تودغى'),
      access: T('A long drive: about 9 hours from Marrakech, 7 from Fès. Most people break it up in Ouarzazate or the Dadès Valley.', 'Longue route : environ 9 h depuis Marrakech, 7 h depuis Fès. On coupe souvent à Ouarzazate ou dans la vallée du Dadès.', 'طريق طويل: نحو 9 ساعات من مراكش و7 من فاس. يقسّمه معظم الناس بوقفة في ورزازات أو وادي دادس.'),
    },
    {
      id: 'chefchaouen', color: '#3F7FD6', type: 'mountain', weight: 4.7,
      coords: [35.1688, -5.2636], focus: '50% 40%',
      tags: ['hidden', 'culture', 'mountains', 'hiking', 'traditions', 'family'],
      months: [2, 2, 3, 5, 5, 4, 3, 3, 5, 5, 3, 2],
      highs: [15, 16, 18, 20, 24, 28, 31, 31, 27, 22, 18, 15],
      stay: 2, budget: [300, 700, 1800],
      name: T('Chefchaouen', 'Chefchaouen', 'شفشاون'),
      tagline: T('A mountain town painted in blue', 'Une ville de montagne peinte en bleu', 'مدينة جبلية مطلية بالأزرق'),
      desc: T(
        'Every wall, stair and doorway is a different shade of blue. Behind the town the Rif mountains start, with waterfalls and trails that few visitors reach.',
        'Chaque mur, chaque escalier, chaque porte a sa nuance de bleu. Derrière la ville commence le Rif, avec cascades et sentiers que peu de visiteurs atteignent.',
        'كل جدار ودرج وباب بدرجة مختلفة من الأزرق. وخلف المدينة تبدأ جبال الريف بشلالاتها ومساراتها التي يندر أن يصل إليها الزوار.'),
      exps: [
        x(['culture', 'family'], 'Walk the blue lanes of the medina at first light', 'Marcher dans les ruelles bleues de la médina à l’aube', 'امشِ في أزقة المدينة الزرقاء مع أول ضوء'),
        x(['adventure', 'family'], 'Hike to the Akchour waterfalls', 'Randonnée vers les cascades d’Akchour', 'امشِ إلى شلالات أقشور'),
        x(['culture', 'luxury'], 'Watch the sunset from the Spanish Mosque viewpoint', 'Regarder le coucher du soleil depuis la mosquée espagnole', 'شاهد الغروب من نقطة المسجد الإسباني'),
        x(['culture'], 'Buy handwoven blankets and goat cheese in Outa el Hammam', 'Acheter couvertures tissées et fromage de chèvre à Outa el Hammam', 'اشترِ أغطية منسوجة يدوياً وجبن الماعز في ساحة وطاء الحمام'),
        x(['adventure'], 'Trek into Talassemtane National Park', 'Trek dans le parc national de Talassemtane', 'رحلة مشي في المنتزه الوطني تلاسمطان'),
        x(['luxury'], 'Breakfast on a roof terrace above the old town', 'Petit-déjeuner sur une terrasse au-dessus de la vieille ville', 'فطور على سطح مطل على المدينة القديمة'),
      ],
      dish: T('Jben with honey', 'Jben au miel', 'الجبن بالعسل'),
      dishDesc: T('Fresh local goat cheese with honey and warm bread, the town’s breakfast.', 'Fromage de chèvre frais au miel et pain chaud, le petit-déjeuner de la ville.', 'جبن الماعز الطازج بالعسل والخبز الساخن، فطور المدينة.'),
      tip: T('Photograph early. Between 8 and 9 am the lanes are empty and the light is soft.', 'Photographiez tôt. Entre 8 h et 9 h, les ruelles sont vides et la lumière douce.', 'صوّر باكراً. بين الثامنة والتاسعة تكون الأزقة فارغة والضوء ناعماً.'),
      near: T('Akchour, Talassemtane, Tétouan, Tangier', 'Akchour, Talassemtane, Tétouan, Tanger', 'أقشور، تلاسمطان، تطوان، طنجة'),
      access: T('By bus or shared taxi from Tangier, Fès or Tétouan. About 3 h 30 from Fès.', 'En bus ou grand taxi depuis Tanger, Fès ou Tétouan. Environ 3 h 30 depuis Fès.', 'بالحافلة أو سيارة الأجرة الكبيرة من طنجة أو فاس أو تطوان. نحو 3 ساعات ونصف من فاس.'),
    },
    {
      id: 'essaouira', color: '#1E93A8', type: 'coast', weight: 4.6,
      coords: [31.5085, -9.7595], focus: '70% 50%',
      tags: ['beaches', 'culture', 'food', 'traditions', 'adventure', 'family'],
      months: [3, 3, 4, 4, 5, 5, 5, 5, 5, 4, 3, 3],
      highs: [18, 18, 19, 20, 21, 23, 24, 24, 24, 23, 21, 19],
      stay: 2, budget: [350, 850, 2200],
      name: T('Essaouira', 'Essaouira', 'الصويرة'),
      tagline: T('Wind, ramparts and grilled sardines', 'Vent, remparts et sardines grillées', 'رياح وأسوار وسردين مشوي'),
      desc: T(
        'A white-and-blue port town with Atlantic wind in its hair. Fishing boats unload at dawn, woodworkers carve thuya in tiny shops, and gnawa music drifts from the medina.',
        'Un port blanc et bleu, les cheveux dans le vent de l’Atlantique. Les barques déchargent à l’aube, les ébénistes sculptent le thuya dans de minuscules échoppes et la musique gnaoua flotte dans la médina.',
        'مدينة ميناء بيضاء وزرقاء تعبث بها رياح الأطلسي. تفرغ القوارب حمولتها عند الفجر، وينحت النجارون خشب العرعار في دكاكين صغيرة، وتنساب موسيقى كناوة من المدينة العتيقة.'),
      exps: [
        x(['culture', 'family'], 'Walk the Skala ramparts above the Atlantic', 'Marcher sur les remparts de la Skala face à l’Atlantique', 'امشِ فوق أسوار السقالة المطلة على الأطلسي'),
        x(['culture', 'luxury'], 'Eat grilled fish chosen at the port stalls', 'Manger du poisson grillé choisi aux étals du port', 'تناول سمكاً مشوياً تختاره من أكشاك الميناء'),
        x(['adventure'], 'Kitesurf or windsurf at the big beach', 'Kitesurf ou windsurf sur la grande plage', 'ركوب الأمواج بالطائرة الورقية أو الشراع على الشاطئ الكبير'),
        x(['family', 'culture'], 'Visit the thuya woodworkers’ workshops', 'Visiter les ateliers des ébénistes du thuya', 'زيارة ورشات نجارة خشب العرعار'),
        x(['family', 'adventure'], 'Horse or camel ride on the beach at Diabat', 'Balade à cheval ou à dos de chameau sur la plage de Diabat', 'ركوب الخيل أو الجمال على شاطئ دياباط'),
        x(['luxury'], 'Argan oil cooperative and a seaside spa evening', 'Coopérative d’huile d’argan et soirée spa en bord de mer', 'تعاونية زيت الأركان وأمسية سبا على البحر'),
      ],
      dish: T('Grilled sardines', 'Sardines grillées', 'السردين المشوي'),
      dishDesc: T('Caught that morning, grilled on charcoal at the port and served with bread and salad.', 'Pêchées le matin, grillées au charbon sur le port et servies avec pain et salade.', 'تُصطاد صباحاً وتُشوى على الفحم في الميناء وتُقدَّم مع الخبز والسلطة.'),
      tip: T('It is windy most days. Bring a light jacket even in summer.', 'Il y a du vent presque tous les jours. Prenez une veste légère même en été.', 'الرياح حاضرة معظم الأيام. خذ سترة خفيفة حتى في الصيف.'),
      near: T('Sidi Kaouki, Diabat, Smimou', 'Sidi Kaouki, Diabat, Smimou', 'سيدي كاوكي، دياباط، سميمو'),
      access: T('About 2h30 by road from Marrakech or Agadir. Buses run all day.', 'Environ 2 h 30 par la route depuis Marrakech ou Agadir. Des bus circulent toute la journée.', 'نحو ساعتين ونصف بالسيارة من مراكش أو أكادير. الحافلات تعمل طوال النهار.'),
    },
    {
      id: 'fes', color: '#1E6B5C', type: 'imperial', weight: 4.8,
      coords: [34.0647, -4.9772], focus: '40% 70%',
      tags: ['history', 'culture', 'traditions', 'food', 'luxury'],
      months: [2, 3, 4, 5, 5, 3, 2, 2, 4, 5, 4, 2],
      highs: [15, 17, 20, 23, 27, 32, 36, 36, 31, 26, 20, 16],
      stay: 2, budget: [350, 850, 2400],
      name: T('Fès', 'Fès', 'فاس'),
      tagline: T('The medieval city that still works', 'La ville médiévale qui fonctionne encore', 'المدينة الوسيطة التي ما زالت تعمل'),
      desc: T(
        'Fès el-Bali is one of the largest car-free urban areas on Earth. Tanners, coppersmiths and weavers still work the way their families did centuries ago.',
        'Fès el-Bali est l’une des plus vastes zones urbaines sans voiture au monde. Tanneurs, dinandiers et tisserands y travaillent comme leurs familles le font depuis des siècles.',
        'فاس البالي من أكبر المناطق الحضرية الخالية من السيارات في العالم. ما زال الدباغون والنحاسون والنساجون يعملون كما كانت عائلاتهم تعمل منذ قرون.'),
      exps: [
        x(['culture'], 'See the Chouara tanneries from a leather-shop terrace', 'Voir les tanneries Chouara depuis la terrasse d’une maroquinerie', 'شاهد دباغة الشوّارة من سطح محل جلود'),
        x(['culture', 'luxury'], 'Visit Al Quaraouiyine and the Bou Inania Madrasa', 'Visiter Al Quaraouiyine et la médersa Bou Inania', 'زر القرويين ومدرسة بوعنانية'),
        x(['culture', 'adventure'], 'Hire a local guide and follow the medina’s back lanes', 'Engager un guide local et suivre les ruelles secondaires de la médina', 'استعن بمرشد محلي واتبع الأزقة الخلفية للمدينة'),
        x(['family', 'culture'], 'Watch the potters at Ain Nokbi make Fassi blue ceramics', 'Voir les potiers d’Aïn Nokbi façonner la céramique bleue de Fès', 'شاهد خزّافي عين النقبي يصنعون الفخار الفاسي الأزرق'),
        x(['luxury'], 'Dinner in a restored palace with Andalusian music', 'Dîner dans un palais restauré en musique andalouse', 'عشاء في قصر مرمَّم على أنغام الموسيقى الأندلسية'),
        x(['culture', 'luxury'], 'Panorama at sunset from the Merenid Tombs', 'Panorama au coucher du soleil depuis les tombeaux mérinides', 'بانوراما الغروب من مقابر المرينيين'),
      ],
      dish: T('Pastilla', 'Pastilla', 'البسطيلة'),
      dishDesc: T('Flaky pastry layered with pigeon or chicken, almonds and cinnamon, sweet and savoury at once.', 'Feuilleté de pigeon ou de poulet, amandes et cannelle, à la fois sucré et salé.', 'عجين مورّق بالحمام أو الدجاج واللوز والقرفة، حلو ومالح في آن واحد.'),
      tip: T('Do not follow strangers who say the tanneries are closed. Hire a guide at your riad instead.', 'Ne suivez pas les inconnus qui disent que les tanneries sont fermées. Demandez plutôt un guide à votre riad.', 'لا تتبع غرباء يقولون إن الدباغة مغلقة. اطلب مرشداً من الرياض الذي تقيم فيه.'),
      near: T('Meknès, Volubilis, Ifrane', 'Meknès, Volubilis, Ifrane', 'مكناس، وليلي، إفران'),
      access: T('Direct flights from Europe, and a direct train to Rabat and Casablanca.', 'Vols directs depuis l’Europe et train direct vers Rabat et Casablanca.', 'رحلات مباشرة من أوروبا، وقطار مباشر نحو الرباط والدار البيضاء.'),
    },
    {
      id: 'toubkal', color: '#6C97C0', type: 'mountain', weight: 4.7,
      coords: [31.0594, -7.9158], focus: '60% 70%',
      tags: ['mountains', 'hiking', 'adventure', 'hidden'],
      months: [1, 1, 2, 3, 4, 5, 5, 5, 5, 4, 2, 1],
      highs: [8, 9, 12, 15, 19, 25, 29, 29, 24, 18, 12, 9],
      stay: 3, budget: [350, 700, 1500],
      name: T('Toubkal', 'Toubkal', 'توبقال'),
      tagline: T('4,167 metres above the Sahara', '4 167 mètres au-dessus du Sahara', '4167 متراً فوق الصحراء'),
      desc: T(
        'North Africa’s highest peak sits just 65 km from Marrakech. Berber villages in walnut valleys lead up to a summit where you can see snow and, on clear days, the edge of the desert.',
        'Le plus haut sommet d’Afrique du Nord est à seulement 65 km de Marrakech. Des villages berbères dans des vallées de noyers mènent à un sommet d’où l’on voit la neige et, par temps clair, la lisière du désert.',
        'أعلى قمة في شمال أفريقيا لا تبعد عن مراكش سوى 65 كلم. قرى أمازيغية في وديان الجوز تقود إلى قمة ترى منها الثلج، وفي الأيام الصافية حافة الصحراء.'),
      exps: [
        x(['adventure'], 'Two-day summit trek with a mountain guide', 'Ascension du sommet en deux jours avec un guide de montagne', 'تسلق القمة في يومين مع مرشد جبلي'),
        x(['family', 'culture'], 'Day walk to the village of Aremd', 'Marche d’une journée jusqu’au village d’Aremd', 'مشي ليوم واحد إلى قرية أرمد'),
        x(['culture', 'luxury'], 'Mint tea and lunch in a Berber family home', 'Thé à la menthe et déjeuner dans une famille berbère', 'شاي بالنعناع وغداء في بيت أمازيغي'),
        x(['adventure'], 'Mule-supported trek to the Toubkal refuge', 'Trek avec mulets jusqu’au refuge du Toubkal', 'رحلة بمرافقة البغال إلى ملجأ توبقال'),
        x(['luxury'], 'Stay in a kasbah lodge with valley views', 'Séjour dans un lodge-kasbah avec vue sur la vallée', 'إقامة في نُزل قصبة تطل على الوادي'),
        x(['adventure', 'family'], 'Winter day: snow walk and a hot tagine in Imlil', 'Journée d’hiver : balade dans la neige et tajine chaud à Imlil', 'يوم شتوي: مشي في الثلج وطاجين ساخن في إمليل'),
      ],
      dish: T('Mountain tagine', 'Tajine de montagne', 'طاجين الجبل'),
      dishDesc: T('Slow-cooked vegetables and chicken or lamb, served with fresh walnuts and bread from the village oven.', 'Légumes et poulet ou agneau mijotés lentement, servis avec noix fraîches et pain du four du village.', 'خضار مع الدجاج أو اللحم تُطهى ببطء، تُقدَّم مع الجوز الطازج وخبز فرن القرية.'),
      tip: T('From November to April the summit needs crampons and an ice axe. Hire a certified guide from Imlil.', 'De novembre à avril, le sommet demande crampons et piolet. Engagez un guide certifié à Imlil.', 'من نوفمبر إلى أبريل تحتاج القمة إلى مسامير جليد وفأس. استأجر مرشداً معتمداً من إمليل.'),
      near: T('Imlil, Ourika Valley, Oukaïmeden', 'Imlil, vallée de l’Ourika, Oukaïmeden', 'إمليل، وادي أوريكا، أوكايمدن'),
      access: T('Drive 1h45 from Marrakech to Imlil, then walk. The trailhead is a village, not a car park.', 'Route de 1 h 45 de Marrakech à Imlil, puis à pied. Le départ est un village, pas un parking.', 'ساعة وخمس وأربعون دقيقة بالسيارة من مراكش إلى إمليل ثم مشياً. نقطة الانطلاق قرية لا موقف سيارات.'),
    },
    {
      id: 'agadir', color: '#12A38D', type: 'coast', weight: 4.5,
      coords: [30.4278, -9.5981], focus: '50% 55%',
      tags: ['beaches', 'family', 'luxury', 'adventure'],
      months: [4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 4, 4],
      highs: [21, 21, 23, 23, 24, 25, 27, 28, 27, 26, 24, 22],
      stay: 3, budget: [400, 1000, 2800],
      name: T('Agadir', 'Agadir', 'أكادير'),
      tagline: T('Sun and surf almost all year', 'Soleil et surf presque toute l’année', 'شمس وأمواج على مدار السنة تقريباً'),
      desc: T(
        'Morocco’s big beach resort, rebuilt after the 1960 earthquake with wide boulevards and a long seafront. Warm in winter, easy with kids, and a short drive from surf villages.',
        'La grande station balnéaire du Maroc, reconstruite après le séisme de 1960, avec de larges avenues et un long front de mer. Douce en hiver, facile avec les enfants, et proche des villages de surf.',
        'المنتجع الشاطئي الكبير في المغرب، أُعيد بناؤه بعد زلزال 1960 بشوارع واسعة وكورنيش طويل. دافئ في الشتاء، سهل مع الأطفال، وقريب من قرى ركوب الأمواج.'),
      exps: [
        x(['family', 'luxury'], 'Beach day on the 10 km seafront promenade', 'Journée plage sur la promenade de 10 km du front de mer', 'يوم على الشاطئ وكورنيش طوله 10 كلم'),
        x(['adventure', 'family'], 'Surf lesson at Taghazout and Anchor Point', 'Cours de surf à Taghazout et Anchor Point', 'درس ركوب الأمواج في تغازوت وأنكور بوينت'),
        x(['family'], 'Crocoparc and the Souss-Massa bird park', 'Crocoparc et parc ornithologique du Souss-Massa', 'كروكوبارك ومنتزه سوس ماسة للطيور'),
        x(['culture'], 'Climb to the Kasbah ruins for the view over the bay', 'Monter aux ruines de la Kasbah pour la vue sur la baie', 'اصعد إلى أطلال القصبة لمشاهدة الخليج'),
        x(['luxury'], 'Thalassotherapy and spa treatment', 'Thalassothérapie et soins de spa', 'علاج بمياه البحر وجلسة سبا'),
        x(['adventure', 'culture'], 'Day trip to Taroudant, the “little Marrakech”', 'Excursion à Taroudant, la « petite Marrakech »', 'رحلة يوم إلى تارودانت «مراكش الصغيرة»'),
      ],
      dish: T('Fish tagine', 'Tajine de poisson', 'طاجين السمك'),
      dishDesc: T('Fresh catch cooked with tomato, peppers and chermoula, the way fishermen eat it.', 'Pêche du jour cuite avec tomates, poivrons et chermoula, comme la mangent les pêcheurs.', 'صيد اليوم مطبوخ بالطماطم والفلفل والشرمولة كما يأكله الصيادون.'),
      tip: T('Surf season runs from October to March. In summer the water is calmer and better for kids.', 'La saison du surf va d’octobre à mars. En été, la mer est plus calme et mieux pour les enfants.', 'موسم ركوب الأمواج من أكتوبر إلى مارس. في الصيف يكون البحر أهدأ وأنسب للأطفال.'),
      near: T('Taghazout, Paradise Valley, Taroudant', 'Taghazout, Paradise Valley, Taroudant', 'تغازوت، وادي الجنة، تارودانت'),
      access: T('Direct flights from most European airports. Three hours by road from Marrakech.', 'Vols directs depuis la plupart des aéroports européens. Trois heures de route depuis Marrakech.', 'رحلات مباشرة من معظم مطارات أوروبا. ثلاث ساعات بالسيارة من مراكش.'),
    },
    {
      id: 'ouarzazate', color: '#A87239', type: 'desert', weight: 4.5,
      coords: [30.9335, -6.9370], focus: '50% 60%',
      tags: ['history', 'adventure', 'desert', 'culture', 'hidden', 'family'],
      months: [3, 4, 5, 5, 4, 2, 1, 1, 3, 5, 4, 3],
      highs: [17, 20, 24, 28, 32, 37, 40, 39, 34, 28, 22, 17],
      stay: 2, budget: [350, 800, 2000],
      name: T('Ouarzazate', 'Ouarzazate', 'ورزازات'),
      tagline: T('Where the desert becomes a film set', 'Là où le désert devient un plateau de cinéma', 'حيث تتحول الصحراء إلى موقع تصوير'),
      desc: T(
        'Mud-brick kasbahs, palm oases and wide empty valleys. Films from Gladiator to Game of Thrones were shot here, and Ait Ben Haddou is a short drive away.',
        'Kasbahs en pisé, oasis de palmiers et grandes vallées vides. Des films de Gladiator à Game of Thrones y ont été tournés, et Aït Ben Haddou est tout proche.',
        'قصبات من الطوب الطيني وواحات نخيل ووديان واسعة خالية. صُوّرت هنا أفلام من «غلادييتور» إلى «لعبة العروش»، وآيت بن حدو على مرمى حجر.'),
      exps: [
        x(['culture', 'family'], 'Explore the fortified village of Ait Ben Haddou', 'Explorer le village fortifié d’Aït Ben Haddou', 'استكشف القصر المحصّن آيت بن حدو'),
        x(['family', 'culture'], 'Atlas Film Studios tour', 'Visite des studios Atlas', 'جولة في استوديوهات أطلس'),
        x(['culture'], 'Taourirt Kasbah and its painted rooms', 'Kasbah de Taourirt et ses salles peintes', 'قصبة تاوريرت وغرفها المزخرفة'),
        x(['adventure'], 'Drive the Dadès Valley and Todra Gorge', 'Route de la vallée du Dadès et des gorges du Todra', 'قيادة عبر وادي دادس ومضايق تودغى'),
        x(['adventure', 'luxury'], 'Hot-air balloon over the Skoura oasis', 'Montgolfière au-dessus de l’oasis de Skoura', 'رحلة بالمنطاد فوق واحة سكورة'),
        x(['luxury', 'culture'], 'Sunset at a palm-grove kasbah hotel in Skoura', 'Coucher de soleil dans un hôtel-kasbah de la palmeraie de Skoura', 'غروب الشمس في فندق قصبة بواحة سكورة'),
      ],
      dish: T('Berber omelette', 'Omelette berbère', 'أومليت أمازيغي'),
      dishDesc: T('Eggs cooked with tomato, onion and spices in a tagine pot, eaten straight from the dish with bread.', 'Œufs cuits avec tomate, oignon et épices dans un plat à tajine, mangés avec du pain.', 'بيض مطبوخ مع الطماطم والبصل والتوابل في طاجين، يؤكل بالخبز مباشرة من الطبق.'),
      tip: T('Cross the Tizi n’Tichka pass in daylight. It is spectacular and the bends are tight.', 'Franchissez le col du Tizi n’Tichka de jour. C’est spectaculaire et les virages sont serrés.', 'اعبر ممر تيزي ن تيشكا في النهار. المنظر خلاب والمنعطفات ضيقة.'),
      near: T('Ait Ben Haddou, Skoura, Dadès, Draa Valley', 'Aït Ben Haddou, Skoura, Dadès, vallée du Drâa', 'آيت بن حدو، سكورة، دادس، وادي درعة'),
      access: T('Four hours by road from Marrakech over the High Atlas. A small airport has flights from Casablanca.', 'Quatre heures de route depuis Marrakech par le Haut Atlas. Un petit aéroport est relié à Casablanca.', 'أربع ساعات بالسيارة من مراكش عبر الأطلس الكبير. مطار صغير برحلات من الدار البيضاء.'),
    },
    {
      id: 'rabat', color: '#8B5FA8', type: 'imperial', weight: 4.4,
      coords: [34.0209, -6.8416], focus: '62% 50%',
      tags: ['history', 'culture', 'family', 'luxury', 'food'],
      months: [3, 3, 4, 5, 5, 5, 4, 4, 5, 5, 4, 3],
      highs: [17, 18, 20, 21, 23, 25, 28, 28, 27, 25, 21, 18],
      stay: 2, budget: [400, 950, 2500],
      name: T('Rabat', 'Rabat', 'الرباط'),
      tagline: T('A capital with room to breathe', 'Une capitale qui respire', 'عاصمة تتنفس'),
      desc: T(
        'Calm for a capital. The Hassan Tower stands unfinished beside a field of columns, the Oudayas Kasbah looks over the river mouth, and the corniche is where the city goes for a walk.',
        'Calme pour une capitale. La tour Hassan se dresse, inachevée, au bord d’un champ de colonnes, la kasbah des Oudayas domine l’embouchure du fleuve et la corniche est le lieu de promenade de la ville.',
        'هادئة بالنسبة لعاصمة. تقف صومعة حسان غير مكتملة بجانب حقل من الأعمدة، وتطل قصبة الأوداية على مصب النهر، والكورنيش هو مكان تنزّه المدينة.'),
      exps: [
        x(['culture', 'family'], 'Hassan Tower and the Mausoleum of Mohammed V', 'Tour Hassan et mausolée Mohammed V', 'صومعة حسان وضريح محمد الخامس'),
        x(['culture', 'family'], 'Kasbah of the Udayas and its blue-and-white lanes', 'Kasbah des Oudayas et ses ruelles bleues et blanches', 'قصبة الأوداية وأزقتها الزرقاء والبيضاء'),
        x(['culture', 'adventure'], 'Chellah, the Roman ruins with storks nesting on top', 'Chellah, ruines romaines où nichent les cigognes', 'شالة: آثار رومانية تعشّش فوقها اللقالق'),
        x(['luxury', 'culture'], 'Mohammed VI Museum of Modern and Contemporary Art', 'Musée Mohammed VI d’art moderne et contemporain', 'متحف محمد السادس للفن الحديث والمعاصر'),
        x(['family'], 'Sunset walk along the Bouregreg waterfront', 'Promenade au coucher du soleil le long du Bouregreg', 'تنزّه عند الغروب على ضفاف أبي رقراق'),
        x(['luxury', 'culture'], 'Dinner at a rooftop restaurant in the Kasbah', 'Dîner dans un restaurant en terrasse dans la Kasbah', 'عشاء في مطعم على سطح بالقصبة'),
      ],
      dish: T('Seffa medfouna', 'Seffa medfouna', 'السفة المدفونة'),
      dishDesc: T('Sweet steamed vermicelli covering chicken and caramelised onions, with cinnamon and sugar.', 'Vermicelle sucré cuit à la vapeur qui couvre poulet et oignons caramélisés, cannelle et sucre.', 'شعرية حلوة مطهوة بالبخار تغطي الدجاج والبصل المكرمل مع القرفة والسكر.'),
      tip: T('The train to Casablanca takes about an hour, so Rabat works as a base for both cities.', 'Le train pour Casablanca prend environ une heure : Rabat est une bonne base pour les deux villes.', 'القطار إلى الدار البيضاء يستغرق نحو ساعة، لذا تصلح الرباط قاعدة للمدينتين.'),
      near: T('Salé, Casablanca, Volubilis, Meknès', 'Salé, Casablanca, Volubilis, Meknès', 'سلا، الدار البيضاء، وليلي، مكناس'),
      access: T('Rabat-Salé airport plus fast trains from Tangier (1h20) and Casablanca (1h).', 'Aéroport Rabat-Salé et trains rapides depuis Tanger (1 h 20) et Casablanca (1 h).', 'مطار الرباط سلا وقطارات سريعة من طنجة (ساعة و20 دقيقة) والدار البيضاء (ساعة).'),
    },
  ];

  /* Casablanca is only an arrival hub (no stay) */
  const HUBS = {
    casablanca: { id: 'casablanca', coords: [33.5731, -7.5898], name: T('Casablanca', 'Casablanca', 'الدار البيضاء') },
  };

  /* Interest filters */
  const INTERESTS = [
    ['culture', T('Culture', 'Culture', 'ثقافة')],
    ['history', T('History', 'Histoire', 'تاريخ')],
    ['traditions', T('Traditions', 'Traditions', 'تقاليد')],
    ['food', T('Food', 'Gastronomie', 'طعام')],
    ['beaches', T('Beaches', 'Plages', 'شواطئ')],
    ['mountains', T('Mountains', 'Montagnes', 'جبال')],
    ['hiking', T('Hiking', 'Randonnée', 'مشي جبلي')],
    ['desert', T('Desert', 'Désert', 'صحراء')],
    ['adventure', T('Adventure', 'Aventure', 'مغامرة')],
    ['hidden', T('Off the beaten track', 'Hors des sentiers', 'خارج المسارات')],
    ['luxury', T('Luxury', 'Luxe', 'فخامة')],
    ['family', T('Family', 'En famille', 'عائلة')],
  ];

  /* Travel quiz: options add points to interest tags */
  const QUIZ = [
    { q: T('Your ideal morning starts with…', 'Votre matin idéal commence par…', 'صباحك المثالي يبدأ بـ…'), o: [
      [T('The call to prayer over the rooftops', 'L’appel à la prière au-dessus des toits', 'الأذان فوق الأسطح'), { culture: 3, history: 2, traditions: 1 }],
      [T('Boots on, climbing a mountain ridge', 'Les chaussures de marche, direction la crête', 'حذاء المشي والصعود إلى قمة جبل'), { mountains: 3, hiking: 3, adventure: 1 }],
      [T('Dunes turning orange at sunrise', 'Les dunes qui deviennent orange au lever du soleil', 'كثبان تتحول إلى البرتقالي عند الشروق'), { desert: 3, adventure: 2 }],
      [T('Coffee on a terrace by the ocean', 'Un café en terrasse face à l’océan', 'قهوة على شرفة مطلة على المحيط'), { beaches: 3, family: 1, luxury: 1 }],
    ] },
    { q: T('What would you bring home?', 'Que rapporteriez-vous ?', 'ماذا ستعود به معك؟'), o: [
      [T('Hand-painted zellige ceramics', 'De la céramique zellige peinte à la main', 'خزفاً مزخرفاً يدوياً بالزليج'), { culture: 3, traditions: 2 }],
      [T('A carpet woven in a mountain village', 'Un tapis tissé dans un village de montagne', 'زربية منسوجة في قرية جبلية'), { hidden: 2, mountains: 2, traditions: 2 }],
      [T('Argan oil and a spa day', 'De l’huile d’argan et une journée de spa', 'زيت أركان ويوماً في السبا'), { luxury: 3, beaches: 1 }],
      [T('A photo of camels on a dune', 'Une photo de chameaux sur une dune', 'صورة جمال فوق كثيب'), { desert: 3, adventure: 1 }],
    ] },
    { q: T('Where would you eat tonight?', 'Où dîneriez-vous ce soir ?', 'أين ستتعشى الليلة؟'), o: [
      [T('Street food stalls under the lights', 'Des stands de cuisine de rue sous les lampes', 'أكشاك طعام الشارع تحت الأضواء'), { food: 3, culture: 2, traditions: 1 }],
      [T('Grilled fish at the harbour', 'Du poisson grillé sur le port', 'سمك مشوي في الميناء'), { beaches: 3, food: 2, hidden: 1 }],
      [T('A tagine at a campfire under the stars', 'Un tajine au feu de camp sous les étoiles', 'طاجين قرب نار المخيم تحت النجوم'), { desert: 3, adventure: 2 }],
      [T('A palace restaurant with live music', 'Un restaurant-palais avec musique live', 'مطعم في قصر مع موسيقى حيّة'), { luxury: 3, history: 2, food: 1 }],
    ] },
    { q: T('Which landscape calls you?', 'Quel paysage vous appelle ?', 'أي منظر طبيعي يناديك؟'), o: [
      [T('Snow-capped Atlas peaks', 'Les sommets enneigés de l’Atlas', 'قمم الأطلس المكسوّة بالثلج'), { mountains: 3, hiking: 2 }],
      [T('Blue and white lanes', 'Des ruelles bleues et blanches', 'أزقة زرقاء وبيضاء'), { hidden: 3, culture: 2 }],
      [T('A wild Atlantic coast', 'Une côte atlantique sauvage', 'ساحل أطلسي بري'), { beaches: 3, adventure: 1 }],
      [T('Mud-brick kasbahs on a river of palms', 'Des kasbahs de pisé au bord d’une rivière de palmiers', 'قصبات طينية على نهر من النخيل'), { history: 3, desert: 1, adventure: 1 }],
    ] },
    { q: T('Your travel pace?', 'Votre rythme de voyage ?', 'إيقاع سفرك؟'), o: [
      [T('Slow: one city, many days', 'Lent : une ville, plusieurs jours', 'بطيء: مدينة واحدة لأيام عدة'), { culture: 2, luxury: 2, food: 1 }],
      [T('Road trip: a new place each night', 'Road trip : un nouvel endroit chaque nuit', 'رحلة برية: مكان جديد كل ليلة'), { adventure: 3, hidden: 2 }],
      [T('Guided heritage circuit', 'Circuit patrimoine avec guide', 'جولة تراثية بصحبة مرشد'), { history: 3, culture: 2 }],
      [T('Easy days with the kids', 'Journées tranquilles avec les enfants', 'أيام هادئة مع الأطفال'), { family: 3, beaches: 2 }],
    ] },
    { q: T('Pick a free afternoon', 'Choisissez un après-midi libre', 'اختر عصراً حراً'), o: [
      [T('Learn to cook a tagine', 'Apprendre à cuisiner un tajine', 'تعلّم طبخ الطاجين'), { food: 3, traditions: 2 }],
      [T('Surf or kitesurf lesson', 'Cours de surf ou de kitesurf', 'درس ركوب الأمواج'), { beaches: 2, adventure: 3 }],
      [T('A long walk with a local guide', 'Une longue marche avec un guide local', 'مشي طويل مع مرشد محلي'), { hiking: 3, hidden: 2, mountains: 1 }],
      [T('A museum and a quiet garden', 'Un musée et un jardin tranquille', 'متحف وحديقة هادئة'), { history: 2, culture: 3, family: 1 }],
    ] },
  ];

  const DISHES = [
    { id: 'tagine', city: 'marrakech', name: T('Tagine', 'Tajine', 'الطاجين'), desc: T('Meat or vegetables slow-cooked in a conical clay pot with preserved lemon, olives or prunes. The pot is the recipe.', 'Viande ou légumes mijotés dans un plat conique en terre avec citron confit, olives ou pruneaux. Le plat fait la recette.', 'لحم أو خضار تُطهى ببطء في إناء فخاري مخروطي مع الليمون المصبّر أو الزيتون أو البرقوق. الإناء هو الوصفة.'), where: T('Everywhere', 'Partout', 'في كل مكان') },
    { id: 'couscous', city: 'fes', name: T('Friday couscous', 'Couscous du vendredi', 'كسكس الجمعة'), desc: T('Steamed semolina with seven vegetables and lamb. Families eat it together after Friday prayer.', 'Semoule à la vapeur, sept légumes et agneau. On le mange en famille après la prière du vendredi.', 'سميد مطهو بالبخار مع سبع خضار ولحم ضأن. تتناوله العائلات معاً بعد صلاة الجمعة.'), where: T('Home kitchens and old-town restaurants', 'Cuisines familiales et restaurants des vieilles villes', 'المطابخ العائلية ومطاعم المدن القديمة') },
    { id: 'pastilla', city: 'fes', name: T('Pastilla', 'Pastilla', 'البسطيلة'), desc: T('A pie of paper-thin pastry with pigeon or chicken, almonds, cinnamon and a dusting of sugar.', 'Une tourte de pâte fine comme du papier au pigeon ou poulet, amandes, cannelle et sucre glace.', 'فطيرة من عجين رقيق كالورق بالحمام أو الدجاج واللوز والقرفة ورشة سكر.'), where: T('Fès, Rabat', 'Fès, Rabat', 'فاس، الرباط') },
    { id: 'harira', city: 'rabat', name: T('Harira', 'Harira', 'الحريرة'), desc: T('Tomato, lentil and chickpea soup that breaks the fast every evening of Ramadan, served with dates.', 'Soupe de tomates, lentilles et pois chiches qui rompt le jeûne chaque soir du ramadan, avec des dattes.', 'حساء الطماطم والعدس والحمص الذي يكسر الصيام كل مساء في رمضان، يُقدَّم مع التمر.'), where: T('Street stalls and homes', 'Stands de rue et maisons', 'الأكشاك والبيوت') },
    { id: 'sardines', city: 'essaouira', name: T('Grilled sardines', 'Sardines grillées', 'السردين المشوي'), desc: T('Picked from the port stalls and grilled on charcoal in front of you.', 'Choisies aux étals du port et grillées au charbon devant vous.', 'تختارها من أكشاك الميناء وتُشوى أمامك على الفحم.'), where: T('Essaouira port, Agadir', 'Port d’Essaouira, Agadir', 'ميناء الصويرة، أكادير') },
    { id: 'tea', city: 'chefchaouen', name: T('Mint tea', 'Thé à la menthe', 'الشاي بالنعناع'), desc: T('Green tea, fresh mint and a lot of sugar, poured from a height. Refusing a glass is rarely polite.', 'Thé vert, menthe fraîche et beaucoup de sucre, versé de haut. Refuser un verre est rarement poli.', 'شاي أخضر ونعناع طازج وكثير من السكر، يُسكب من علو. رفض الكأس نادراً ما يكون لائقاً.'), where: T('Every house, shop and cafe', 'Chaque maison, boutique et café', 'كل بيت ودكان ومقهى') },
  ];

  /* Darija phrases: ar script, latin transliteration, meaning */
  const PHRASES = [
    { ar: 'السلام عليكم', la: 'Salam alaykum', m: T('Hello', 'Bonjour', 'مرحباً (تحية الإسلام)') },
    { ar: 'شكراً بزّاف', la: 'Shukran bzaf', m: T('Thank you very much', 'Merci beaucoup', 'شكراً جزيلاً') },
    { ar: 'بشحال هادا؟', la: 'Bshhal hada?', m: T('How much is this?', 'C’est combien ?', 'بكم هذا؟') },
    { ar: 'غالي بزّاف', la: 'Ghali bzaf', m: T('Too expensive', 'Trop cher', 'غالٍ جداً') },
    { ar: 'لا، شكراً', la: 'La, shukran', m: T('No, thank you', 'Non, merci', 'لا، شكراً') },
    { ar: 'فين كاينة…؟', la: 'Fin kayna…?', m: T('Where is…?', 'Où est… ?', 'أين توجد…؟') },
    { ar: 'بالسلامة', la: 'Bslama', m: T('Goodbye', 'Au revoir', 'مع السلامة') },
    { ar: 'عافاك', la: 'Afak', m: T('Please', 'S’il vous plaît', 'من فضلك') },
    { ar: 'بصحتك', la: 'Bsaha', m: T('Enjoy your meal', 'Bon appétit', 'بالهناء والشفاء') },
    { ar: 'واخّا', la: 'Wakha', m: T('OK, fine', 'D’accord', 'حسناً') },
  ];

  const TIPS = [
    { h: T('Money', 'Argent', 'المال'), p: T('The dirham (MAD) cannot be bought outside Morocco in most places. Withdraw at ATMs on arrival and keep small notes for taxis and tips.', 'Le dirham (MAD) ne s’obtient presque pas hors du Maroc. Retirez aux distributeurs à l’arrivée et gardez de la petite monnaie pour taxis et pourboires.', 'الدرهم (MAD) لا يُباع غالباً خارج المغرب. اسحب من الصرافات عند الوصول واحتفظ بأوراق صغيرة للتاكسي والبقشيش.') },
    { h: T('Getting around', 'Se déplacer', 'التنقل'), p: T('The Al Boraq high-speed train links Tangier, Rabat and Casablanca. Between other cities, CTM buses and grand taxis are the usual choice.', 'Le TGV Al Boraq relie Tanger, Rabat et Casablanca. Entre les autres villes, on prend les bus CTM et les grands taxis.', 'يربط قطار البراق فائق السرعة طنجة والرباط والدار البيضاء. بين باقي المدن تُستعمل حافلات سيتيم وسيارات الأجرة الكبيرة.') },
    { h: T('Bargaining', 'Marchandage', 'المساومة'), p: T('In souks, the first price is a conversation starter. Smile, offer about half, and be ready to walk away politely. Prices are fixed in shops with tags.', 'Dans les souks, le premier prix ouvre la discussion. Souriez, proposez environ la moitié et partez poliment si besoin. Les prix sont fixes dans les boutiques à étiquettes.', 'في الأسواق، السعر الأول بداية للحديث. ابتسم واعرض نحو النصف، وكن مستعداً للانصراف بلطف. الأسعار ثابتة في المحال ذات الملصقات.') },
    { h: T('Dress and manners', 'Tenue et usages', 'اللباس والآداب'), p: T('Dress modestly in medinas and villages: shoulders and knees covered. Ask before photographing people. Use your right hand to eat and to pass things.', 'Habillez-vous sobrement dans les médinas et villages : épaules et genoux couverts. Demandez avant de photographier. Mangez et donnez avec la main droite.', 'البس بحشمة في المدن العتيقة والقرى: الكتفان والركبتان مغطاتان. استأذن قبل تصوير الناس. كُل وناول بيدك اليمنى.') },
    { h: T('Ramadan', 'Ramadan', 'رمضان'), p: T('The dates move about 11 days earlier each year. Days are quiet and many cafes close until sunset, but the evenings are among the best of the year.', 'Les dates avancent d’environ 11 jours chaque année. Les journées sont calmes et beaucoup de cafés ferment jusqu’au coucher du soleil, mais les soirées sont parmi les plus belles de l’année.', 'تتقدم مواعيده نحو 11 يوماً كل سنة. تكون الأيام هادئة وتغلق مقاهٍ كثيرة حتى الغروب، لكن الأمسيات من أجمل ما في السنة.') },
    { h: T('Tipping', 'Pourboires', 'البقشيش'), p: T('Round up taxis, leave 10% in restaurants if service is not included, and tip guides and drivers at the end of the trip.', 'Arrondissez pour les taxis, laissez 10 % au restaurant si le service n’est pas compris et remerciez guides et chauffeurs en fin de séjour.', 'قرّب المبلغ في التاكسي، واترك 10٪ في المطاعم إن لم تكن الخدمة مشمولة، وأعطِ المرشدين والسائقين بقشيشاً في نهاية الرحلة.') },
  ];

  /* Real, sourced figures */
  const STATS = {
    arrivals: [
      { y: 2019, v: 13.0 }, { y: 2023, v: 14.5 }, { y: 2024, v: 17.4 }, { y: 2025, v: 19.8 },
    ],
    growth2025: 14,
    ytd: { y: 2026, v: 18.9, growth: 5 }, // January to November 2026, tourism ministry
    unesco: [
      T('Medina of Fès', 'Médina de Fès', 'مدينة فاس العتيقة'),
      T('Medina of Marrakech', 'Médina de Marrakech', 'مدينة مراكش العتيقة'),
      T('Ksar of Ait Ben Haddou', 'Ksar d’Aït Ben Haddou', 'قصر آيت بن حدو'),
      T('Historic City of Meknès', 'Ville historique de Meknès', 'مدينة مكناس التاريخية'),
      T('Volubilis', 'Volubilis', 'وليلي'),
      T('Medina of Tétouan', 'Médina de Tétouan', 'مدينة تطوان العتيقة'),
      T('Medina of Essaouira', 'Médina d’Essaouira', 'مدينة الصويرة العتيقة'),
      T('Portuguese City of Mazagan', 'Cité portugaise de Mazagan', 'المدينة البرتغالية مازاغان'),
      T('Rabat, modern capital and historic city', 'Rabat, capitale moderne et ville historique', 'الرباط: عاصمة حديثة ومدينة تاريخية'),
    ],
  };

  window.ME_DATA = { DESTINATIONS, HUBS, INTERESTS, QUIZ, DISHES, PHRASES, TIPS, STATS, T };
})();
