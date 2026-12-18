/* MJ Shopping · store prices. Written by Claude from the stores' own public pages on the date shown.
   Prices change by branch and day; each entry keeps its product, pack and source page. */
window.MJ_SHOP_PRICES = {
  updated: '2026-12-18',
  stores: {
    talabat: { ar: 'طلبات مارت', en: 'Talabat Mart', url: 'https://www.talabat.com/kuwait/talabat-mart', domain: 'talabat.com' },
    grand:   { ar: 'جراند هايبر', en: 'Grand Hyper', url: 'https://www.talabat.com/kuwait/grocery/708446/grand-hyper-rai/fruit-veg/fresh-vegetables?aid=92', domain: 'grandhyper.com' },
    lulu:    { ar: 'لولو', en: 'Lulu', url: 'https://gcc.luluhypermarket.com/en-kw/', domain: 'luluhypermarket.com' },
    coop:    { ar: 'الجمعيات', en: 'Co-ops', url: '' },
    sultan:  { ar: 'سلطان', en: 'Sultan Center', url: 'https://www.sultan-center.com', domain: 'sultan-center.com' },
    carrefour: { ar: 'كارفور', en: 'Carrefour', url: 'https://www.carrefourkuwait.com', domain: 'carrefourkuwait.com' }
  },
  items: {
    'orange':      [['talabat','Orange Valencia - South Africa, 1kg',1000,0.960,'https://www.talabat.com/ar/kuwait/talabat-mart/fruit-veg/fresh-fruit']],
    'lemon':       [['talabat','Lemon - South Africa, 1kg',1000,1.065,'https://www.talabat.com/ar/kuwait/talabat-mart/fruit-veg/fresh-fruit']],
    'lime':        [['talabat','Lime - Vietnam, 1kg',1000,1.230,'https://www.talabat.com/ar/kuwait/talabat-mart/fruit-veg/fresh-fruit']],
    'pomegranate': [['talabat','Pomegranate - Egypt, 1kg',1000,0.800,'https://www.talabat.com/kuwait/online-mahboula/fruit-veg/best-in-season']],
    'green-apple': [['talabat','Apple Granny Italy 1 Kg',1000,1.455,'https://www.talabat.com/kuwait/grocery/604001/abu-halifa/fruit-veg/fresh-fruit?aid=2']],
    'red-apple':   [['talabat','Royal Gala Red Apple - France, 1kg',1000,1.175,'https://www.talabat.com/ar/kuwait/talabat-mart/fruit-veg/fresh-fruit']],
    'strawberry':  [['talabat','Strawberry - South Africa, 250g',250,2.350,'https://www.talabat.com/ar/kuwait/talabat-mart/fruit-veg/fresh-fruit']],
    'kiwi':        [['talabat','Kiwi - Chile, 1kg',1000,2.235,'https://www.talabat.com/kuwait/grocery/604001/abu-halifa/fruit-veg/fresh-fruit?aid=2']],
    'melon':       [['talabat','Sweet Melon - Jordan, 2kg',2000,1.280,'https://www.talabat.com/ar/kuwait/talabat-mart/fruit-veg/fresh-fruit']],
    'watermelon':  [['talabat','Watermelon - Oman, 7kg',7000,4.275,'https://www.talabat.com/kuwait/online-mahboula/fruit-veg/best-in-season']],
    'carrot':      [['talabat','Carrot - Australia, 1kg',1000,0.835,'https://www.talabat.com/kuwait/grocery/38292/sharq/fruit-veg/vegetables?aid=48'],['grand','Fresh Carrots, China 1kg',1000,0.765,'https://www.talabat.com/kuwait/grocery/708446/grand-hyper-rai/fruit-veg/fresh-vegetables?aid=92']],
    'beet':        [['grand','Fresh Beetroot, Saudi Arabia 500g',500,0.215,'https://www.talabat.com/kuwait/grocery/708446/grand-hyper-rai/fruit-veg/fresh-vegetables?aid=92']],
    'ginger':      [['talabat','Ginger - China, 500g',500,1.060,'https://www.talabat.com/kuwait/talabat-mart/product/ginger-china-500g/s/902465'],['grand','Fresh Chinese Ginger 500g',500,0.545,'https://www.talabat.com/kuwait/grocery/708446/grand-hyper-rai/fruit-veg/fresh-vegetables?aid=92'],['lulu','Organic Ginger India 250 g',250,1.295,'https://gcc.luluhypermarket.com/en-kw/organic-ginger-india-250-g/p/461913-ea']],
    'turmeric':    [['talabat','Natureland Organic Turmeric, 150g',150,2.130,'https://www.talabat.com/kuwait/talabat-mart/product/%D8%A7%D8%B1%D8%B6-%D8%A7%D9%84%D8%B7%D8%A8%D9%8A%D8%B9%D9%87-%D9%83%D8%B1%D9%81%D8%B3-400-%D8%AC%D8%B1%D8%A7%D9%85/s/916464']],
    'celery':      [['talabat','Natureland Celery 475g',475,3.395,'https://www.talabat.com/kuwait/talabat-mart/product/%D8%A7%D8%B1%D8%B6-%D8%A7%D9%84%D8%B7%D8%A8%D9%8A%D8%B9%D9%87-%D9%83%D8%B1%D9%81%D8%B3-400-%D8%AC%D8%B1%D8%A7%D9%85/s/916464']],
    'spinach':     [['talabat','Spinach Green 350 g',350,0.655,'https://www.talabat.com/kuwait/grocery/688550/jabriya/fruit-veg/herbs-leafy-greens?aid=23']],
    'cucumber':    [['talabat','Cucumber - Kuwait, 1kg',1000,0.395,'https://www.talabat.com/kuwait/grocery/688550/adailiya/fruit-veg/vegetables?aid=27'],['grand','Fresh Cucumber, Kuwait 1kg',1000,0.195,'https://www.talabat.com/kuwait/grocery/708446/grand-hyper-rai/fruit-veg/fresh-vegetables?aid=92']],
    'garlic':      [['talabat','Garlic White - China, 500g',500,0.690,'https://www.talabat.com/kuwait/grocery/38292/sharq/fruit-veg/vegetables?aid=48'],['grand','Garlic Bag',null,0.595,'https://www.talabat.com/kuwait/grocery/708446/grand-hyper-rai/fruit-veg/fresh-vegetables?aid=92']],
    'tomato':      [['talabat','Tomato - Kuwaiti, 1kg',1000,0.730,'https://www.talabat.com/kuwait/grocery/38294/hitteen/fruit-veg/vegetables?aid=72'],['grand','Tomato, Jordan / Syria 1kg',1000,0.435,'https://www.talabat.com/kuwait/grocery/708446/grand-hyper-rai/fruit-veg/fresh-vegetables?aid=92']]
  }
};
