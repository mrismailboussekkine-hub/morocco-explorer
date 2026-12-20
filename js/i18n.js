/* ═══════════════════════════════════════════════════════════
   Morocco Explorer v2 — interface text (EN / FR / AR) + helpers
   ═══════════════════════════════════════════════════════════ */
(function () {
  const D = {
    en: {
      'nav.skip': 'Skip to content', 'nav.explore': 'Explore', 'nav.map': 'Map', 'nav.planner': 'Trip planner',
      'nav.quiz': 'Quiz', 'nav.guide': 'Guide', 'nav.numbers': 'Numbers', 'nav.saved': 'Saved', 'nav.menu': 'Menu',

      'hero.title': 'Morocco, one door at a time.',
      'hero.sub': 'Nine places, each with its own colour. Open a door, save what you love, and we will build the route.',
      'hero.cta1': 'Plan a trip', 'hero.cta2': 'Take the quiz', 'hero.doors': 'Destinations', 'hero.open': 'Open this door',

      'explore.title': 'Find your kind of Morocco',
      'explore.sub': 'Choose what you are into and when you are going. The places reorder themselves.',
      'explore.interests': 'What are you into?', 'explore.month': 'When are you going?', 'explore.any': 'Any',
      'explore.reset': 'Clear choices',
      'explore.rAll': 'All {count}',
      'explore.rInt': '{count} for {what}',
      'explore.rMonth': '{count}, best for {month} first',
      'explore.rBoth': '{count} for {what} in {month}, best first',
      'u.day.one': '{n} day', 'u.day.other': '{n} days', 'u.place.one': '{n} place', 'u.place.other': '{n} places',
      'explore.none': 'Nothing matches that combination. Try removing one choice.',
      'explore.matchOf': '{k} of {n} interests',
      'comfort.5': 'Ideal in {m}', 'comfort.4': 'Good in {m}', 'comfort.3': 'Fine in {m}', 'comfort.2': 'Tough in {m}', 'comfort.1': 'Avoid in {m}',
      'type.popular': 'Popular', 'type.hidden': 'Hidden gem', 'type.emerging': 'Emerging',
      'card.save': 'Save {name}', 'card.unsave': 'Remove {name} from saved', 'card.open': 'Open {name}',

      'drawer.close': 'Close', 'drawer.season': 'Best time to go', 'drawer.tempNote': 'Bar height is our comfort score. Numbers are typical daytime highs in °C.',
      'drawer.things': 'Things to do', 'drawer.eat': 'Eat this', 'drawer.tip': 'Local tip', 'drawer.near': 'Nearby',
      'drawer.access': 'Getting there', 'drawer.stay': 'Ideal stay', 'drawer.budget': 'Mid-range budget',
      'drawer.perDay': 'per person, per day', 'drawer.onMap': 'Show on map', 'drawer.planHere': 'Plan a trip here',
      'drawer.save': 'Save', 'drawer.saved': 'Saved',

      'saved.title': 'Saved places', 'saved.empty': 'Nothing saved yet. Tap the heart on any place to keep it here.',
      'saved.plan': 'Plan a trip with these', 'saved.browse': 'Browse places', 'saved.remove': 'Remove',

      'map.title': 'The country at a glance', 'map.sub': 'Every door on the map. Pick two places to see how long the drive is.',
      'map.driveTitle': 'How far is it?', 'map.from': 'From', 'map.to': 'To',
      'map.driveSame': 'Choose two different places.', 'map.driveOut': '{a} to {b}: about {km} km, {time} by road.',
      'map.street': 'Show street map', 'map.streetNote': 'Needs an internet connection', 'map.aria': 'Map of Morocco',
      'map.open': 'Open',
      'map.atlantic': 'Atlantic Ocean', 'map.med': 'Mediterranean Sea', 'map.atlas': 'Atlas Mountains', 'map.sahara': 'Sahara',
      'map.algeria': 'Algeria', 'map.spain': 'Spain', 'map.mauritania': 'Mauritania',

      'plan.title': 'Your route, day by day',
      'plan.sub': 'Change a setting and the trip rebuilds itself: the cities, the order, the drives and a rough budget.',
      'plan.style': 'Travel style', 'plan.days': 'Length of trip', 'plan.month': 'Month', 'plan.arrive': 'Arriving in',
      'plan.budget': 'Budget per day', 'plan.pace': 'Pace', 'plan.loop': 'End where I started', 'plan.useSaved': 'Include my saved places',
      'plan.s.cultural': 'Culture', 'plan.s.cultural.d': 'Medinas, history, crafts',
      'plan.s.adventure': 'Adventure', 'plan.s.adventure.d': 'Dunes, peaks, trails',
      'plan.s.luxury': 'Luxury', 'plan.s.luxury.d': 'Riads, spas, fine dining',
      'plan.s.family': 'Family', 'plan.s.family.d': 'Easy days, kid-friendly',
      'plan.b.0': 'Budget', 'plan.b.1': 'Comfort', 'plan.b.2': 'Luxury',
      'plan.p.0': 'Relaxed', 'plan.p.1': 'Balanced', 'plan.p.2': 'Packed',
      'plan.statKm': '{km} km on the road', 'plan.statH': '{h} of driving',
      'plan.mapAria': 'Route on the map',
      'plan.day': 'Day {n}', 'plan.dayRange': 'Days {a} to {b}', 'plan.dayOne': 'Day {a}',
      'plan.arrival': 'Land in {city}', 'plan.depart': 'Last morning, then fly out from {city}',
      'plan.morning': 'Morning', 'plan.afternoon': 'Afternoon', 'plan.evening': 'Evening', 'plan.dinner': 'Dinner: {dish}',
      'plan.driveTo': 'Drive to {city}', 'plan.driveInfo': '{km} km, about {time}', 'plan.driveFrom': 'From {city}',
      'plan.hub': 'Arrival hub: {city}',
      'plan.budgetTitle': 'Rough budget per person', 'plan.bStay': 'Stays, food and activities', 'plan.bMove': 'Getting between cities',
      'plan.bTotal': 'Total', 'plan.bNote': 'Flights are not included. Estimates in dirhams, with euros for reference.',
      'plan.checkTitle': 'Season check', 'plan.packTitle': 'Pack',
      'plan.w.hot': '{city} is very hot in {month}. Keep outdoor plans for early morning and late afternoon.',
      'plan.w.cold': '{city} is cold in {month}, especially at night.',
      'plan.w.snow': 'Toubkal in {month} means snow and ice. A certified guide, crampons and an ice axe are essential.',
      'plan.w.rain': '{city} is often rainy in {month}. Bring a waterproof layer.',
      'plan.w.ok': 'Every stop is comfortable in {month}.',
      'plan.w.long': 'Longest drive: {a} to {b}, about {time}.',
      'plan.pk.hot': 'Light cotton clothes, a hat and high-SPF sun cream',
      'plan.pk.mild': 'Light layers that work for warm days and cool evenings',
      'plan.pk.cold': 'Warm layers, a fleece and a scarf for evenings and mountains',
      'plan.pk.rain': 'A light waterproof jacket',
      'plan.pk.shoes': 'Comfortable shoes for stone alleys and steps',
      'plan.pk.mod': 'Clothes that cover shoulders and knees for medinas and villages',
      'plan.pk.trek': 'Trekking boots and a headlamp for the mountain and the desert camp',
      'plan.pk.kids': 'Snacks, water and a hat for the kids on long drives',
      'plan.print': 'Print or save as PDF', 'plan.copy': 'Copy link', 'plan.copied': 'Link copied',
      'plan.free': 'Free time: wander, shop or rest.', 'plan.must': 'Must include',
      'plan.l.arrive': 'Arrival', 'plan.l.depart': 'Departure', 'plan.l.drive': 'Drive',
      'quiz.m1': 'Best match', 'quiz.m2': 'Also a strong fit', 'quiz.m3': 'Worth a look',
      'plan.ev0': 'Mint tea and a slow evening walk', 'plan.ev1': 'Dinner at a family-run restaurant', 'plan.ev2': 'Rooftop dinner with a view', 'plan.ev3': 'Street food and an early night',
      'plan.empty': 'Pick a travel style to start.',
      'plan.hours': '{h} h', 'plan.hm': '{h} h {m}', 'plan.mins': '{m} min',
      'plan.unit.mad': 'MAD',

      'quiz.title': 'Which door is yours?', 'quiz.sub': 'Six questions, no wrong answers. You get your top three places.',
      'quiz.qn': 'Question {n} of {total}', 'quiz.result': 'Your top three', 'quiz.match': '{p}% match',
      'quiz.open': 'Open {name}', 'quiz.plan': 'Plan a trip here', 'quiz.retake': 'Start again', 'quiz.back': 'Back',

      'guide.title': 'Before you land', 'guide.sub': 'What to eat, a few words of Darija, and the practical things that save you an awkward moment.',
      'guide.eat': 'What to eat', 'guide.say': 'Say it in Darija', 'guide.know': 'Good to know',
      'guide.copy': 'Copy', 'guide.copied': 'Copied', 'guide.see': 'Try it in {city}', 'guide.whereLabel': 'Where',

      'num.title': 'Morocco in numbers', 'num.sub': 'Real visitor figures, and our own season guide for each place.',
      'num.arrHead': '{v} million visitors in {y}', 'num.arrGrowth': 'That is {p}% more than in 2024.',
      'num.arrNote': '2020 to 2022 are left out because of the pandemic. Source: Morocco’s tourism ministry, reported in January 2026.',
      'num.heatTitle': 'When each place is at its best', 'num.harsh': 'Harsh', 'num.ideal': 'Ideal',
      'num.heatNote': 'Comfort index from typical weather, our own estimate. Check forecasts before you book.',
      'num.unescoHead': '{n} UNESCO World Heritage sites, all cultural',
      'num.unescoNote': 'Source: UNESCO World Heritage Centre.',
      'num.wc': 'Morocco will also co-host the 2030 FIFA World Cup with Spain and Portugal.',
      'num.barLabel': '{v} million in {y}',

      'foot.tag': 'A trip planner for the kingdom, built as a student project.',
      'foot.note': 'Budgets and seasons are estimates. Photos are the project’s own.',
    },

    fr: {
      'nav.skip': 'Aller au contenu', 'nav.explore': 'Explorer', 'nav.map': 'Carte', 'nav.planner': 'Planificateur',
      'nav.quiz': 'Quiz', 'nav.guide': 'Guide', 'nav.numbers': 'Chiffres', 'nav.saved': 'Favoris', 'nav.menu': 'Menu',

      'hero.title': 'Le Maroc, une porte à la fois.',
      'hero.sub': 'Neuf lieux, chacun avec sa couleur. Ouvrez une porte, gardez ce qui vous plaît, et nous construisons l’itinéraire.',
      'hero.cta1': 'Planifier un voyage', 'hero.cta2': 'Faire le quiz', 'hero.doors': 'Destinations', 'hero.open': 'Ouvrir cette porte',

      'explore.title': 'Trouvez votre Maroc',
      'explore.sub': 'Choisissez ce qui vous passionne et quand vous partez. Les lieux se réorganisent tout seuls.',
      'explore.interests': 'Vos envies ?', 'explore.month': 'Quand partez-vous ?', 'explore.any': 'Tous',
      'explore.reset': 'Effacer les choix',
      'explore.rAll': 'Tous : {count}',
      'explore.rInt': '{count} pour {what}',
      'explore.rMonth': '{count}, les meilleurs en {month} d’abord',
      'explore.rBoth': '{count} pour {what} en {month}, les meilleurs d’abord',
      'u.day.one': '{n} jour', 'u.day.other': '{n} jours', 'u.place.one': '{n} lieu', 'u.place.other': '{n} lieux',
      'explore.none': 'Rien ne correspond à cette combinaison. Essayez de retirer un choix.',
      'explore.matchOf': '{k} envies sur {n}',
      'comfort.5': 'Idéal en {m}', 'comfort.4': 'Bien en {m}', 'comfort.3': 'Correct en {m}', 'comfort.2': 'Difficile en {m}', 'comfort.1': 'À éviter en {m}',
      'type.popular': 'Incontournable', 'type.hidden': 'Pépite cachée', 'type.emerging': 'Émergent',
      'card.save': 'Garder {name}', 'card.unsave': 'Retirer {name} des favoris', 'card.open': 'Ouvrir {name}',

      'drawer.close': 'Fermer', 'drawer.season': 'Quand y aller', 'drawer.tempNote': 'La hauteur des barres est notre score de confort. Les chiffres sont les maximales typiques de la journée en °C.',
      'drawer.things': 'À faire', 'drawer.eat': 'À goûter', 'drawer.tip': 'Conseil local', 'drawer.near': 'À proximité',
      'drawer.access': 'Y aller', 'drawer.stay': 'Durée idéale', 'drawer.budget': 'Budget moyen',
      'drawer.perDay': 'par personne et par jour', 'drawer.onMap': 'Voir sur la carte', 'drawer.planHere': 'Planifier un voyage ici',
      'drawer.save': 'Garder', 'drawer.saved': 'Gardé',

      'saved.title': 'Lieux gardés', 'saved.empty': 'Rien pour l’instant. Touchez le cœur sur un lieu pour le garder ici.',
      'saved.plan': 'Planifier un voyage avec ces lieux', 'saved.browse': 'Parcourir les lieux', 'saved.remove': 'Retirer',

      'map.title': 'Le pays en un coup d’œil', 'map.sub': 'Chaque porte sur la carte. Choisissez deux lieux pour voir la durée du trajet.',
      'map.driveTitle': 'C’est à quelle distance ?', 'map.from': 'De', 'map.to': 'À',
      'map.driveSame': 'Choisissez deux lieux différents.', 'map.driveOut': '{a} à {b} : environ {km} km, {time} par la route.',
      'map.street': 'Afficher le plan des rues', 'map.streetNote': 'Nécessite une connexion internet', 'map.aria': 'Carte du Maroc',
      'map.open': 'Ouvrir',
      'map.atlantic': 'Océan Atlantique', 'map.med': 'Mer Méditerranée', 'map.atlas': 'Atlas', 'map.sahara': 'Sahara',
      'map.algeria': 'Algérie', 'map.spain': 'Espagne', 'map.mauritania': 'Mauritanie',

      'plan.title': 'Votre itinéraire, jour après jour',
      'plan.sub': 'Changez un réglage et le voyage se recalcule : les villes, l’ordre, les trajets et un budget approximatif.',
      'plan.style': 'Style de voyage', 'plan.days': 'Durée du séjour', 'plan.month': 'Mois', 'plan.arrive': 'Arrivée à',
      'plan.budget': 'Budget par jour', 'plan.pace': 'Rythme', 'plan.loop': 'Finir là où j’ai commencé', 'plan.useSaved': 'Inclure mes lieux gardés',
      'plan.s.cultural': 'Culture', 'plan.s.cultural.d': 'Médinas, histoire, artisanat',
      'plan.s.adventure': 'Aventure', 'plan.s.adventure.d': 'Dunes, sommets, sentiers',
      'plan.s.luxury': 'Luxe', 'plan.s.luxury.d': 'Riads, spas, belle table',
      'plan.s.family': 'Famille', 'plan.s.family.d': 'Journées faciles, enfants',
      'plan.b.0': 'Économique', 'plan.b.1': 'Confort', 'plan.b.2': 'Luxe',
      'plan.p.0': 'Tranquille', 'plan.p.1': 'Équilibré', 'plan.p.2': 'Intense',
      'plan.statKm': '{km} km de route', 'plan.statH': '{h} de conduite',
      'plan.mapAria': 'Itinéraire sur la carte',
      'plan.day': 'Jour {n}', 'plan.dayRange': 'Jours {a} à {b}', 'plan.dayOne': 'Jour {a}',
      'plan.arrival': 'Arrivée à {city}', 'plan.depart': 'Dernière matinée, puis envol depuis {city}',
      'plan.morning': 'Matin', 'plan.afternoon': 'Après-midi', 'plan.evening': 'Soir', 'plan.dinner': 'Dîner : {dish}',
      'plan.driveTo': 'Route vers {city}', 'plan.driveInfo': '{km} km, environ {time}', 'plan.driveFrom': 'Depuis {city}',
      'plan.hub': 'Point d’arrivée : {city}',
      'plan.budgetTitle': 'Budget approximatif par personne', 'plan.bStay': 'Hébergement, repas et activités', 'plan.bMove': 'Trajets entre les villes',
      'plan.bTotal': 'Total', 'plan.bNote': 'Vols non inclus. Estimations en dirhams, avec les euros à titre indicatif.',
      'plan.checkTitle': 'Vérification de saison', 'plan.packTitle': 'À emporter',
      'plan.w.hot': '{city} est très chaude en {month}. Gardez les activités en plein air pour le petit matin et la fin d’après-midi.',
      'plan.w.cold': '{city} est froide en {month}, surtout la nuit.',
      'plan.w.snow': 'Le Toubkal en {month}, c’est de la neige et de la glace. Un guide certifié, des crampons et un piolet sont indispensables.',
      'plan.w.rain': '{city} est souvent pluvieuse en {month}. Prévoyez un vêtement imperméable.',
      'plan.w.ok': 'Toutes les étapes sont agréables en {month}.',
      'plan.w.long': 'Plus longue route : {a} à {b}, environ {time}.',
      'plan.pk.hot': 'Vêtements légers en coton, chapeau et crème solaire haute protection',
      'plan.pk.mild': 'Couches légères pour les journées chaudes et les soirées fraîches',
      'plan.pk.cold': 'Couches chaudes, polaire et écharpe pour les soirées et la montagne',
      'plan.pk.rain': 'Une veste légère imperméable',
      'plan.pk.shoes': 'Chaussures confortables pour les ruelles de pierre et les marches',
      'plan.pk.mod': 'Vêtements couvrant épaules et genoux pour les médinas et les villages',
      'plan.pk.trek': 'Chaussures de randonnée et lampe frontale pour la montagne et le camp du désert',
      'plan.pk.kids': 'Encas, eau et chapeau pour les enfants pendant les longs trajets',
      'plan.print': 'Imprimer ou enregistrer en PDF', 'plan.copy': 'Copier le lien', 'plan.copied': 'Lien copié',
      'plan.free': 'Temps libre : flâner, faire les boutiques ou se reposer.', 'plan.must': 'À inclure',
      'plan.l.arrive': 'Arrivée', 'plan.l.depart': 'Départ', 'plan.l.drive': 'Route',
      'quiz.m1': 'Meilleure correspondance', 'quiz.m2': 'Très bon choix aussi', 'quiz.m3': 'À regarder',
      'plan.ev0': 'Thé à la menthe et promenade tranquille', 'plan.ev1': 'Dîner dans un restaurant familial', 'plan.ev2': 'Dîner sur un toit avec vue', 'plan.ev3': 'Cuisine de rue puis nuit tranquille',
      'plan.empty': 'Choisissez un style de voyage pour commencer.',
      'plan.hours': '{h} h', 'plan.hm': '{h} h {m}', 'plan.mins': '{m} min',
      'plan.unit.mad': 'MAD',

      'quiz.title': 'Quelle porte est la vôtre ?', 'quiz.sub': 'Six questions, aucune mauvaise réponse. Vous obtenez vos trois meilleurs lieux.',
      'quiz.qn': 'Question {n} sur {total}', 'quiz.result': 'Votre top trois', 'quiz.match': '{p} % de correspondance',
      'quiz.open': 'Ouvrir {name}', 'quiz.plan': 'Planifier un voyage ici', 'quiz.retake': 'Recommencer', 'quiz.back': 'Retour',

      'guide.title': 'Avant d’atterrir', 'guide.sub': 'Quoi manger, quelques mots de darija, et les détails pratiques qui évitent les moments gênants.',
      'guide.eat': 'Quoi manger', 'guide.say': 'Dites-le en darija', 'guide.know': 'Bon à savoir',
      'guide.copy': 'Copier', 'guide.copied': 'Copié', 'guide.see': 'À essayer à {city}', 'guide.whereLabel': 'Où',

      'num.title': 'Le Maroc en chiffres', 'num.sub': 'De vrais chiffres de fréquentation, et notre guide des saisons pour chaque lieu.',
      'num.arrHead': '{v} millions de visiteurs en {y}', 'num.arrGrowth': 'Soit {p} % de plus qu’en 2024.',
      'num.arrNote': '2020 à 2022 sont omises à cause de la pandémie. Source : ministère du Tourisme du Maroc, janvier 2026.',
      'num.heatTitle': 'Quand chaque lieu est au meilleur', 'num.harsh': 'Rude', 'num.ideal': 'Idéal',
      'num.heatNote': 'Indice de confort fondé sur la météo typique, notre propre estimation. Vérifiez les prévisions avant de réserver.',
      'num.unescoHead': '{n} sites du patrimoine mondial de l’UNESCO, tous culturels',
      'num.unescoNote': 'Source : Centre du patrimoine mondial de l’UNESCO.',
      'num.wc': 'Le Maroc coorganisera aussi la Coupe du monde 2030 avec l’Espagne et le Portugal.',
      'num.barLabel': '{v} millions en {y}',

      'foot.tag': 'Un planificateur de voyage pour le royaume, réalisé dans le cadre d’un projet étudiant.',
      'foot.note': 'Budgets et saisons sont des estimations. Les photos sont celles du projet.',
    },

    ar: {
      'nav.skip': 'انتقل إلى المحتوى', 'nav.explore': 'استكشف', 'nav.map': 'الخريطة', 'nav.planner': 'مخطط الرحلة',
      'nav.quiz': 'اختبار', 'nav.guide': 'دليل', 'nav.numbers': 'أرقام', 'nav.saved': 'المحفوظات', 'nav.menu': 'القائمة',

      'hero.title': 'المغرب، باباً بعد باب.',
      'hero.sub': 'تسعة أماكن، لكل منها لونه. افتح باباً، واحفظ ما يعجبك، ونحن نبني لك المسار.',
      'hero.cta1': 'خطّط لرحلتك', 'hero.cta2': 'ابدأ الاختبار', 'hero.doors': 'الوجهات', 'hero.open': 'افتح هذا الباب',

      'explore.title': 'اكتشف مغربك أنت',
      'explore.sub': 'اختر ما تحبه ومتى ستسافر، وستُعيد الأماكن ترتيب نفسها.',
      'explore.interests': 'ماذا تحب؟', 'explore.month': 'متى ستسافر؟', 'explore.any': 'الكل',
      'explore.reset': 'مسح الاختيارات',
      'explore.rAll': 'الكل: {count}',
      'explore.rInt': '{count} حسب اهتمامك: {what}',
      'explore.rMonth': '{count}، الأنسب لشهر {month} أولاً',
      'explore.rBoth': '{count} حسب اهتمامك: {what}، في {month}، الأفضل أولاً',
      'u.day.zero': 'لا أيام', 'u.day.one': 'يوم واحد', 'u.day.two': 'يومان', 'u.day.few': '{n} أيام', 'u.day.many': '{n} يوماً', 'u.day.other': '{n} يوم',
      'u.place.zero': 'لا أماكن', 'u.place.one': 'مكان واحد', 'u.place.two': 'مكانان', 'u.place.few': '{n} أماكن', 'u.place.many': '{n} مكاناً', 'u.place.other': '{n} مكان',
      'explore.none': 'لا شيء يطابق هذا الاختيار. جرّب إزالة أحد الخيارات.',
      'explore.matchOf': '{k} من {n} اهتمامات',
      'comfort.5': 'مثالي في {m}', 'comfort.4': 'جيد في {m}', 'comfort.3': 'مقبول في {m}', 'comfort.2': 'صعب في {m}', 'comfort.1': 'يُفضّل تجنّبه في {m}',
      'type.popular': 'شهير', 'type.hidden': 'جوهرة مخفية', 'type.emerging': 'صاعد',
      'card.save': 'احفظ {name}', 'card.unsave': 'أزل {name} من المحفوظات', 'card.open': 'افتح {name}',

      'drawer.close': 'إغلاق', 'drawer.season': 'أفضل وقت للزيارة', 'drawer.tempNote': 'ارتفاع العمود هو درجة الراحة لدينا. الأرقام هي المعدّلات النموذجية لحرارة النهار بالدرجة المئوية.',
      'drawer.things': 'ماذا تفعل', 'drawer.eat': 'جرّب هذا', 'drawer.tip': 'نصيحة محلية', 'drawer.near': 'قريباً منه',
      'drawer.access': 'كيف تصل', 'drawer.stay': 'مدة الإقامة المثالية', 'drawer.budget': 'ميزانية متوسطة',
      'drawer.perDay': 'للشخص في اليوم', 'drawer.onMap': 'اعرضه على الخريطة', 'drawer.planHere': 'خطّط لرحلة هنا',
      'drawer.save': 'احفظ', 'drawer.saved': 'محفوظ',

      'saved.title': 'الأماكن المحفوظة', 'saved.empty': 'لا شيء محفوظ بعد. اضغط على القلب في أي مكان ليبقى هنا.',
      'saved.plan': 'خطّط لرحلة بهذه الأماكن', 'saved.browse': 'تصفّح الأماكن', 'saved.remove': 'إزالة',

      'map.title': 'البلد في لمحة', 'map.sub': 'كل باب على الخريطة. اختر مكانين لترى مدة الطريق بينهما.',
      'map.driveTitle': 'كم تبعد؟', 'map.from': 'من', 'map.to': 'إلى',
      'map.driveSame': 'اختر مكانين مختلفين.', 'map.driveOut': 'من {a} إلى {b}: نحو {km} كلم، و{time} بالسيارة.',
      'map.street': 'إظهار خريطة الشوارع', 'map.streetNote': 'يحتاج إلى اتصال بالإنترنت', 'map.aria': 'خريطة المغرب',
      'map.open': 'افتح',
      'map.atlantic': 'المحيط الأطلسي', 'map.med': 'البحر الأبيض المتوسط', 'map.atlas': 'جبال الأطلس', 'map.sahara': 'الصحراء',
      'map.algeria': 'الجزائر', 'map.spain': 'إسبانيا', 'map.mauritania': 'موريتانيا',

      'plan.title': 'مسارك، يوماً بيوم',
      'plan.sub': 'غيّر أي خيار وسيُعاد بناء الرحلة فوراً: المدن، والترتيب، والطرق، وميزانية تقريبية.',
      'plan.style': 'أسلوب السفر', 'plan.days': 'مدة الرحلة', 'plan.month': 'الشهر', 'plan.arrive': 'الوصول إلى',
      'plan.budget': 'الميزانية اليومية', 'plan.pace': 'الإيقاع', 'plan.loop': 'أنهي الرحلة حيث بدأتها', 'plan.useSaved': 'أدرج أماكني المحفوظة',
      'plan.s.cultural': 'ثقافة', 'plan.s.cultural.d': 'مدن عتيقة وتاريخ وحِرف',
      'plan.s.adventure': 'مغامرة', 'plan.s.adventure.d': 'كثبان وقمم ومسارات',
      'plan.s.luxury': 'فخامة', 'plan.s.luxury.d': 'رياضات وسبا ومطاعم راقية',
      'plan.s.family': 'عائلة', 'plan.s.family.d': 'أيام سهلة ومناسبة للأطفال',
      'plan.b.0': 'اقتصادية', 'plan.b.1': 'مريحة', 'plan.b.2': 'فاخرة',
      'plan.p.0': 'هادئ', 'plan.p.1': 'متوازن', 'plan.p.2': 'مكثّف',
      'plan.statKm': '{km} كلم على الطريق', 'plan.statH': '{h} من القيادة',
      'plan.mapAria': 'المسار على الخريطة',
      'plan.day': 'اليوم {n}', 'plan.dayRange': 'من اليوم {a} إلى {b}', 'plan.dayOne': 'اليوم {a}',
      'plan.arrival': 'الوصول إلى {city}', 'plan.depart': 'صباح أخير ثم السفر من {city}',
      'plan.morning': 'الصباح', 'plan.afternoon': 'بعد الظهر', 'plan.evening': 'المساء', 'plan.dinner': 'العشاء: {dish}',
      'plan.driveTo': 'الطريق إلى {city}', 'plan.driveInfo': '{km} كلم، نحو {time}', 'plan.driveFrom': 'من {city}',
      'plan.hub': 'نقطة الوصول: {city}',
      'plan.budgetTitle': 'ميزانية تقريبية للشخص', 'plan.bStay': 'الإقامة والطعام والأنشطة', 'plan.bMove': 'التنقل بين المدن',
      'plan.bTotal': 'المجموع', 'plan.bNote': 'لا تشمل تذاكر الطيران. تقديرات بالدرهم مع اليورو للمقارنة.',
      'plan.checkTitle': 'فحص الموسم', 'plan.packTitle': 'ماذا تحزم',
      'plan.w.hot': '{city} شديدة الحرارة في {month}. اجعل الأنشطة الخارجية في الصباح الباكر وآخر العصر.',
      'plan.w.cold': '{city} باردة في {month}، خاصة في الليل.',
      'plan.w.snow': 'توبقال في {month} يعني ثلجاً وجليداً. مرشد معتمد ومسامير جليد وفأس أمور لا غنى عنها.',
      'plan.w.rain': '{city} كثيرة الأمطار في {month}. خذ معك طبقة مضادة للماء.',
      'plan.w.ok': 'كل المحطات مريحة في {month}.',
      'plan.w.long': 'أطول طريق: من {a} إلى {b}، نحو {time}.',
      'plan.pk.hot': 'ملابس قطنية خفيفة وقبعة وواقٍ شمسي عالي الحماية',
      'plan.pk.mild': 'طبقات خفيفة تناسب النهار الدافئ والمساء البارد',
      'plan.pk.cold': 'طبقات دافئة وسترة صوفية ووشاح للمساء والجبال',
      'plan.pk.rain': 'سترة خفيفة مضادة للماء',
      'plan.pk.shoes': 'حذاء مريح للأزقة الحجرية والدرجات',
      'plan.pk.mod': 'ملابس تغطي الكتفين والركبتين للمدن العتيقة والقرى',
      'plan.pk.trek': 'حذاء مشي جبلي ومصباح رأس للجبل ومخيم الصحراء',
      'plan.pk.kids': 'وجبات خفيفة وماء وقبعة للأطفال في الطرق الطويلة',
      'plan.print': 'اطبع أو احفظ كملف PDF', 'plan.copy': 'انسخ الرابط', 'plan.copied': 'تم نسخ الرابط',
      'plan.free': 'وقت حر: تجوّل أو تسوّق أو استرح.', 'plan.must': 'يجب تضمينها',
      'plan.l.arrive': 'الوصول', 'plan.l.depart': 'المغادرة', 'plan.l.drive': 'الطريق',
      'quiz.m1': 'الأنسب لك', 'quiz.m2': 'خيار قوي أيضاً', 'quiz.m3': 'تستحق النظر',
      'plan.ev0': 'شاي بالنعناع وتجوّل هادئ في المساء', 'plan.ev1': 'عشاء في مطعم عائلي', 'plan.ev2': 'عشاء على سطح مع إطلالة', 'plan.ev3': 'طعام الشارع وليلة هادئة',
      'plan.empty': 'اختر أسلوب سفر للبدء.',
      'plan.hours': '{h} س', 'plan.hm': '{h} س و{m} د', 'plan.mins': '{m} د',
      'plan.unit.mad': 'درهم',

      'quiz.title': 'أي باب هو بابك؟', 'quiz.sub': 'ست أسئلة بلا إجابة خاطئة. ستحصل على أفضل ثلاثة أماكن لك.',
      'quiz.qn': 'السؤال {n} من {total}', 'quiz.result': 'أفضل ثلاثة أماكن لك', 'quiz.match': 'تطابق {p}٪',
      'quiz.open': 'افتح {name}', 'quiz.plan': 'خطّط لرحلة هنا', 'quiz.retake': 'ابدأ من جديد', 'quiz.back': 'رجوع',

      'guide.title': 'قبل أن تهبط', 'guide.sub': 'ماذا تأكل، وبعض كلمات الدارجة، وتفاصيل عملية تجنّبك المواقف المحرجة.',
      'guide.eat': 'ماذا تأكل', 'guide.say': 'قلها بالدارجة', 'guide.know': 'جدير بالمعرفة',
      'guide.copy': 'انسخ', 'guide.copied': 'تم النسخ', 'guide.see': 'جرّبه في {city}', 'guide.whereLabel': 'أين',

      'num.title': 'المغرب بالأرقام', 'num.sub': 'أرقام حقيقية عن الزوار، ودليلنا الخاص لمواسم كل مكان.',
      'num.arrHead': '{v} مليون زائر في {y}', 'num.arrGrowth': 'أي بزيادة {p}٪ عن 2024.',
      'num.arrNote': 'استُبعدت السنوات 2020 إلى 2022 بسبب الجائحة. المصدر: وزارة السياحة المغربية، يناير 2026.',
      'num.heatTitle': 'متى يكون كل مكان في أفضل حالاته', 'num.harsh': 'قاسٍ', 'num.ideal': 'مثالي',
      'num.heatNote': 'مؤشر الراحة مبني على الطقس المعتاد، وهو تقدير خاص بنا. راجع التوقعات قبل أن تحجز.',
      'num.unescoHead': '{n} مواقع في قائمة التراث العالمي لليونسكو، كلها ثقافية',
      'num.unescoNote': 'المصدر: مركز التراث العالمي لليونسكو.',
      'num.wc': 'وسيشارك المغرب أيضاً في استضافة كأس العالم 2030 مع إسبانيا والبرتغال.',
      'num.barLabel': '{v} مليون في {y}',

      'foot.tag': 'مخطط رحلات للمملكة، أُنجز كمشروع طلابي.',
      'foot.note': 'الميزانيات والمواسم تقديرات. الصور خاصة بالمشروع.',
    },
  };

  const LOCALES = { en: 'en-GB', fr: 'fr-FR', ar: 'ar-MA' };
  const ME = window.ME = { lang: 'en', D, renderers: [], state: {} };

  ME.t = (key, vars) => {
    let s = (D[ME.lang] && D[ME.lang][key]) ?? D.en[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    return s;
  };
  ME.loc = (o) => (o ? (o[ME.lang] || o.en) : '');
  ME.locale = () => LOCALES[ME.lang];
  ME.num = (n, opts) => new Intl.NumberFormat(ME.locale(), opts).format(n);
  ME.month = (i, style) => new Intl.DateTimeFormat(ME.locale(), { month: style || 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, i, 1)));
  ME.list = (arr) => new Intl.ListFormat(ME.locale(), { style: 'long', type: 'conjunction' }).format(arr);
  ME.time = (hoursFloat) => {
    let m = Math.round(hoursFloat * 60 / 15) * 15;
    const h = Math.floor(m / 60); m = m % 60;
    if (!h) return ME.t('plan.mins', { m });
    if (!m) return ME.t('plan.hours', { h: ME.num(h) });
    return ME.t('plan.hm', { h: ME.num(h), m: ME.num(m) });
  };
  ME.plural = (unit, n) => {
    const cat = new Intl.PluralRules(ME.locale()).select(n);
    const key = 'u.' + unit + '.' + cat;
    const str = (D[ME.lang][key] !== undefined) ? D[ME.lang][key] : D[ME.lang]['u.' + unit + '.other'];
    return str.replace('{n}', ME.num(n));
  };
  ME.on = (fn) => ME.renderers.push(fn);

  ME.apply = () => {
    const root = document.documentElement;
    root.lang = ME.lang;
    root.dir = ME.lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = ME.t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', ME.t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === ME.lang)));
    document.title = ME.lang === 'ar' ? 'مستكشف المغرب' : 'Morocco Explorer';
  };

  ME.setLang = (l, silent) => {
    if (!D[l]) l = 'en';
    ME.lang = l;
    try { localStorage.setItem('me.lang', l); } catch (e) { /* private mode */ }
    ME.apply();
    if (!silent) ME.renderers.forEach((fn) => fn());
  };

  ME.detect = () => {
    let l = null;
    try { l = localStorage.getItem('me.lang'); } catch (e) { /* ignore */ }
    if (!l) {
      const n = (navigator.language || 'en').slice(0, 2).toLowerCase();
      l = D[n] ? n : 'en';
    }
    return l;
  };
})();
