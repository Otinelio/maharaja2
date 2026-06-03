export type MenuItem = {
  id: string;
  name: string;
  desc?: string;
  price: number;
  priceAlt?: number; // for veg/non-veg variants
  altLabel?: string;
  veg?: boolean;
  category: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  subtitle?: string;
  group: "food" | "drinks";
  items: MenuItem[];
};

const c = (id: string, label: string, group: "food" | "drinks", items: Omit<MenuItem, "category">[], subtitle?: string): MenuCategory => ({
  id, label, group, subtitle,
  items: items.map(i => ({ ...i, category: id })),
});

export const MENU: MenuCategory[] = [
  c("soupes", "Nos Soupes", "food", [
    { id: "s1", name: "Velouté de lentilles", price: 3000, veg: true },
    { id: "s2", name: "Lemon Coriander Soupe", desc: "Veg ou au poulet", price: 3000, priceAlt: 3500, altLabel: "Poulet" },
    { id: "s3", name: "Soupe Manchow", desc: "Soupe de légumes épicée et relevée", price: 3000, priceAlt: 3500, altLabel: "Poulet" },
  ]),
  c("salades", "Nos Salades", "food", [
    { id: "sa1", name: "Salade d'aubergines", desc: "Aubergines grillées et oignons relevés aux épices indiennes, sauce citronnée", price: 3000, veg: true },
    { id: "sa2", name: "Cobb Salad", desc: "Légumes, œufs, vinaigrette", price: 3000 },
    { id: "sa3", name: "Poulet Tikka Salad", desc: "Salade, laitue, morceaux de poulet tikka, croûtons, sauce César", price: 4000 },
  ]),
  c("entrees-veg", "Entrées Végétariennes", "food", [
    { id: "ev1", name: "Samosa", desc: "Beignets triangulaires fourrés pommes de terre, légumes et épices", price: 3000, veg: true },
    { id: "ev2", name: "Hara Bara Kabab", desc: "Pépites aux épinards et petits pois frits", price: 4000, veg: true },
    { id: "ev3", name: "Dahi ke Sholey", desc: "Beignets de yaourt délicatement épicés enrobés dans du pain et frits", price: 4000, veg: true },
    { id: "ev4", name: "Mix Veg Pakora", desc: "Légumes croustillants et croquants selon la demande", price: 4000, veg: true },
    { id: "ev5", name: "Beetroot Tikki", desc: "Galettes de betteraves, pommes de terre et épices", price: 4000, veg: true },
    { id: "ev6", name: "Paneer Kurkure", desc: "Morceaux de fromage indien hyper croustillants", price: 4500, veg: true },
    { id: "ev7", name: "Kathi Roll (Veg)", desc: "Wrap paratha avec garniture de brochettes grillées", price: 5000, veg: true },
    { id: "ev8", name: "Paneer Tikka", desc: "Fromage indien mariné aux épices, cuit au Tandoor", price: 5500, veg: true },
    { id: "ev9", name: "Paneer Malai Tikka", desc: "Paneer mariné dans sauce épicée et crémeuse", price: 5500, veg: true },
    { id: "ev10", name: "Tandoori Platter (Veg)", desc: "Combinaison d'épices aromatiques et légumes crus fumés", price: 10000, veg: true },
  ], "Nos grillades sont cuites au Tandoor, un four traditionnel indien en terre cuite."),
  c("entrees-nonveg", "Entrées Non-Végétariennes", "food", [
    { id: "en1", name: "Roasted Tangdi", desc: "Pilons de poulet enrobés d'épices, marinés et grillés au Tandoor", price: 4000 },
    { id: "en2", name: "Poulet Tikka", desc: "Tendres morceaux de poulet marinés aux épices, cuits au Tandoor", price: 5500 },
    { id: "en3", name: "Poulet Malai Tikka", desc: "Morceaux de poulet marinés dans sauce crémeuse", price: 5500 },
    { id: "en4", name: "Poulet Lasooni Tikka", desc: "Poulet mariné dans une généreuse quantité d'ail et assaisonnements", price: 5500 },
    { id: "en5", name: "Seekh Kabab", desc: "Agneau émincé finement épicé, ail, oignon, grillé au Tandoor", price: 6000 },
    { id: "en6", name: "Ajwaini Fish Tikka", desc: "Poisson sans arêtes mariné et grillé au yaourt infusé de graines d'ajowan", price: 7000 },
    { id: "en7", name: "Amritsari Machhi", desc: "Poisson à façon de la ville d'Amritsar", price: 7000 },
    { id: "en8", name: "Poulet Tandoori", desc: "Cuisse de poulet entière marinée, cuite au Tandoor", price: 10000 },
    { id: "en9", name: "Tandoori Prawns", desc: "Gambas marinées aux épices, grillées au Tandoor", price: 12000 },
    { id: "en10", name: "Tandoori Platter (Non Veg)", desc: "Combinaison poulet, mouton, poisson, crevettes", price: 12000 },
  ]),
  c("plats-veg", "Plats Végétariens", "food", [
    { id: "pv1", name: "Daal Tadka", desc: "Lentilles épicées finies au ghee et épices", price: 5000, veg: true },
    { id: "pv2", name: "Panchmal Dal Fry", desc: "Mélange de lentilles sautées, oignon, tomates, herbes", price: 5000, veg: true },
    { id: "pv3", name: "Dal Makhana", desc: "Lentilles noires cuites longuement, beurre, crème, épices", price: 5000, veg: true },
    { id: "pv4", name: "Goan Aubergine Curry", desc: "Curry d'aubergines", price: 5000, veg: true },
    { id: "pv5", name: "Rajma / Chole Masala", desc: "Haricots rouges ou pois chiches en sauce", price: 5000, veg: true },
    { id: "pv6", name: "Bhindi Masala", desc: "Gombos cuits aux épices", price: 5000, veg: true },
    { id: "pv7", name: "Aloo Gobi", desc: "Pommes de terre, chou-fleur, épices et herbes", price: 5000, veg: true },
    { id: "pv8", name: "Veg Kadai", desc: "Légumes dans sauce relevée aux épices indiennes fraîchement moulues", price: 6000, veg: true },
    { id: "pv9", name: "Mix Veg", desc: "Chou-fleur, haricots verts, carottes, pois verts", price: 6000, veg: true },
    { id: "pv10", name: "Kaju Curry Masala", desc: "Noix de cajou au ghee, tomates, crème fraîche et épices", price: 6000, veg: true },
    { id: "pv11", name: "Matar Mushroom", desc: "Champignons, pois verts, oignons, tomates, épices", price: 6000, veg: true },
    { id: "pv12", name: "Corn Palak", desc: "Base crémeuse d'épinards et morceaux de maïs", price: 6000, veg: true },
    { id: "pv13", name: "Palak Paneer", desc: "Fromage indien cuit avec épinards, crème et épices", price: 7000, veg: true },
    { id: "pv14", name: "Matar Paneer", desc: "Paneer et pois verts en curry épicé", price: 7000, veg: true },
    { id: "pv15", name: "Paneer Korma", desc: "Fromage indien en sauce amandes, oignons, yaourt, épices", price: 7000, veg: true },
    { id: "pv16", name: "Paneer Butter Masala", desc: "Curry crémeux de paneer, épices, oignons, tomates, beurre", price: 7000, veg: true },
    { id: "pv17", name: "Paneer Makhana", desc: "Fromage indien en sauce tomates, crème fraîche, beurre", price: 7000, veg: true },
    { id: "pv18", name: "Paneer Kadai", desc: "Fromage indien, oignons, poivrons, épices fraîches", price: 7000, veg: true },
    { id: "pv19", name: "Paneer Lababdar", desc: "Paneer en sauce crémeuse légèrement acidulée et sucrée", price: 7500, veg: true },
    { id: "pv20", name: "MAHARAJA Thali Végétarien", desc: "Assortiment légumes, riz, pain indien, dessert inclus", price: 8000, veg: true },
  ]),
  c("viandes-mer", "Viandes & Fruits de Mer", "food", [
    { id: "vm1", name: "Butter Chicken", desc: "Poulet tikka en sauce tomates, crème fraîche, épices", price: 7000 },
    { id: "vm2", name: "Poulet Tikka Masala", desc: "Poulet sauté, graines de moutarde, noix de coco, épices sud-indiennes", price: 7000 },
    { id: "vm3", name: "Poulet Curry", desc: "Poulet au curry, oignons, épices, fenugrec", price: 7000 },
    { id: "vm4", name: "Chicken Lababdar", desc: "Poulet désossé, sauce épaisse tomates, cajou, crème fraîche", price: 7000 },
    { id: "vm5", name: "Palak Chicken", desc: "Poulet cuit aux épinards, oignons, tomates, herbes", price: 7000 },
    { id: "vm6", name: "Chicken Kadai", desc: "Poulet, oignons, poivrons, épices fraîches", price: 7500 },
    { id: "vm7", name: "Goan Style Fish Curry", desc: "Poisson en sauce Goa (noix de coco, tomates, ail, vinaigre)", price: 7500 },
    { id: "vm8", name: "Fish Masala", desc: "Poisson en sauce relevée aux épices", price: 7500 },
    { id: "vm9", name: "Agneau Rogan Josh", desc: "Agneau braisé, oignons, yaourt, épices aromatiques", price: 7500 },
    { id: "vm10", name: "Mutton Rara", desc: "Curry riche aux épices : girofles, poivre noir, cannelle, cardamome", price: 7500 },
    { id: "vm11", name: "Keema Matar", desc: "Viande hachée, oignons, tomates, épices, herbes", price: 7500 },
    { id: "vm12", name: "Agneau Korma", desc: "Agneau en sauce cajou, yaourt, oignons frits, épices", price: 8000 },
    { id: "vm13", name: "Goan Crevettes Curry", desc: "Crevettes en sauce Goa", price: 8500 },
    { id: "vm14", name: "Crevettes Masala", desc: "Crevettes en sauce relevée", price: 8500 },
    { id: "vm15", name: "Goan Gambas Curry", desc: "Gambas en sauce Goa", price: 10000 },
    { id: "vm16", name: "Gambas Masala", desc: "Gambas en sauce relevée", price: 10000 },
    { id: "vm17", name: "MAHARAJA Thali Non Végétarien", desc: "Assortiment légumes et viandes, riz, pain indien, dessert inclus", price: 10000 },
  ]),
  c("riz", "Nos Riz", "food", [
    { id: "r1", name: "Steam Rice", desc: "Riz à la vapeur", price: 2000, veg: true },
    { id: "r2", name: "Jeera Rice", desc: "Riz parfumé au cumin", price: 2500, veg: true },
    { id: "r3", name: "Lemon Rice", desc: "Riz vapeur, moutarde, curcuma, citron", price: 2500, veg: true },
    { id: "r4", name: "Curd Rice", desc: "Riz vapeur, yaourt, moutarde, feuilles de curry", price: 3000, veg: true },
    { id: "r5", name: "Veg Pulao", desc: "Riz sauté aux légumes", price: 3000, veg: true },
    { id: "r6", name: "Daal Risotto", desc: "Risotto aux lentilles", price: 5000, veg: true },
  ]),
  c("biryani", "Nos Biryani", "food", [
    { id: "b1", name: "Veg Biryani", price: 7000, veg: true },
    { id: "b2", name: "Poulet Biryani", price: 8000 },
    { id: "b3", name: "Agneau Biryani", price: 9000 },
    { id: "b4", name: "Crevettes Biryani", price: 10000 },
  ], "Riz Basmati cuisiné avec viande ou légumes, parfumé aux épices, menthe et safran."),
  c("pains", "Pains Faits Maison", "food", [
    { id: "p1", name: "Roti", desc: "Pain indien complet", price: 1000, veg: true },
    { id: "p2", name: "Naan", desc: "Pain indien cuit au Tandoor", price: 2000, veg: true },
    { id: "p3", name: "Zartaar Naan", desc: "Naan aromatisé au Zartaar", price: 2500, veg: true },
    { id: "p4", name: "Garlic Naan", desc: "Pain indien à l'ail", price: 2500, veg: true },
    { id: "p5", name: "Lachha Paratha", desc: "Galette croustillante", price: 2500, veg: true },
    { id: "p6", name: "Stuff Kulcha", desc: "Pain indien aux épices", price: 3000, veg: true },
    { id: "p7", name: "Missi Roti", desc: "Pain fourré aux légumes", price: 3000, veg: true },
    { id: "p8", name: "Cheese Naan", desc: "Pain au fromage, cuit au Tandoor", price: 3000, veg: true },
    { id: "p9", name: "Cheese Garlic Naan", desc: "Pain ail et fromage, Tandoor", price: 3500, veg: true },
    { id: "p10", name: "Keema Naan", desc: "Pain fourré viande hachée d'agneau épicée", price: 4000 },
  ]),
  c("snacks-sud", "Snacks de l'Inde du Sud", "food", [
    { id: "ss1", name: "Idli", desc: "Petite galette de riz vapeur", price: 2000, veg: true },
    { id: "ss2", name: "Tomato Onion Uttapam", desc: "Crêpe épaisse garnie d'oignons et tomates", price: 3000, veg: true },
    { id: "ss3", name: "Ghee Dosa", desc: "Crêpe fine riz et beurre, sambhar, chutney coco", price: 3000, veg: true },
    { id: "ss4", name: "Masala Dosa", desc: "Crêpe fourrée pommes de terre épicées, sambhar, chutney", price: 3500, veg: true },
    { id: "ss5", name: "Rava Dosa", desc: "Crêpe semoule, sambhar, chutney coco", price: 3500, veg: true },
    { id: "ss6", name: "Medu Vada", desc: "Donuts salés haricot mungo, chutney coco, sambhar", price: 3500, veg: true },
    { id: "ss7", name: "Mysore Masala Dosa", desc: "Crêpe très relevée, sambhar, chutney", price: 4000, veg: true },
  ]),
  c("chaats", "Indian Chaats", "food", [
    { id: "ch1", name: "Boondi Raita", desc: "Yaourt, billes croustillantes pois chiche frit", price: 2500, veg: true },
    { id: "ch2", name: "Mango Raita", desc: "Yaourt à la mangue", price: 2500, veg: true },
    { id: "ch3", name: "Veg Raita", desc: "Yaourt concombre et herbes", price: 2500, veg: true },
    { id: "ch4", name: "Papdichaat", desc: "Snack croustillant sucré-salé et yaourt", price: 3000, veg: true },
    { id: "ch5", name: "Aloo Tikki Chaat", desc: "Rösti de pomme de terre croustillants sucré-salé-piquant", price: 3000, veg: true },
    { id: "ch6", name: "Paani Puri", desc: "Snack rond croustillant sucré-salé-piquant", price: 3000, veg: true },
  ], "Petits snacks indiens délicieux et réconfortants — comme des tapas."),
  c("indo-chinese", "Indo-Chinese", "food", [
    { id: "ic1", name: "Fried Rice", desc: "Veg ou Chicken", price: 4000, priceAlt: 5000, altLabel: "Chicken" },
    { id: "ic2", name: "Hakka Noodles", desc: "Nouilles sautées (Veg ou Chicken)", price: 5000, priceAlt: 6000, altLabel: "Chicken" },
    { id: "ic3", name: "Chicken Lollipop", desc: "Drumette marinée frite croustillante", price: 6000 },
    { id: "ic4", name: "Chilli Mushroom", desc: "Champignons, oignons verts, poivrons, sauce soja et chili", price: 5000, veg: true },
    { id: "ic5", name: "Cottage Cheese Chilli", desc: "Dés de fromage indien chilli", price: 6000, veg: true },
    { id: "ic6", name: "Chilli Chicken", desc: "Poulet chilli", price: 7000 },
    { id: "ic7", name: "Chilli Garlic Prawns", desc: "Crevettes, ail, sauce schezwan", price: 8000 },
  ]),
  c("desserts", "Nos Desserts", "food", [
    { id: "d1", name: "Samouli Halva", desc: "Gâteau de semoule", price: 1500, veg: true },
    { id: "d2", name: "Dry Fruit Kulfi", desc: "Glace indienne aux fruits secs", price: 2000, veg: true },
    { id: "d3", name: "Coconut Barfi", desc: "Douceur à la noix de coco", price: 2000, veg: true },
    { id: "d4", name: "Gulab Jamun", desc: "Beignets en sirop de cardamome", price: 2000, veg: true },
    { id: "d5", name: "Vanilla / Chocolate / Strawberry Icecream", desc: "2 boules", price: 2500, veg: true },
    { id: "d6", name: "Fruit Salad", desc: "Fruits frais exotiques, crème fouettée", price: 4000, veg: true },
  ]),
  // Drinks
  c("aperitifs", "Apéritifs", "drinks", [
    { id: "ap1", name: "J&B, Red Label", price: 3000 },
    { id: "ap2", name: "Kir", price: 4000 },
    { id: "ap3", name: "Coupe de Prosecco (Bottega)", price: 4000 },
    { id: "ap4", name: "Martini (Blanco, Rosso, Rose)", price: 4000 },
    { id: "ap5", name: "Ricard", price: 4000 },
    { id: "ap6", name: "Kir Royal", price: 5000 },
    { id: "ap7", name: "Jack Daniels, Chivas Regal, Black Label", price: 5000 },
    { id: "ap8", name: "Gold Label", price: 7500 },
  ]),
  c("shots", "Nos Shots", "drinks", [
    { id: "sh1", name: "Kiss Cool", desc: "Vodka, menthe, Curaçao bleu", price: 3000 },
    { id: "sh2", name: "Orgasme", desc: "Menthe, tequila, crème de whiskey", price: 3000 },
    { id: "sh3", name: "Cervelle de Singe", desc: "Grenadine, crème de whiskey, vodka", price: 3000 },
    { id: "sh4", name: "B-55", desc: "Café, crème de whiskey, absinthe", price: 3000 },
    { id: "sh5", name: "Shot Gun", desc: "Citron, tequila, sel", price: 3000 },
  ]),
  c("cocktails", "Cocktails", "drinks", [
    { id: "co1", name: "Kamasutra", desc: "Soho litchi, liqueur fraise, jus ananas", price: 4000 },
    { id: "co2", name: "Hurricane", desc: "Rhum, pulco vert, passion, orange, grenadine", price: 4000 },
    { id: "co3", name: "Mojito Passion", desc: "Rhum blanc, menthe, citron, passion", price: 4500 },
    { id: "co4", name: "Caïrapinha", desc: "Cachaca, citron vert, sucre canne, soda", price: 5000 },
    { id: "co5", name: "Screwdriver", desc: "Vodka, jus orange", price: 5000 },
    { id: "co6", name: "Long Island", desc: "Rhum, gin, vodka, triple sec, pulco vert, coca", price: 5500 },
    { id: "co7", name: "Mai Tai", desc: "Rhum, triple sec, ananas, citron vert, limonade", price: 5500 },
    { id: "co8", name: "Cuba Libre", desc: "Rhum blanc, coca, citron", price: 5500 },
    { id: "co9", name: "Gin Tonic", desc: "Gin, schweppes, citron vert", price: 5500 },
    { id: "co10", name: "Tequila Sunrise", desc: "Tequila, orange, grenadine", price: 5500 },
    { id: "co11", name: "Green Eyes", desc: "Vodka, curaçao bleu, jus orange", price: 5500 },
    { id: "co12", name: "MAHARAJA (Signature)", desc: "Prosecco Bottega, framboise, pamplemousse, jus exotique", price: 7000 },
  ]),
  c("mocktails", "Mocktails", "drinks", [
    { id: "mo1", name: "Pineapple Sunshine", price: 2500 },
    { id: "mo2", name: "California", price: 2500 },
    { id: "mo3", name: "Bombay Beach", price: 2500 },
    { id: "mo4", name: "Bora Bora", price: 2500 },
    { id: "mo5", name: "Mojito (sans alcool)", price: 3000 },
  ]),
  c("bieres", "Bières", "drinks", [
    { id: "bi1", name: "Djama Pilsner / Lager / 228", price: 1500 },
    { id: "bi2", name: "Eku, Pils, Flag, Awoho, Guinness, Beaufort, Lager", price: 1500 },
    { id: "bi3", name: "Heineken", price: 2000 },
    { id: "bi4", name: "Desperado", price: 3000 },
    { id: "bi5", name: "Corona", price: 3000 },
  ]),
  c("softs", "Boissons Sans Alcool", "drinks", [
    { id: "so1", name: "Chap Limonade / Cola", price: 1000 },
    { id: "so2", name: "Chap Cocktail de fruit", price: 1000 },
    { id: "so3", name: "Djama Panache", price: 1000 },
    { id: "so4", name: "Chap Bitter Lemon", price: 1500 },
    { id: "so5", name: "Coca, Fanta, Sprite", price: 1500 },
    { id: "so6", name: "Coca Zero, Schweppes, Redbull, Malta", price: 2500 },
    { id: "so7", name: "Jus d'orange, ananas, mangue, guava, pastèque", price: 2500 },
  ]),
  c("trad-indiennes", "Boissons Traditionnelles Indiennes", "drinks", [
    { id: "ti1", name: "Butter Milk", price: 1500 },
    { id: "ti2", name: "Lassi nature ou salé", price: 2000 },
    { id: "ti3", name: "Lassi sucré", price: 2000 },
    { id: "ti4", name: "Lassi mangue", price: 2000 },
    { id: "ti5", name: "Lassi rose", price: 2000 },
  ], "Le lassi est une boisson à base de yaourt battu et aromatisé, servi frais."),
  c("eaux", "Eaux Minérales", "drinks", [
    { id: "ea1", name: "Eau plate", price: 1500 },
    { id: "ea2", name: "Eau pétillante", price: 2000 },
  ]),
  c("chaudes", "Boissons Chaudes", "drinks", [
    { id: "bc1", name: "Thé à la menthe fraîche", price: 1500 },
    { id: "bc2", name: "Thé aux épices indiennes", price: 1500 },
    { id: "bc3", name: "Tchai (thé indien épices et lait)", price: 1500 },
    { id: "bc4", name: "Infusion (verveine, camomille, citronnelle)", price: 1500 },
    { id: "bc5", name: "Café / Décaféiné", price: 1500 },
    { id: "bc6", name: "Thé nature / Thé vert", price: 2000 },
    { id: "bc7", name: "Irish Café", desc: "Whisky + café + lait", price: 5000 },
  ]),
  c("gin", "Gin", "drinks", [
    { id: "gi1", name: "Gordon Dry Gin", price: 2000 },
    { id: "gi2", name: "Tanqueray", price: 3000 },
    { id: "gi3", name: "Bottega Gin Bacûr", price: 3000 },
    { id: "gi4", name: "Hendrick's", price: 4500 },
  ]),
  c("whiskey", "Whiskey", "drinks", [
    { id: "wh1", name: "Blenders Pride", price: 1500 },
    { id: "wh2", name: "Royal Stag", price: 1500 },
    { id: "wh3", name: "Jagermeister", price: 2000 },
    { id: "wh4", name: "Talisker", price: 6000 },
    { id: "wh5", name: "Nika", price: 6000 },
    { id: "wh6", name: "Glenfidich 12 Yrs", price: 5000 },
    { id: "wh7", name: "Glenfidich 15 Yrs", price: 7000 },
    { id: "wh8", name: "Glenfidich 18 Yrs", price: 10000 },
    { id: "wh9", name: "Glenlivet 12 Yrs", price: 5000 },
    { id: "wh10", name: "Glenlivet 15 Yrs", price: 7000 },
    { id: "wh11", name: "Glenlivet 18 Yrs", price: 11000 },
    { id: "wh12", name: "Lagavulin", price: 12000 },
  ]),
  c("vins-pichet", "Vin en Pichet (25cl)", "drinks", [
    { id: "vp1", name: "Verre de vin", price: 5000 },
    { id: "vp2", name: "Vin rouge", price: 5000 },
    { id: "vp3", name: "Vin blanc", price: 5000 },
  ]),
  c("vins-rouges", "Vins Rouges (75cl)", "drinks", [
    { id: "vr1", name: "Le Coq Sauvage Merlot", price: 7500 },
    { id: "vr2", name: "Château les Brandeaux 2017", price: 11000 },
    { id: "vr3", name: "Château Lafont Bordeaux 2013", price: 13500 },
    { id: "vr4", name: "Mouton Cadet Bordeaux 2019", price: 27000 },
    { id: "vr5", name: "Château Beausejour Fronsac 2020", price: 28500 },
    { id: "vr6", name: "Lady Laroze St Emilion 2013", price: 60000 },
    { id: "vr7", name: "Château-du-Pape La Fiole du Pape", price: 66000 },
    { id: "vr8", name: "La Sirène de Giscours Margaux 2015", price: 114000 },
  ]),
  c("vins-blancs", "Vins Blancs (75cl)", "drinks", [
    { id: "vb1", name: "La Fiole Côtes du Rhône 2019", price: 15000 },
    { id: "vb2", name: "Saint-Anac Moelleux 2021", price: 17000 },
    { id: "vb3", name: "Bottega Chardonnay", price: 19500 },
    { id: "vb4", name: "Mouton Cadet Blanc Bordeaux 2019", price: 25000 },
    { id: "vb5", name: "Mouton Cadet Graves Blanc", price: 30000 },
  ]),
  c("vins-roses", "Vins Rosés (75cl)", "drinks", [
    { id: "vrs1", name: "La Fiole Côtes du Rhône 2019", price: 15000 },
    { id: "vrs2", name: "Balance Rosé 2021", price: 20000 },
    { id: "vrs3", name: "Mouton Cadet Rosé Bordeaux", price: 27000 },
  ]),
  c("champagnes", "Champagnes (75cl)", "drinks", [
    { id: "cha1", name: "Bottega (Prosecco)", price: 30000 },
    { id: "cha2", name: "Trouillard Brut", price: 60000 },
    { id: "cha3", name: "Trouillard Rosé", price: 65000 },
    { id: "cha4", name: "Laurent Perrier", price: 70000 },
    { id: "cha5", name: "Moët & Chandon", price: 80000 },
    { id: "cha6", name: "Veuve Clicquot", price: 80000 },
    { id: "cha7", name: "Ruinart Brut", price: 90000 },
    { id: "cha8", name: "Ruinart Blanc de Blanc", price: 150000 },
  ]),
  c("bottega", "La Cave Spéciale Bottega — Les Proseccos", "drinks", [
    { id: "bo1", name: "Bottega Sparkling Life", price: 13000 },
    { id: "bo2", name: "Bottega Millesimaio Brut 2021", price: 15000 },
    { id: "bo3", name: "Bottega Cabernet Sauvignon", price: 15000 },
    { id: "bo4", name: "Bottega Chardonnay Trevenezie", price: 15000 },
    { id: "bo5", name: "Bottega Moscato Petalo II", price: 18000 },
    { id: "bo6", name: "Bottega Prosecco D.O.C II Vino Dei Poeti", price: 19000 },
    { id: "bo7", name: "Bottega Prosecco DOC Rosé", price: 20000 },
    { id: "bo8", name: "Accademia D.O.C", price: 23500 },
    { id: "bo9", name: "Bottega Gold / White Gold / Rose Gold", price: 43000 },
    { id: "bo10", name: "Bottega Manzoni Moscato Rose Petalo II", price: 43000 },
  ]),
  c("digestifs", "Digestifs", "drinks", [
    { id: "di1", name: "Jet 27", price: 4500 },
    { id: "di2", name: "Jet 35", price: 4500 },
    { id: "di3", name: "Limoncello Bottega", price: 4500 },
    { id: "di4", name: "Pistachio Bottega", price: 4500 },
    { id: "di5", name: "Melone Bottega", price: 4500 },
    { id: "di6", name: "Hennessy V.S", price: 4500 },
    { id: "di7", name: "Cognac Indien", price: 4500 },
    { id: "di8", name: "Monkey Shoulder", price: 6500 },
  ]),
];

export const ALL_ITEMS: MenuItem[] = MENU.flatMap(c => c.items);
export const FOOD_CATEGORIES = MENU.filter(c => c.group === "food");
export const DRINK_CATEGORIES = MENU.filter(c => c.group === "drinks");

export const FEATURED = [
  { item: ALL_ITEMS.find(i => i.id === "en2")!, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80" },
  { item: ALL_ITEMS.find(i => i.id === "b3")!, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80" },
  { item: ALL_ITEMS.find(i => i.id === "pv16")!, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80" },
];

export const WHATSAPP_NUMBER = "22891910101";
