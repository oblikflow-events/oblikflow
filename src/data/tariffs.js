// ===================================================
// ОБЛИК — Tariff Data
// Перенесён из ver40_oblikflow_seo_upgraded_.html
// ===================================================

export const tariffData = {
    mobo: {
        title: 'Мокрый борт',
        titleEn: 'Wet Deck',
        image: '/forclients/oblikflow/assets/images/packs/mobo_bg.JPG',
        forWhom: 'Для компании ребят с горячей кровью и пылким нравом',
        forWhomEn: 'For a crew with fire in their blood and a taste for freedom',
        desc: 'Молодые люди, под эстетичный фуршет и сопровождение девочек танцовщиц в купальниках, под шелест бриза и мурчащий deep-house тащатся на палубе. Потягивают кальян, напитываясь загаром и охлаждающим фреш-баром.',
        descEn: 'A full deck. An aesthetic spread. Go-Go dancers in swimwear. The breeze, deep-house bass and a cooling fresh bar. This is what a real yacht party feels like.',
        included: [
            {name: 'Еда', items: ['Тарталетки с тигровой креветкой и творожным сыром', 'Тарталетки с пасторами из индейки, соусом из шпината и тертым пармезаном', 'Брускетты с кремом из козьего сыра, печеным перцем и соусом из шпината', 'Брускетты с паштетом из куриной печени и вареньем из сосновых шишек', 'Канапе с тартаром из говядины', 'Канапе с форелью, огурцом и творожным сыром', 'Мини эклеры с риетом из копчёной форели и соусом тобико', 'Мини эклеры с ростбифом и соусом Вителло Тоннато', 'Салат с бататом и голубым сыром', 'Салат с курицей в медово-горчичной заправке', 'Морковный десерт со сливочным кремом']},
            {name: 'Бар', items: ['Грейпфрут-Розовый перец спритц', 'Бурбон кукуруза миндаль', 'Цветочный френч', 'Мартини просекко']},
            {name: 'DJ: Deep-house / House / Summer vibe'},
            {name: 'Гоу-гоу танцовщицы'},
            {name: 'Аренда яхты'}
        ],
        includedEn: [
            {name: 'Food', items: ['Tartlets with tiger prawn and cream cheese', 'Tartlets with turkey pastrami, spinach sauce and parmesan', 'Bruschetta with goat cheese cream, roasted pepper and spinach', 'Bruschetta with chicken liver pâté and pine cone jam', 'Canapé with beef tartare', 'Canapé with trout, cucumber and cream cheese', 'Mini eclairs with smoked trout rillette and tobiko', 'Mini eclairs with roast beef and Vitello Tonnato', 'Sweet potato and blue cheese salad', 'Chicken salad in honey-mustard dressing', 'Carrot dessert with cream']},
            {name: 'Bar', items: ['Grapefruit & pink pepper spritz', 'Bourbon corn almond', 'Floral French', 'Martini prosecco']},
            {name: 'DJ: Deep-house / House / Summer vibe'},
            {name: 'Go-Go dancers'},
            {name: 'Yacht rental'}
        ],
        minGuests: 2, minHours: 2,
        prices: {
            2: {2:130500, 4:139000, 6:147500, 8:156000, 10:164500},
            3: {2:185500, 4:212600, 6:202500, 8:211000, 10:219500},
            4: {2:249800, 4:267600, 6:285400, 8:303200, 10:321000},
            5: {2:304800, 4:322600, 6:340400, 8:358200, 10:376000},
            6: {2:359800, 4:377600, 6:395400, 8:413200, 10:431000},
            7: {2:429900, 4:462800, 6:495700, 8:528600, 10:561500},
            8: {2:484900, 4:517800, 6:550700, 8:583600, 10:616500},
            9: {2:539900, 4:572800, 6:605700, 8:638600, 10:671500},
            10:{2:594900, 4:627800, 6:660700, 8:693600, 10:726500}
        },
        options: [
            {id:'kalyan',   name:'Кальян',             nameEn:'Hookah',            price:8000,  hasCounter:true,  perHour:true},
            {id:'gogo',     name:'Гоу-гоу танцовщицы', nameEn:'Go-Go dancers',     price:5000,  hasCounter:true,  perHour:true},
            {id:'gidro',    name:'Гидроциклы',          nameEn:'Jet skis',          price:18000, hasCounter:true,  perHour:true},
            {id:'sibob',    name:'Сибоб',               nameEn:'SeaBob',            price:17000, hasCounter:true,  perHour:true},
            {id:'sap',      name:'Сап-доски',           nameEn:'SUP boards',        price:1500,  hasCounter:true,  perHour:true},
            {id:'flyboard', name:'Флайборд (20 мин)',   nameEn:'Flyboard (20 min)', price:10000, hasCounter:true,  perHour:false, unit:'полёт', unitEn:'flight'},
            {id:'massage',  name:'Массаж',              nameEn:'Massage',           price:4000,  hasCounter:true,  perHour:false},
            {id:'photo',    name:'Фотограф',            nameEn:'Photographer',      price:4000,  hasCounter:false, perHour:true},
            {id:'video',    name:'Видеограф',           nameEn:'Videographer',      price:6000,  hasCounter:false, perHour:true},
            {id:'flowers',  name:'Доставка цветов',     nameEn:'Flower delivery',   price:3000,  hasCounter:true,  perHour:false}
        ]
    },
    dmp: {
        title: 'Дети маминых подруг',
        titleEn: 'Party on Board',
        video: '/forclients/oblikflow/assets/videos/dmp_bg.mp4',
        forWhom: 'Собрать друзей на пену в открытом море',
        forWhomEn: 'Gather your crew for a foam party in the open sea',
        desc: 'Заряжаем судна досками, музыкой, едой и напитками. Уходим от берега. Якорим в круг хоть 10 яхт и устроим пенную вечеринку рассекая на гидроциклах и флайбордах.',
        descEn: 'We load up the boats with boards, music, food and drinks. Head out from shore. Drop anchor — up to 10 yachts in a circle — and throw a foam party with jet skis and flyboards.',
        included: [
            {name: 'Еда', items: ['Канапе с сыром Бри и лимонным джемом', 'Канапе с оливками, сыром чеддер и томатами Черри', 'Канапе с грушей и горгонзолой', 'Тарталетки с хумусом, козьим сыром и соусом из петрушки', 'Бриошь с хумусом, козьим сыром и вялеными томатами', 'Бриошь с тунцом и битым огурцом', 'Бриошь с пасторами из индейки']},
            {name: 'Фреш-бар', items: ['Охлажденные напитки', 'Фруктовые микс-дринки']},
            {name: 'DJ: Deep-house / House / Summer vibe'},
            {name: '2 гидроцикла'},
            {name: 'Аренда яхты'}
        ],
        includedEn: [
            {name: 'Food', items: ['Canapé with Brie and lemon jam', 'Canapé with olives, cheddar and cherry tomatoes', 'Canapé with pear and gorgonzola', 'Tartlets with hummus, goat cheese and parsley', 'Brioche with hummus, goat cheese and sun-dried tomatoes', 'Brioche with tuna and smashed cucumber', 'Brioche with turkey pastrami']},
            {name: 'Fresh bar', items: ['Chilled beverages', 'Fruit mix drinks']},
            {name: 'DJ: Deep-house / House / Summer vibe'},
            {name: '2 jet skis'},
            {name: 'Yacht rental'}
        ],
        minGuests: 4, minHours: 2,
        prices: {
            2: {2:86300,  4:107600, 6:128900, 8:150200, 10:171500},
            3: {2:104300, 4:146200, 6:146900, 8:168200, 10:189500},
            4: {2:132600, 4:164200, 6:195800, 8:227400, 10:259000},
            5: {2:150600, 4:182200, 6:213800, 8:245400, 10:277000},
            6: {2:168600, 4:200200, 6:231800, 8:263400, 10:295000},
            7: {2:199600, 4:244200, 6:288800, 8:333400, 10:378000},
            8: {2:217600, 4:262200, 6:306800, 8:351400, 10:396000},
            9: {2:235600, 4:280200, 6:324800, 8:369400, 10:414000},
            10:{2:253600, 4:298200, 6:342800, 8:387400, 10:432000}
        },
        options: [
            {id:'kalyan',   name:'Кальян',             nameEn:'Hookah',            price:8000,  hasCounter:true,  perHour:true},
            {id:'gogo',     name:'Гоу-гоу танцовщицы', nameEn:'Go-Go dancers',     price:5000,  hasCounter:true,  perHour:true},
            {id:'gidro',    name:'Гидроциклы',          nameEn:'Jet skis',          price:18000, hasCounter:true,  perHour:true},
            {id:'sibob',    name:'Сибоб',               nameEn:'SeaBob',            price:17000, hasCounter:true,  perHour:true},
            {id:'sap',      name:'Сап-доски',           nameEn:'SUP boards',        price:1500,  hasCounter:true,  perHour:true},
            {id:'flyboard', name:'Флайборд (20 мин)',   nameEn:'Flyboard (20 min)', price:10000, hasCounter:true,  perHour:false, unit:'полёт', unitEn:'flight'},
            {id:'massage',  name:'Массаж',              nameEn:'Massage',           price:4000,  hasCounter:true,  perHour:false},
            {id:'photo',    name:'Фотограф',            nameEn:'Photographer',      price:4000,  hasCounter:false, perHour:true},
            {id:'video',    name:'Видеограф',           nameEn:'Videographer',      price:6000,  hasCounter:false, perHour:true},
            {id:'flowers',  name:'Доставка цветов',     nameEn:'Flower delivery',   price:3000,  hasCounter:true,  perHour:false}
        ]
    },
    spt: {
        title: 'Приват',
        titleEn: 'Private',
        image: '/forclients/oblikflow/assets/images/packs/quick_img_d2ab6821-00a.png',
        forWhom: 'Романтическим парам',
        forWhomEn: 'For romantic couples and intimate gatherings',
        desc: 'Изысканный ужин, плавно скользящий от заката в сумерки. Живой звук саксофона окутывает снаружи, а выдержанная элитка изнутри.',
        descEn: 'An elegant dinner drifting from sunset into dusk. The live sound of a saxophone wraps around you, while a fine aged wine warms from within.',
        included: [
            {name: 'Еда', items: ['Овощное сезонное ассорти', 'Брускетта с пасторами из говядины и соусом чили', 'Итальянские сыры: пармезан, чеддер, дорблю, камамбер', 'Мясное ассорти: чоризо, прошутто, пастрами из индейки', 'Стейк-салат с беби картофелем и зеленой фасолью', 'Нисуаз', 'Салат с консервированным тунцом', 'Жареный сыр с ягодным соусом', 'Жареный батат с соусом из печеных овощей', 'Говядина на гриле с овощным рагу и соусом Бер Блан', 'Палтус с булгуром, чоризо и вялеными томатами', 'Чиабатта классическая и ржаная', 'Фруктовое сезонное ассорти']},
            {name: 'Бар', items: ['Бутылочка вина', 'Локал негрони', 'Жасминовый беллини']},
            {name: 'Живая музыка', items: ['Скрипка или саксофон']},
            {name: 'Аренда яхты'}
        ],
        includedEn: [
            {name: 'Food', items: ['Seasonal vegetable platter', 'Bruschetta with beef pastrami and chili', 'Italian cheeses: parmesan, cheddar, dorblu, camembert', 'Charcuterie: chorizo, prosciutto, turkey pastrami', 'Steak salad with baby potatoes and green beans', 'Niçoise salad', 'Tuna salad', 'Fried cheese with berry sauce', 'Baked sweet potato with roasted vegetable sauce', 'Grilled beef with vegetable ragout and Beurre Blanc', 'Halibut with bulgur, chorizo and sun-dried tomatoes', 'Classic and rye ciabatta', 'Seasonal fruit platter']},
            {name: 'Bar', items: ['A bottle of wine', 'Local Negroni', 'Jasmine Bellini']},
            {name: 'Live music', items: ['Violin or saxophone']},
            {name: 'Yacht rental'}
        ],
        maxGuests: 4, minGuests: 2, guestStep: 2, minHours: 2,
        prices: {
            2: {2:63000,  4:78000,  6:93000,  8:108000, 10:123000},
            3: {2:87000,  4:136400, 6:117000, 8:132000, 10:147000},
            4: {2:128200, 4:160400, 6:192600, 8:224800, 10:257000},
            5: {2:152200, 4:184400, 6:216600, 8:248800, 10:281000},
            6: {2:176200, 4:208400, 6:240600, 8:272800, 10:305000},
            7: {2:186600, 4:205200, 6:223800, 8:242400, 10:261000},
            8: {2:210600, 4:229200, 6:247800, 8:266400, 10:285000},
            9: {2:234600, 4:253200, 6:271800, 8:290400, 10:309000},
            10:{2:258600, 4:277200, 6:295800, 8:314400, 10:333000}
        },
        options: [
            {id:'kalyan',   name:'Кальян',         nameEn:'Hookah',          price:8000,  hasCounter:true,  perHour:true},
            {id:'skripka',  name:'Скрипка',         nameEn:'Violin',          price:7000,  hasCounter:false, perHour:false},
            {id:'saksofon', name:'Саксофон',        nameEn:'Saxophone',       price:7000,  hasCounter:false, perHour:false},
            {id:'vokalist', name:'Вокалистка',      nameEn:'Vocalist',        price:8000,  hasCounter:false, perHour:false},
            {id:'flowers',  name:'Доставка цветов', nameEn:'Flower delivery', price:3000,  hasCounter:true,  perHour:false},
            {id:'massage',  name:'Массаж',          nameEn:'Massage',         price:4000,  hasCounter:true,  perHour:false},
            {id:'photo',    name:'Фотограф',        nameEn:'Photographer',    price:4000,  hasCounter:false, perHour:true},
            {id:'video',    name:'Видеограф',       nameEn:'Videographer',    price:6000,  hasCounter:false, perHour:true},
            {id:'sap',      name:'Сап-доски',       nameEn:'SUP boards',      price:1500,  hasCounter:true,  perHour:true}
        ]
    }
};
