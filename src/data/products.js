const DESIGNS=[
`Hockey Tiger|Hockey Crest|Red Jersey 00|Sports Badge|Hockey Typography|Mountain Lake|Pine Forest|Pink Marble|Abstract Lips|Cartoon Portal|Cinema Night|Black Wolf|Liquid Art|Basketball|Pink Blossom|Anime Portrait|Name Graphic|License Plate|Fitness|Hunting Deer|Country Graphic|Judo|Kyokushin|Boxing|Ice Hockey`,
`Black Flames|Camouflage|Moon Landscape|Racing Stripe|Ocean Waves|Botanical|Skull Geometry|Galaxy|Coffee Art|Tropical Leaves|Red Tiger|Polar Bear|Music Equalizer|Piano Keys|Sunflowers|Graffiti|Pastel Clouds|Samurai|Emerald Dragon|Red Brush Art|Northern Lights|Minimal Line Art|Butterflies|Mountain Map|Hockey Puck`,
`Basketball Texture|Vintage Car|Pink Roses|Koi Fish|Gold Marble|Wolf Moon|Tropical Forest|Royal Crest|Cyan Geometry|Cute Cats|Astronaut|Phoenix|Concrete Art|Neon City|Ocean Whale|Pop Art|Chess Knight|Typography|Forest Waterfall|Sport Number 23|Lightning|Raven|Hibiscus Flowers|Silver Minimal|Martial Arts`,
`Sailboat|Hockey Helmet|Desert|Golden Lion|Frog Pattern|Snowflakes|Pink Watercolor|Motorcycle|Crane Bird|Purple Crystal|Coral Reef|Tiger Stripes|Boxing Gloves|Pastel Rainbow|Forest Deer|Football Crest|Burgundy Roses|Mountain Contour|Military Badge|Anime Eyes|Football Field|Electric Guitar|Abstract Face|Aurora|Hockey Jersey`,
`Ocean Sunset|White Tiger|Carbon Fiber|Lavender Flowers|Drift Car|Mint Marble|Black Snake|Watercolor Birds|Blue Waves|Gold Geometry|Cherry Blossom Night|Gray Wolf|Orange Graffiti|Moss Forest|Space Nebula|Tennis|Boxing Gloves|Surfing|Comic Hero|Compass|Dragon Scale|Pastel Hearts|Black Mountain|Green Football|Ivory Calligraphy`,
`Blue Shark|Formula Racing|Travel Stamps|Black Panther|Green Hockey Jersey|Purple Galaxy|Snow Mountain|Orange Pop Art|Ocean Whale|Pink Floral Marble|Medieval Crest|Anime Sky|Gray Geometry|Red Basketball Jersey|Vintage Map|Golden Eagle|Green Bicycle|City Skyline|Violet Crystal|Minimal Leaf|Orange Koi|Hockey Puck|Pink Clouds|Headphones|Emerald Marble`,
`Racing Number 23|Blue Lion|Japanese Wave|Green Cactus|Purple Butterflies|Orange Fox|Astronaut Helmet|Pink Sakura|Concrete Lines|Red Fire|Snow Leopard|Black Sports Car|Moon Phases|Tropical Parrot|Blue Football|Wine Roses|White Gold Marble|Purple City|Mountain Sunset|Wolf Crest|Blue Coral|Mint Flowers|Samurai Mask|Hockey Sticks|Minimal Face`,
`Ice Arena|Classic Car|Polar Landscape|Green Dragon|Purple Watercolor|Orange Tiger|Black Chess|Turquoise Jellyfish|Wildflowers|Blue Racing Stripes|Royal Crown|Moon Wolf|Pink Anime|Mountain Lake|Red Boxing|Piano|Basketball|Sailboat|Purple Galaxy|Coral Abstract|Forest Deer|Blue Lightning|Black Guitar|Line Art|Red Hockey Jersey`
].flatMap(group=>group.split('|'));
const ALL_DESIGNS=[...DESIGNS,...DESIGNS.map((name,index)=>`${name} ${['Signature','Premium','Classic','Studio'][index%4]}`)];

const PHONE_MODELS=['Apple iPhone 15 Pro Max','Apple iPhone 15 Pro','Apple iPhone 14 Pro Max','Apple iPhone 14','Apple iPhone 13 Pro','Apple iPhone 13','Apple iPhone 12','ASUS Zenfone 10','Honor 90 Pro','HTC U23 Pro','Huawei P60 Pro','Lenovo Legion','LG Velvet','Meizu 20','Nokia X30','Samsung Galaxy S24 Ultra','Samsung Galaxy S23','Sony Xperia 1 V','Xiaomi 14 Pro','Xiaomi 13T Pro','ZTE Axon 40'];
const BRANDS=['Apple','ASUS','Honor','HTC','Huawei','Lenovo','LG','Meizu','Nokia','Samsung','Sony','Xiaomi','ZTE'];
const inferCategory=name=>{
 const n=name.toLowerCase();
 if(/hockey|ice arena|jersey|puck/.test(n))return'Hockey';
 if(/anime/.test(n))return'Anime';
 if(/cartoon|comic|pop art|frog|cute cats/.test(n))return'Cartoons';
 if(/tiger|wolf|bear|deer|lion|shark|panther|fox|snake|parrot|whale|raven|koi|dragon|cats|birds/.test(n))return'Animals';
 if(/basketball|boxing|football|tennis|fitness|judo|kyokushin|martial|racing|car|motorcycle|bicycle|surf|sport/.test(n))return'Sport';
 if(/cinema|astronaut|samurai|phoenix|city/.test(n))return'Movies';
 if(/pink|rose|blossom|butterfl|hearts|lavender|fashion/.test(n))return'Girls';
 if(/forest|mountain|ocean|wave|sunflower|flower|leaves|aurora|desert|coral|landscape|lake|cactus|botanical|cloud|moon|snow|sunset/.test(n))return'Nature';
 if(/black|carbon|camouflage|crest|compass|military|guitar|chess|helmet|eagle/.test(n))return'Men';
 return'Art';
};
const CATEGORY_RU={Hockey:'Хоккей',Nature:'Природа',Girls:'Девушки',Cartoons:'Мультфильмы',Movies:'Фильмы',Animals:'Животные',Art:'Картины',Sport:'Спорт',Anime:'Аниме',Men:'Мужская коллекция'};

export const PRODUCTS=ALL_DESIGNS.map((design,index)=>{const id=index+1;const category=inferCategory(design);const discount=[10,12,15,18,20,22,25][index%7];const price=650;const oldPrice=Math.round(price/(1-discount/100));return{id,title:`${design} case №${String(id).padStart(3,'0')}`,designName:design,price,oldPrice,discount,category,categoryName:CATEGORY_RU[category],material:'Силиконовый чехол',rating:Number((4.6+(index%4)/10).toFixed(1)),reviewsCount:48+((index*17)%260),image:`/products-real/case-${String(id).padStart(3,'0')}.webp`,description:`Designer ${design} case with durable full-color printing.`,specs:{material:'TPU silicone',printType:'UV print 1440 dpi',compatibility:'21 phone models',thickness:'1.2 mm'},colors:['#071f65','#ffffff','#111827'],inStock:true,isPopular:index%3===0,compatibleModels:PHONE_MODELS,compatibleBrands:BRANDS}});
export const CATEGORIES=[{id:'all'},...Object.keys(CATEGORY_RU).map(id=>({id}))];
