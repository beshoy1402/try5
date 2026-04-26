const API_KEY = 'AIzaSyD0fFEilVq5sJud3E2nzTEZ9wezpim3o7k';
const PROJECT = 'system-fb58f';
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;

async function req(method, path, body) {
  const url = `${BASE}${path}?key=${API_KEY}`;
  const res = await fetch(url, {
    method, headers:{'Content-Type':'application/json'},
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await res.text();
  try { const d = JSON.parse(text); if(d.error) throw new Error(d.error.message); return d; }
  catch(e) { if(e.message?.includes('error')) throw e; throw new Error(text.slice(0,100)); }
}

function toFS(obj) {
  const out = {};
  for(const[k,v] of Object.entries(obj)) {
    if(v===null||v===undefined) continue;
    if(typeof v==='string') out[k]={stringValue:v};
    else if(typeof v==='boolean') out[k]={booleanValue:v};
    else if(typeof v==='number' && !Number.isInteger(v)) out[k]={doubleValue:v};
    else if(typeof v==='number') out[k]={integerValue:String(v)};
  }
  return out;
}

async function addDoc(col, fields) {
  const d = await req('POST', `/${col}`, {fields: toFS(fields)});
  return d.name?.split('/').pop();
}
async function setDoc(col, id, fields) {
  const keys = Object.keys(toFS(fields)).join(',');
  const res = await fetch(`${BASE}/${col}/${id}?key=${API_KEY}&updateMask.fieldPaths=${encodeURIComponent(keys)}`, {
    method:'PATCH', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({fields: toFS(fields)})
  });
  return res.json();
}

const SETTINGS = {restaurant_name:'TABLÉ Fine Dining',currency_symbol:'EGP',tax_rate:'14',service_charge:'10',wifi_name:'TABLÉ_Guest',wifi_pass:'welcome2024',tagline:'Crafted with fire. Served with soul.',site_url:'https://YOUR-DOMAIN.com',instapay_link:'',accent_color:'#D4A843'};

const CATS = [
  {name:'Pizza',name_ar:'بيتزا',icon:'🍕',sort_order:1},
  {name:'Burgers',name_ar:'برجر',icon:'🍔',sort_order:2},
  {name:'Chicken & Grills',name_ar:'دجاج ومشويات',icon:'🍗',sort_order:3},
  {name:'Pasta',name_ar:'باستا',icon:'🍝',sort_order:4},
  {name:'Wraps',name_ar:'ملفوفات',icon:'🌯',sort_order:5},
  {name:'Salads',name_ar:'سلطات',icon:'🥗',sort_order:6},
  {name:'Sides',name_ar:'إضافات',icon:'🍟',sort_order:7},
  {name:'Local Dishes',name_ar:'أكلات محلية',icon:'🫕',sort_order:8},
  {name:'Sandwiches',name_ar:'ساندوتشات',icon:'🥙',sort_order:9},
  {name:'Drinks',name_ar:'مشروبات',icon:'🥤',sort_order:10},
  {name:'Desserts',name_ar:'حلويات',icon:'🍰',sort_order:11},
];

const MENU = [
  {n:'Margherita Pizza',na:'بيتزا مارغريتا',cat:'Pizza',p:89,img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80',d:'Classic tomato sauce, fresh mozzarella, basil',cal:780,prep:18,feat:true,pop:true,veg:true},
  {n:'Pepperoni Pizza',na:'بيتزا بيبروني',cat:'Pizza',p:109,img:'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80',d:'Spicy pepperoni, mozzarella, tomato sauce',cal:920,prep:20,pop:true},
  {n:'BBQ Chicken Pizza',na:'بيتزا دجاج بي بي كيو',cat:'Pizza',p:119,img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80',d:'Smoky BBQ base, grilled chicken, red onions',cal:860,prep:20},
  {n:'Classic Beef Burger',na:'برجر لحم كلاسيك',cat:'Burgers',p:85,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',d:'200g beef patty, lettuce, tomato, pickles',cal:680,prep:12,feat:true,pop:true},
  {n:'Cheeseburger',na:'تشيز برجر',cat:'Burgers',p:95,img:'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&q=80',d:'Double cheddar, beef patty, special sauce',cal:750,prep:12,pop:true},
  {n:'Chicken Burger',na:'برجر دجاج',cat:'Burgers',p:79,img:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&q=80',d:'Crispy fried chicken fillet, coleslaw, mayo',cal:590,prep:10},
  {n:'Grilled Chicken',na:'دجاج مشوي',cat:'Chicken & Grills',p:95,img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c8?w=500&q=80',d:'Marinated half chicken, herbs, garlic sauce',cal:480,prep:22,feat:true,pop:true},
  {n:'Chicken Wings',na:'أجنحة دجاج',cat:'Chicken & Grills',p:79,img:'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&q=80',d:'6 pieces, crispy buffalo wings, ranch dip',cal:540,prep:15,pop:true},
  {n:'Spaghetti Bolognese',na:'سباغيتي بولونيز',cat:'Pasta',p:85,img:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&q=80',d:'Slow-cooked beef ragù, parmesan, fresh herbs',cal:720,prep:15,pop:true},
  {n:'Chicken Alfredo',na:'ألفريدو دجاج',cat:'Pasta',p:95,img:'https://images.unsplash.com/photo-1645112411341-6c4fd023882a?w=500&q=80',d:'Fettuccine, creamy alfredo, grilled chicken',cal:810,prep:15},
  {n:'Chicken Shawarma',na:'شاورما دجاج',cat:'Wraps',p:55,img:'https://images.unsplash.com/photo-1530469912745-a215c6b256ea?w=500&q=80',d:'Marinated chicken, garlic sauce, pickles, veggies',cal:520,prep:8,feat:true,pop:true},
  {n:'Beef Shawarma',na:'شاورما لحم',cat:'Wraps',p:65,img:'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500&q=80',d:'Spiced beef, tahini, fresh vegetables',cal:580,prep:8,pop:true},
  {n:'Caesar Salad',na:'سلطة سيزر',cat:'Salads',p:55,img:'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&q=80',d:'Romaine, parmesan, croutons, Caesar dressing',cal:320,prep:5,veg:true},
  {n:'Greek Salad',na:'سلطة يونانية',cat:'Salads',p:55,img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',d:'Tomato, cucumber, olives, feta, red onion',cal:280,prep:5,veg:true},
  {n:'French Fries',na:'بطاطس مقلية',cat:'Sides',p:35,img:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80',d:'Crispy golden fries, seasoning, ketchup',cal:380,prep:8,pop:true,veg:true},
  {n:'Onion Rings',na:'حلقات بصل',cat:'Sides',p:39,img:'https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&q=80',d:'Beer-battered onion rings, dipping sauce',cal:420,prep:8,veg:true},
  {n:'Koshari',na:'كشري',cat:'Local Dishes',p:45,img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',d:"Egypt's national dish — rice, lentils, pasta, spiced tomato sauce",cal:560,prep:10,feat:true,pop:true,veg:true},
  {n:'Chicken Kabsa',na:'كبسة دجاج',cat:'Local Dishes',p:95,img:'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&q=80',d:'Aromatic rice with whole chicken, dried fruits, spices',cal:820,prep:30},
  {n:'Beef Kofta',na:'كفتة لحم',cat:'Local Dishes',p:85,img:'https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=500&q=80',d:'Grilled spiced beef kofta, tahini, pita bread',cal:640,prep:18,pop:true},
  {n:'Falafel Sandwich',na:'ساندوتش فلافل',cat:'Sandwiches',p:35,img:'https://images.unsplash.com/photo-1593001872095-7d5b3868dd20?w=500&q=80',d:'Crispy falafel, tahini, fresh veggies, pita',cal:420,prep:7,pop:true,veg:true},
  {n:'Coca-Cola',na:'كوكاكولا',cat:'Drinks',p:20,img:'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&q=80',d:'330ml chilled can',cal:140,prep:1,pop:true,veg:true},
  {n:'Mango Juice',na:'عصير مانجو',cat:'Drinks',p:30,img:'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=500&q=80',d:'Fresh mango blend, no added sugar',cal:180,prep:3,pop:true,veg:true},
  {n:'Orange Juice',na:'عصير برتقال',cat:'Drinks',p:30,img:'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500&q=80',d:'Freshly squeezed orange juice',cal:120,prep:3,veg:true},
  {n:'Iced Tea',na:'شاي بارد',cat:'Drinks',p:25,img:'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80',d:'Lemon iced tea, mint, served over ice',cal:80,prep:2,veg:true},
  {n:'Espresso',na:'إسبريسو',cat:'Drinks',p:30,img:'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80',d:'Double shot Italian-style espresso',cal:5,prep:3,veg:true},
  {n:'Cappuccino',na:'كابوتشينو',cat:'Drinks',p:45,img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80',d:'Espresso, steamed milk foam, dusted cocoa',cal:120,prep:4,pop:true,veg:true},
  {n:'Milkshake Chocolate',na:'ميلك شيك شوكولاتة',cat:'Drinks',p:55,img:'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&q=80',d:'Rich chocolate milkshake, whipped cream',cal:480,prep:5,pop:true,veg:true},
  {n:'Milkshake Strawberry',na:'ميلك شيك فراولة',cat:'Drinks',p:55,img:'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=500&q=80',d:'Fresh strawberry milkshake, vanilla ice cream',cal:440,prep:5,veg:true},
  {n:'Chocolate Cake',na:'كيكة شوكولاتة',cat:'Desserts',p:55,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80',d:'Moist chocolate layer cake, ganache, berries',cal:520,prep:3,feat:true,pop:true,veg:true},
  {n:'Cheesecake',na:'تشيز كيك',cat:'Desserts',p:60,img:'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80',d:'New York style, graham cracker crust, berry compote',cal:480,prep:3,pop:true,veg:true},
  {n:'Molten Lava Cake',na:'كيكة لافا',cat:'Desserts',p:65,img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80',d:'Warm chocolate lava cake, vanilla ice cream',cal:540,prep:12,feat:true,pop:true,veg:true},
  {n:'Kunafa',na:'كنافة',cat:'Desserts',p:55,img:'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=500&q=80',d:'Classic Egyptian kunafa with sweet cheese, rose water syrup',cal:460,prep:8,feat:true,pop:true,veg:true},
  {n:'Waffles',na:'وافل',cat:'Desserts',p:60,img:'https://images.unsplash.com/photo-1568051243851-f9b136146e97?w=500&q=80',d:'Belgian waffles, maple syrup, whipped cream',cal:580,prep:10,veg:true},
  {n:'Ice Cream',na:'آيس كريم',cat:'Desserts',p:40,img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&q=80',d:'3 scoops — chocolate, vanilla, strawberry',cal:360,prep:2,veg:true},
];

async function main() {
  console.log('🚀 Seeding TABLÉ Firestore (REST API)...\n');

  await setDoc('settings','main',SETTINGS);
  console.log('✓ Settings');

  const catIds = {};
  let so = 1;
  for(const c of CATS) {
    const id = await addDoc('categories', {...c, sort_order: so++});
    catIds[c.name] = id;
    process.stdout.write(`  cat: ${c.name} → ${id}\n`);
  }

  let mi = 0;
  for(const item of MENU) {
    const catId = catIds[item.cat] || '';
    await addDoc('menu_items', {
      name:item.n, name_ar:item.na, description:item.d,
      price:item.p, image_url:item.img, category_id:catId,
      available:true, featured:!!item.feat, is_popular:!!item.pop,
      is_veg:!!item.veg, calories:item.cal||0, prep_time_min:item.prep||10,
      sort_order:++mi
    });
    process.stdout.write(`  ✓ ${item.n}\n`);
  }

  for(let i=1;i<=10;i++) {
    await addDoc('tables',{table_number:i,capacity:[2,4,4,6,2,4,4,8,2,4][i-1],active:true});
  }
  console.log('✓ Tables (10)');

  await setDoc('meta','counters',{order_number:1000});
  console.log('✓ Counter\n\n✅ All done!');
}

main().catch(e=>{console.error('❌',e.message);process.exit(1)});
