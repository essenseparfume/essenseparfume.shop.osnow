// ESSENSE: товари завантажуються з products.json.
const fallbackProducts = [{"id":25,"name":"Afternoon Swim","brand":"LOUIS VUITTON","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-25.jpg","volume":"100 мл","description":"Соковитий цитрусовий вибух із прохолодною свіжістю апельсина, мандарина та бергамота. Легкий, чистий і енергійний аромат для тих, хто любить відчуття свіжості.","available":true},{"id":26,"name":"California Dream","brand":"LOUIS VUITTON","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-26.jpg","volume":"100 мл","description":"Свіжий чоловічий аромат із виразним характером. Щоб не приписувати йому чужі ноти, точний опис підготуємо після уточнення назви аромату.","available":true},{"id":27,"name":"Pacific Chill","brand":"LOUIS VUITTON","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-27.jpg","volume":"100 мл","description":"Освіжаючий аромат із цитрусовими та фруктовими відтінками. Нагадує прохолодний напій у спекотний день: бадьорий, чистий і невимушений.","available":true},{"id":28,"name":"L’Immensité","brand":"LOUIS VUITTON","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-28.jpg","volume":"100 мл","description":"Свіжий, елегантний і водночас насичений аромат. Цитрусовий початок поєднується з пряними та деревними відтінками, створюючи впевчене щоденне звучання.","available":true},{"id":29,"name":"Ombre Nomade","brand":"LOUIS VUITTON","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-29.jpg","volume":"100 мл","description":"Глибокий східний аромат із димними, деревними та пряними відтінками. Насичений, загадковий і стійкий за характером — особливо виразний у прохолодну пору.","available":true},{"id":30,"name":"California Dream","brand":"LOUIS VUITTON","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-30.jpg","volume":"100 мл","description":"Ніжний цитрусово-квітковий аромат із м’яким, сонячним настроєм. Легкий, делікатний і затишний, немов теплий вечір біля моря.","available":true},{"id":31,"name":"Narcotic Delight","brand":"INITIO PARFUMS PRIVÉS","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-31.jpg","volume":"100 мл","description":"Спокусливий гурманський аромат із солодкими, лікерними та пряними відтінками. Насичений, теплий і виразний — для вечора та особливих моментів.","available":true},{"id":32,"name":"Stronger With You Absolutely","brand":"EMPORIO ARMANI","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-32.jpg","volume":"100 мл","description":"Глибокий теплий аромат із ромовими, ванільними та деревними акордами. Солодкий, насичений і трохи димний, створює атмосферу затишку та впевненості.","available":true},{"id":33,"name":"Tobacco Vanille","brand":"TOM FORD","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-33.jpg","volume":"100 мл","description":"Оксамитова композиція, у якій пряний тютюн зустрічається з кремовою ваніллю, какао та сухими деревними нюансами. Теплий, густий і виразний аромат для прохолодних днів.","available":true},{"id":34,"name":"Jazz Club","brand":"MAISON MARGIELA REPLICA","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-34.jpg","volume":"100 мл","description":"Атмосфера затишного джазового бару: ромові акорди, тютюн, ваніль і деревина. Теплий, трохи димний та елегантний аромат для вечірнього настрою.","available":true},{"id":35,"name":"Le Male Elixir","brand":"JEAN PAUL GAULTIER","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-35.jpg","volume":"100 мл","description":"Солодкий і насичений аромат із медовою лавандою, ваніллю та тонка-бобами. Теплий, чуттєвий і помітний, особливо гарно звучить у прохолодну погоду.","available":true},{"id":36,"name":"Invictus Platinum","brand":"RABANNE","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-36.jpg","volume":"100 мл","description":"Енергійний свіжий аромат із цитрусовими, м’ятними та деревними відтінками. Спортивний, чистий і сучасний — чудовий варіант на кожен день.","available":true},{"id":37,"name":"Le Beau Le Parfum","brand":"JEAN PAUL GAULTIER","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-37.jpg","volume":"100 мл","description":"Тропічна композиція з кокосовими, ананасовими та деревними нюансами. Солодка, кремова й сонячна, створює відчуття літнього відпочинку.","available":true},{"id":38,"name":"Stronger With You Intensely","brand":"EMPORIO ARMANI","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-38.jpg","volume":"100 мл","description":"Яскравий солодко-пряний аромат із ваніллю, корицею та бурштиновим теплом. Насичений, затишний і привабливий для вечора та прохолодної погоди.","available":true},{"id":39,"name":"Invictus Victory","brand":"RABANNE","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-39.jpg","volume":"100 мл","description":"Контраст свіжих цитрусів і прохолодних прянощів із теплою ванільно-амбровою основою. Виразний, енергійний аромат із вечірнім характером.","available":true},{"id":40,"name":"Stronger With You Absolutely","brand":"EMPORIO ARMANI","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-40.jpg","volume":"100 мл","description":"Тепла гурманська композиція з ромовими, каштановими та ванільними відтінками. Глибока, солодка й обволікальна — для тих, хто любить насичені аромати.","available":true},{"id":41,"name":"Essential","brand":"LACOSTE","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-41.jpg","volume":"100 мл","description":"Свіжий, чистий і стриманий аромат із зеленими, цитрусовими та деревними відтінками. Універсальний вибір для роботи, навчання та повсякденних справ.","available":true},{"id":42,"name":"Eros Flame","brand":"VERSACE","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-42.jpg","volume":"100 мл","description":"Яскравий аромат із цитрусовою свіжістю, червоними фруктами та теплими спеціями. Вогняний, солодкуватий і харизматичний, із виразним шлейфом.","available":true},{"id":43,"name":"Y Eau de Parfum","brand":"YVES SAINT LAURENT","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-43.jpg","volume":"100 мл","description":"Сучасний аромат із соковитими фруктовими, свіжими та деревними акордами. Поєднує чистоту й елегантність, добре пасує на кожен день.","available":true},{"id":44,"name":"Born in Roma Intense","brand":"VALENTINO","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-44.jpg","volume":"100 мл","description":"Насичений солодкий аромат із ванільними, амбровими та пряними відтінками. Елегантний і чуттєвий, створений для вечірніх виходів.","available":true},{"id":45,"name":"Born in Roma Green Stravaganza","brand":"VALENTINO","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-45.jpg","volume":"100 мл","description":"Свіжий зелений аромат із цитрусовими та ароматичними нюансами. Легший і бадьоріший за солодкі гурманські композиції, добре пасує на день.","available":true},{"id":46,"name":"1 Million","brand":"RABANNE","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-46.jpg","volume":"100 мл","description":"Солодкий і впізнаваний аромат із цитрусовими, корицею та теплими амброво-деревними нотами. Яскравий, енергійний і помітний.","available":true},{"id":47,"name":"Aventus","brand":"CREED","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-47.jpg","volume":"100 мл","description":"Елегантний деревно-фруктовий аромат із соковитим ананасом, бергамотом і димними деревними відтінками. Свіжий, статусний і багатогранний.","available":true},{"id":48,"name":"Sauvage","brand":"DIOR","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-48.jpg","volume":"100 мл","description":"Свіжий аромат із бергамотом, перцевими та амброксановими відтінками. Чистий, пряний і мужній, доречний як удень, так і ввечері.","available":true},{"id":49,"name":"1 Million Elixir","brand":"RABANNE","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-49.jpg","volume":"100 мл","description":"Густий солодкий аромат із фруктовими, ванільними та амбровими акордами. Теплий, насичений і обволікальний, особливо приємний у прохолодну погоду.","available":true},{"id":50,"name":"Dylan Blue","brand":"VERSACE","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-50.jpg","volume":"100 мл","description":"Свіжий аромат із цитрусовими, водними та деревними відтінками. Універсальний, трохи пряний і впевнений — гарний вибір на кожен день.","available":true},{"id":52,"name":"Bleu de Chanel","brand":"CHANEL","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-52.jpg","volume":"100 мл","description":"Витончена композиція з цитрусовою свіжістю, ароматичними спеціями та сухими деревними нотами. Стриманий, елегантний і універсальний аромат.","available":true},{"id":53,"name":"L.12.12","brand":"LACOSTE","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-53.jpg","volume":"100 мл","description":"Свіжий зелений аромат із цитрусовими та деревними відтінками. Легкий, чистий і спортивний за настроєм, чудово підходить на день.","available":true},{"id":54,"name":"Goddess","brand":"BURBERRY","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-54.jpg","volume":"100 мл","description":"М’який гурманський аромат із ванільною солодкістю та лавандово-квітковими нюансами. Теплий, ніжний і затишний, із делікатним шлейфом.","available":true},{"id":55,"name":"Stronger With You Absolutely","brand":"EMPORIO ARMANI","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-55.jpg","volume":"100 мл","description":"Тепла композиція з ромовими, ванільними та деревними відтінками. Насичена, солодка й глибока — аромат для вечора та прохолодного сезону.","available":true},{"id":56,"name":"Stronger With You Intensely","brand":"EMPORIO ARMANI","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-56.jpg","volume":"100 мл","description":"Солодкий пряний аромат із ваніллю, корицею та бурштиновими нюансами. Виразний, затишний і привабливий, добре розкривається в холодну пору.","available":true},{"id":57,"name":"Acqua di Giò","brand":"GIORGIO ARMANI","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-57.jpg","volume":"100 мл","description":"Морська свіжість із цитрусовими, зеленими та деревними відтінками. Чистий, легкий і природний аромат для щоденного використання.","available":true},{"id":58,"name":"9PM","brand":"AFNAN","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-58.jpg","volume":"100 мл","description":"Солодкий вечірній аромат із яблучними, коричними та ванільно-амбровими відтінками. Теплий, насичений і помітний, особливо в прохолодну погоду.","available":true},{"id":59,"name":"Le Male Elixir","brand":"JEAN PAUL GAULTIER","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-59.jpg","volume":"100 мл","description":"Медово-ванільний аромат із лавандовими та тонка-бобовими нюансами. Густий, солодкий і чуттєвий, створює виразний вечірній настрій.","available":true},{"id":60,"name":"Eros","brand":"VERSACE","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-60.jpg","volume":"100 мл","description":"Соковитий аромат із м’ятно-цитрусовою свіжістю та солодкою ванільно-деревною основою. Яскравий, енергійний і універсальний.","available":true},{"id":61,"name":"Scandal Pour Homme Absolu","brand":"JEAN PAUL GAULTIER","price":749,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-61.jpg","volume":"100 мл","description":"Насичений солодко-пряний аромат із теплими деревними та амбровими відтінками. Виразний, глибокий і харизматичний, особливо для вечірнього використання.","available":true},{"id":1,"name":"Invictus","brand":"RABANNE","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-01.jpg","volume":"35 мл","description":"Свіжий морський аромат із цитрусовими та деревними відтінками. Енергійний і чистий, створює відчуття прохолоди та руху.","available":true},{"id":2,"name":"K","brand":"DOLCE & GABBANA","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-02.jpg","volume":"35 мл","description":"Свіжий деревно-ароматичний аромат із цитрусовими, ялівцевими та пряними нюансами. Стриманий, елегантний і універсальний.","available":true},{"id":3,"name":"Clive Christian","brand":"CLIVE CHRISTIAN","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-03.jpg","volume":"35 мл","description":"Вишуканий аромат із багатим, насиченим звучанням. Підкреслює індивідуальність і пасує тим, хто цінує складні та статусні композиції; точні ноти залежать від конкретної версії Clive Christian.","available":true},{"id":4,"name":"Aventus","brand":"CREED","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-04.jpg","volume":"35 мл","description":"Фруктово-деревний аромат із соковитим ананасом, цитрусами та димними деревними відтінками. Елегантний і впізнаваний.","available":true},{"id":5,"name":"Imagination","brand":"LOUIS VUITTON","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-05.jpg","volume":"35 мл","description":"Чистий цитрусово-ароматичний аромат із чаєвими та пряними нюансами. Свіжий, легкий і витончений, чудово підходить на день.","available":true},{"id":6,"name":"Pure XS","brand":"RABANNE","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-06.jpg","volume":"35 мл","description":"Солодкий аромат із ванільними, кокосовими та фруктовими відтінками. Грайливий, теплий і помітний, із вечірнім настроєм.","available":true},{"id":7,"name":"Acqua di Giò","brand":"GIORGIO ARMANI","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-07.jpg","volume":"35 мл","description":"Свіжий акватичний аромат із цитрусами та зеленими нотами. Легкий, чистий і ненав’язливий — на кожен день.","available":true},{"id":8,"name":"Oud for Greatness","brand":"INITIO PARFUMS PRIVÉS","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-08.jpg","volume":"35 мл","description":"Глибокий східний аромат із насиченим удом, шафраном і пряними деревними акордами. Сильний, теплий і виразний.","available":true},{"id":9,"name":"CH Men","brand":"CAROLINA HERRERA","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-09.jpg","volume":"35 мл","description":"Елегантний аромат із шкіряними, деревними та пряними нюансами. Стриманий, стильний і трохи зухвалий.","available":true},{"id":10,"name":"Bleu de Chanel","brand":"CHANEL","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-10.jpg","volume":"35 мл","description":"Свіжа цитрусова композиція з ароматичними спеціями та деревною основою. Чиста, елегантна й універсальна.","available":true},{"id":11,"name":"Angels’ Share","brand":"KILIAN PARIS","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-11.jpg","volume":"35 мл","description":"Гурманський аромат із коньячними, коричними та солодкими деревними відтінками. Теплий, десертний і затишний.","available":true},{"id":12,"name":"Le Male","brand":"JEAN PAUL GAULTIER","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-12.jpg","volume":"35 мл","description":"Класичний аромат із лавандою, м’ятою, ваніллю та пряними нюансами. Свіжий на початку й теплий у шлейфі.","available":true},{"id":13,"name":"Black Afgano","brand":"NASOMATTO","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-13.jpg","volume":"35 мл","description":"Темний, насичений аромат із димними, деревними та смолистими відтінками. Незвичайний, глибокий і характерний.","available":true},{"id":14,"name":"Black Phantom","brand":"KILIAN PARIS","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-14.jpg","volume":"35 мл","description":"Солодкий гурманський аромат із ромом, темним шоколадом, кавою та деревними нюансами. Глибокий і вечірній.","available":true},{"id":15,"name":"Blue Seduction","brand":"ANTONIO BANDERAS","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-15.jpg","volume":"35 мл","description":"Легкий свіжий аромат із фруктовими, водними та деревними відтінками. Невимушений, чистий і повсякденний.","available":true},{"id":16,"name":"1 Million","brand":"RABANNE","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-16.jpg","volume":"35 мл","description":"Солодкий аромат із цитрусами, корицею та теплою амбровою основою. Яскравий, помітний і енергійний.","available":true},{"id":17,"name":"Oud for Greatness","brand":"INITIO PARFUMS PRIVÉS","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-17.jpg","volume":"35 мл","description":"Насичений удовий аромат із шафраном, мускусом і теплими деревними акордами. Виразний, пряний і стійкий за характером.","available":true},{"id":18,"name":"Ombre Nomade","brand":"LOUIS VUITTON","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-18.jpg","volume":"35 мл","description":"Східний аромат із димним удом, трояндовими та пряними відтінками. Глибокий, загадковий і насичений.","available":true},{"id":19,"name":"Invictus","brand":"RABANNE","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-19.jpg","volume":"35 мл","description":"Морська свіжість із цитрусовими та деревними нюансами. Спортивний, чистий і бадьорий аромат.","available":true},{"id":20,"name":"Scandal Pour Homme","brand":"JEAN PAUL GAULTIER","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-20.jpg","volume":"35 мл","description":"Солодкий аромат із карамельними, деревними та пряними відтінками. Теплий, привабливий і виразний.","available":true},{"id":21,"name":"Eros","brand":"VERSACE","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-21.jpg","volume":"35 мл","description":"Свіжий аромат із м’ятою та цитрусами, що переходить у солодку ванільно-деревну основу. Яскравий і харизматичний.","available":true},{"id":22,"name":"L.12.12 Blanc","brand":"LACOSTE","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-22.jpg","volume":"35 мл","description":"Чистий свіжий аромат із цитрусовими, зеленими та деревними нотами. Легкий, охайний і спортивний.","available":true},{"id":23,"name":"Sauvage","brand":"DIOR","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-23.jpg","volume":"35 мл","description":"Свіжий пряний аромат із бергамотом, перцем та амброксановим деревним характером. Універсальний і виразний.","available":true},{"id":24,"name":"Essential","brand":"LACOSTE","price":249,"old":0,"category":"Чоловічі","tag":"","color":"#888888","image":"images/perfume-24.jpg","volume":"35 мл","description":"Свіжий зелено-цитрусовий аромат із м’якою деревною основою. Стриманий і легкий для щоденного використання.","available":true}];
let products = fallbackProducts;
function startShop(){
function priceFor(p, ml){
 if(p.volume!=="100 мл") return Number(p.price)||0;
 const size=Number(ml);
 const defaults={100:Number(p.price)||0,10:120,5:70,3:45};
 const saved=p.prices&&typeof p.prices==="object"?p.prices:{};
 const value=Number(saved[String(size)] ?? saved[size] ?? defaults[size]);
 return Number.isFinite(value)?value:0;
}

let category="Всі", favorites=[], cart=[], selectedGiftIds=[];
let appliedPromo=null;
const promoDb=window.supabase?.createClient&&window.ESSENSE_SUPABASE_URL?window.supabase.createClient(window.ESSENSE_SUPABASE_URL,window.ESSENSE_SUPABASE_PUBLISHABLE_KEY):null;
const $=s=>document.querySelector(s), money=n=>new Intl.NumberFormat("uk-UA").format(n)+" грн";
function render(){
 let q=$("#search").value.toLowerCase().trim();
 let list=products.filter(p=>(category==="Всі"||(category==="Міні парфуми 35 мл"?p.volume==="35 мл":p.category===category))&&(`${p.name} ${p.brand}`.toLowerCase().includes(q)));
 let sort=$("#sort").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);
 // У загальному каталозі мініатюри 35 мл завжди показуються після всіх основних ароматів.
 if(category==="Всі"){
  list=[...list.filter(p=>p.volume!=="35 мл"),...list.filter(p=>p.volume==="35 мл")];
 }
 $("#count").textContent=list.length+" ароматів";
 $("#products").innerHTML=list.length?list.map((p,i)=>{
  const available=p.available!==false;
  return `${p.volume==="35 мл"&& (i===0||list[i-1].volume!=="35 мл")?`<div class="catalog-subheading">Мініатюри · 35 мл</div>`:""}<article class="product-card" data-product="${p.id}" style="animation-delay:${i*25}ms">
  <div class="product-image"><span class="tag">${p.tag||"ESSENSE"}</span><button class="heart ${favorites.includes(p.id)?"on":""}" data-fav="${p.id}">${favorites.includes(p.id)?"♥":"♡"}</button>
  <img class="perfume-photo" src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'"></div>
  <div class="product-meta"><div class="brand">${p.brand}</div><h3 class="name">${p.name}</h3><div class="type">Парфумована вода · ${p.volume}</div>
  ${p.volume==="100 мл"?`<div class="volume-picker-wrap"><label class="volume-pick">Об’єм <select class="volume-select" data-volume="${p.id}" ${!available?"disabled":""}><option value="100">100 мл</option><option value="10">10 мл</option><option value="5">5 мл</option><option value="3">3 мл</option></select></label><div class="mini-volume-prices"><span>10 мл <b>${money(priceFor(p,10))}</b></span><span>5 мл <b>${money(priceFor(p,5))}</b></span><span>3 мл <b>${money(priceFor(p,3))}</b></span></div></div>`:""}
  <div class="price-line"><span class="price" data-card-price="${p.id}">${p.price>0?money(p.price):"Ціну уточнюйте"}</span>${p.old>0?`<span class="old">${money(p.old)}</span>`:""}</div>
  ${available?`<div class="product-actions"><button class="add" data-add="${p.id}">ДОДАТИ В КОШИК</button><button class="buy-now" data-buy="${p.id}">ЗАМОВИТИ</button></div>`:`<div class="stock-action-row"><span class="stock-status-label">Немає в наявності</span><button class="ask-stock" type="button" data-ask-stock="${p.id}">Запитати про наявність</button></div>`}</div></article>`;
 }).join(""):'<p class="empty">За цим запитом нічого не знайдено.</p>';
 $("#favCount").textContent=favorites.length;$("#cartCount").textContent=cart.length;if($("#bottomCartCount"))$("#bottomCartCount").textContent=cart.length;
}
function toast(t){let el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1700)}
function animateCartAdd(source){
 // Fly the actual perfume photo to the cart icon in the floating bottom navigation.
 const targetIcon=$("#bottomCart .bag-icon");
 const targetButton=$("#bottomCart");
 const target=targetIcon||targetButton||$("#cartBtn");
 const cardImage=source?.closest(".product-card")?.querySelector(".perfume-photo");
 const detailImage=source?.closest(".detail-layout")?.querySelector(".detail-photo img");
 const img=cardImage||detailImage||source?.closest(".product-card")?.querySelector("img")||source?.querySelector?.("img");
 if(source&&target&&img){
  const from=img.getBoundingClientRect(),to=target.getBoundingClientRect();
  const startX=from.left+from.width/2,startY=from.top+from.height/2;
  const endX=to.left+to.width/2,endY=to.top+to.height/2;
  const fly=document.createElement("div");fly.className="cart-fly";
  const clone=document.createElement("img");clone.src=img.currentSrc||img.src;clone.alt="";fly.appendChild(clone);
  const w=Math.min(64,Math.max(44,from.width*.48)),h=Math.min(82,Math.max(56,from.height*.42));
  fly.style.width=w+"px";fly.style.height=h+"px";
  fly.style.left=(startX-w/2)+"px";fly.style.top=(startY-h/2)+"px";
  document.body.appendChild(fly);
  const dx=endX-startX,dy=endY-startY;
  const motion=fly.animate([
   {transform:"translate3d(0,0,0) scale(1) rotate(0deg)",opacity:1,filter:"blur(0px)"},
   {transform:`translate3d(${dx*.42}px,${dy*.42-34}px,0) scale(.72) rotate(8deg)`,opacity:.96,filter:"blur(0px)",offset:.48},
   {transform:`translate3d(${dx}px,${dy}px,0) scale(.12) rotate(18deg)`,opacity:.12,filter:"blur(1px)"}
  ],{duration:1050,easing:"cubic-bezier(.22,.72,.22,1)",fill:"forwards"});
  motion.onfinish=()=>fly.remove();
 }
 if(targetButton){targetButton.classList.remove("cart-bump");void targetButton.offsetWidth;targetButton.classList.add("cart-bump");}
 const count=$("#cartCount");if(count){count.classList.remove("count-pop");void count.offsetWidth;count.classList.add("count-pop");}
 const bottomCount=$("#bottomCartCount");if(bottomCount){bottomCount.classList.remove("count-pop");void bottomCount.offsetWidth;bottomCount.classList.add("count-pop");}
}

const AVAILABILITY_WEB_APP = "https://script.google.com/macros/s/AKfcyby69uPxgQrfYFrqMrJiEx0716jpM2lU6V75UIjn4rlH1DyfylMz8Maub_OQIE3gw2w/exec";
let availabilityProduct = null;
function ensureAvailabilityModal(){
 if(document.getElementById("availabilityModal")) return;
 const wrap=document.createElement("div");wrap.id="availabilityModal";wrap.className="availability-modal";wrap.innerHTML=`<div class="availability-backdrop" data-close-availability></div><form class="availability-panel" id="availabilityForm"><button class="availability-close" type="button" data-close-availability aria-label="Закрити">×</button><span class="eyebrow">ESSENSE / AVAILABILITY</span><h2>Запитати про наявність</h2><p class="availability-product" id="availabilityProductName"></p><label>Ваше ім’я<input name="name" required maxlength="60" placeholder="Як до вас звертатися"></label><label>Номер телефону<input name="phone" required inputmode="numeric" maxlength="9" placeholder="XXXXXXXXX"></label><button class="availability-submit" type="submit">НАДІСЛАТИ ЗАПИТ</button><p class="availability-note" id="availabilityNote">Ми зв’яжемося з вами, щойно уточнимо наявність.</p></form>`;
 document.body.appendChild(wrap);
 wrap.querySelectorAll("[data-close-availability]").forEach(el=>el.addEventListener("click",closeAvailabilityRequest));
 const phone=wrap.querySelector('[name="phone"]');phone.addEventListener("input",()=>phone.value=phone.value.replace(/\D/g,"").slice(0,9));
 wrap.querySelector("form").addEventListener("submit",sendAvailabilityRequest);
}
function openAvailabilityRequest(p){availabilityProduct=p;ensureAvailabilityModal();document.getElementById("availabilityProductName").textContent=`${p.brand} — ${p.name} (${p.volume})`;document.getElementById("availabilityNote").textContent="Ми зв’яжемося з вами, щойно уточнимо наявність.";document.getElementById("availabilityModal").classList.add("open");}
function closeAvailabilityRequest(){document.getElementById("availabilityModal")?.classList.remove("open")}
async function sendAvailabilityRequest(e){
 e.preventDefault();if(!availabilityProduct)return;
 const form=e.currentTarget,btn=form.querySelector("button[type=submit]"),note=document.getElementById("availabilityNote"),fd=new FormData(form);
 const phone=String(fd.get("phone")||"").replace(/\D/g,"");if(phone.length!==9){note.textContent="Введіть 9 цифр номера після +380.";return}
 const payload={name:String(fd.get("name")||"").trim(),phone:phone,product:`${availabilityProduct.brand} — ${availabilityProduct.name} (${availabilityProduct.volume})`,requestType:"Запит про наявність"};
 btn.disabled=true;btn.textContent="НАДСИЛАЄМО…";
 try{
  const body=new URLSearchParams({name:payload.name,phone:payload.phone,product:payload.product,requestType:payload.requestType});
  await fetch(AVAILABILITY_WEB_APP,{method:"POST",mode:"no-cors",body});
  note.textContent="Запит відправлено. Ми зв’яжемося з вами після уточнення наявності.";form.reset();setTimeout(closeAvailabilityRequest,1800);
 }catch(err){note.textContent="Не вдалося відправити запит. Спробуйте ще раз або напишіть нам у Telegram.";}
 finally{btn.disabled=false;btn.textContent="НАДІСЛАТИ ЗАПИТ";}
}

document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;document.querySelectorAll(".cat").forEach(x=>x.classList.toggle("active",x===b));render()}));
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.filter;document.querySelectorAll(".cat").forEach(x=>x.classList.toggle("active",x.dataset.category===category));render()}));

function openDetail(id){
 const p=products.find(x=>x.id===+id); if(!p)return;
 const price=p.price>0?money(priceFor(p,100)):"Ціну уточнюйте";
 const available=p.available!==false;
 $("#detailContent").innerHTML=`
  <div class="detail-layout">
   <div class="detail-photo"><img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'"></div>
   <div class="detail-info">
    <span class="eyebrow">ESSENSE / FRAGRANCE</span>
    <div class="detail-brand">${p.brand}</div>
    <h2>${p.name}</h2>
    <div class="detail-type">Парфумована вода · ${p.volume}</div>
    <div class="detail-price">${price}</div>
    ${p.old>0?`<div class="detail-old">${money(p.old)}</div>`:""}
    <div class="detail-description"><h3>Опис аромату</h3><p>${p.description||"Опис цього аромату ще готується. Тут буде інформація про характер запаху, основні ноти та враження від нього."}</p></div>
    ${p.volume==="100 мл"?`<label class="detail-volume">Оберіть об’єм <select id="detailVolume"><option value="100">100 мл</option><option value="10">10 мл</option><option value="5">5 мл</option><option value="3">3 мл</option></select></label><div class="detail-volume-price" id="detailVolumePrice">${p.price>0?money(priceFor(p,100)):"Ціну уточнюйте"}</div>`:`<div class="detail-volume-fixed">Об’єм: 35 мл</div>`}
    
    ${available?`<button class="detail-add" id="detailAdd" data-id="${p.id}">ДОДАТИ В КОШИК</button>`:`<div class="detail-stock-row"><span class="stock-status-label">Немає в наявності</span><button class="ask-stock" id="detailAskStock" type="button">Запитати про наявність</button></div>`}
   </div>
  </div>`;
 const modal=$("#detailModal"); modal.classList.add("open");modal.setAttribute("aria-hidden","false");
 const sel=$("#detailVolume");
 if(sel)sel.addEventListener("change",()=>{$("#detailVolumePrice").textContent=money(priceFor(p,+sel.value))});
 if(p.available===false){$("#detailAskStock").addEventListener("click",()=>openAvailabilityRequest(p));}
 else{$("#detailAdd").addEventListener("click",()=>{const ml=sel?+sel.value:35;cart.push({id:p.id,ml});animateCartAdd($("#detailAdd"));render();closeDetail();toast("Додано до кошика")});}
}
function closeDetail(){const modal=$("#detailModal");modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}

// Promotion builder: choose two 100 ml fragrances and one free 35 ml mini.
const promoBuilder=$("#promoBuilderModal");
const promoLargeProducts=()=>products.filter(p=>p.volume==="100 мл"&&p.available!==false);
const promoMiniProducts=()=>products.filter(p=>p.volume==="35 мл"&&p.available!==false);
function updatePromoChoice(prefix, product){
 if(!product)return;
 const image=$("#"+prefix+"Image"),name=$("#"+prefix+"Name"),brand=$("#"+prefix+"Brand"),price=$("#"+prefix+"Price");
 if(image){image.src=product.image;image.alt=product.name;}
 if(name)name.textContent=product.name;
 if(brand)brand.textContent=product.brand;
 if(price)price.textContent=money(priceFor(product,100));
}
function updatePromoGift(product){
 const image=$("#promoGiftImage"),name=$("#promoGiftName"),brand=$("#promoGiftBrand");
 if(image){if(product){image.src=product.image;image.alt=product.name;}else{image.removeAttribute("src");image.alt="Оберіть мініпарфум";}}
 if(name)name.textContent=product?product.name:"Оберіть мініатюру";
 if(brand)brand.textContent=product?product.brand:"35 мл у подарунок";
}
function fillPromoBuilder(preferredGiftId){
 const bigs=promoLargeProducts(),minis=promoMiniProducts();
 const one=$("#promoBigOne"),two=$("#promoBigTwo"),gift=$("#promoGift");
 if(!one||!two||!gift)return;
 const bigOptions=bigs.map(p=>`<option value="${p.id}">${p.brand} — ${p.name}</option>`).join("");
 const miniOptions=minis.map(p=>`<option value="${p.id}">${p.brand} — ${p.name}</option>`).join("");
 one.innerHTML=bigOptions;two.innerHTML=bigOptions;
 gift.innerHTML=`<option value="">Оберіть мініпарфум у подарунок</option>${miniOptions}`;
 if(!bigs.length||!minis.length){$("#addPromoBundle").disabled=true;toast("Зараз немає доступних ароматів для акції");return;}
 one.value=String(bigs[0].id);two.value=String(bigs[Math.min(1,bigs.length-1)].id);
 const selectedGift=minis.find(p=>p.id===Number(preferredGiftId))||null;
 gift.value=selectedGift?String(selectedGift.id):"";
 updatePromoChoice("promoBigOne",bigs.find(p=>p.id===+one.value));
 updatePromoChoice("promoBigTwo",bigs.find(p=>p.id===+two.value));
 updatePromoGift(selectedGift);
 const refreshTotal=()=>{const a=bigs.find(p=>p.id===+one.value),b=bigs.find(p=>p.id===+two.value);$("#promoBuilderTotal").textContent=money((a?priceFor(a,100):0)+(b?priceFor(b,100):0));};
 refreshTotal();
 one.onchange=()=>{const p=bigs.find(x=>x.id===+one.value);updatePromoChoice("promoBigOne",p);refreshTotal();};
 two.onchange=()=>{const p=bigs.find(x=>x.id===+two.value);updatePromoChoice("promoBigTwo",p);refreshTotal();};
 gift.onchange=()=>{const p=minis.find(x=>x.id===+gift.value)||null;updatePromoGift(p);$("#addPromoBundle").disabled=!p;};
 $("#addPromoBundle").disabled=!selectedGift;
}
function openPromoBuilder(preferredGiftId){
 fillPromoBuilder(preferredGiftId);
 promoBuilder.classList.add("open");promoBuilder.setAttribute("aria-hidden","false");
}
function closePromoBuilder(){promoBuilder.classList.remove("open");promoBuilder.setAttribute("aria-hidden","true");}
$("#openPromoBuilder")?.addEventListener("click",e=>{e.preventDefault();openPromoBuilder();});
document.querySelectorAll("[data-close-promo-builder]").forEach(el=>el.addEventListener("click",closePromoBuilder));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePromoBuilder();});
$("#addPromoBundle")?.addEventListener("click",()=>{
 const first=products.find(p=>p.id===+$("#promoBigOne").value),second=products.find(p=>p.id===+$("#promoBigTwo").value),gift=products.find(p=>p.id===+$("#promoGift").value);
 if(!gift){toast("Спочатку оберіть мініпарфум у подарунок");$("#promoGift").focus();return;}
 if(!first||!second||first.available===false||second.available===false||gift.available===false){toast("Оберіть доступні аромати для акції");return;}
 cart.push({id:first.id,ml:100},{id:second.id,ml:100});
 const giftCount=giftQuantity();
 selectedGiftIds=Array.from({length:giftCount},(_,i)=>i===giftCount-1?gift.id:(selectedGiftIds[i]||null));
 closePromoBuilder();render();openCart();toast("Акцію додано: 2 великі + міні у подарунок");
});
// Clicking a moving mini-photo selects that fragrance as the free gift in the offer builder.
const promoMiniTrack=document.querySelector(".promo-mini-track");
if(promoMiniTrack){
 promoMiniTrack.addEventListener("click",e=>{
  const card=e.target.closest("[data-promo-product]");
  if(!card)return;
  openPromoBuilder(card.dataset.promoProduct);
 });
}
document.querySelectorAll("[data-close-detail]").forEach(el=>el.addEventListener("click",closeDetail));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDetail()});
$("#products").addEventListener("change",e=>{
 const sel=e.target.closest(".volume-select");
 if(!sel)return;
 const p=products.find(x=>x.id===+sel.dataset.volume);
 const priceEl=document.querySelector(`[data-card-price="${sel.dataset.volume}"]`);
 if(priceEl&&p)priceEl.textContent=money(priceFor(p,+sel.value));
});
$("#products").addEventListener("click",e=>{if(!e.target.closest("button,select,a")){const card=e.target.closest(".product-card");if(card){const id=card.dataset.product;if(id)openDetail(id)}return}let add=e.target.closest("[data-add]"),buy=e.target.closest("[data-buy]"),fav=e.target.closest("[data-fav]"),ask=e.target.closest("[data-ask-stock]");if(ask){const p=products.find(x=>x.id===+ask.dataset.askStock);if(p)openAvailabilityRequest(p);return}if(add){{const card=add.closest(".product-card"),p=products.find(x=>x.id===+add.dataset.add);if(!p||p.available===false){toast("Товару немає в наявності");return}const ml=p.volume==="100 мл"?+(card.querySelector(".volume-select")?.value||100):35;cart.push({id:p.id,ml});animateCartAdd(add);render();toast("Додано до кошика")}}if(buy){{const card=buy.closest(".product-card"),p=products.find(x=>x.id===+buy.dataset.buy);if(!p||p.available===false){toast("Товару немає в наявності");return}const ml=p.volume==="100 мл"?+(card.querySelector(".volume-select")?.value||100):35;cart.push({id:p.id,ml});animateCartAdd(buy);render();openCart();$("#orderSuccess").hidden=true;renderCart();if(giftQuantity()&&selectedGiftIds.slice(0,giftQuantity()).some(id=>!id)){toast("Оберіть аромат для безкоштовного подарунка");}else{$("#cartView").hidden=true;$("#checkoutForm").hidden=false;renderCart()}}}if(fav){let id=+fav.dataset.fav;favorites.includes(id)?favorites=favorites.filter(x=>x!==id):favorites.push(id);render();toast(favorites.includes(id)?"Додано в обране":"Видалено з обраного")}});
$("#search").addEventListener("input",render);$("#sort").addEventListener("change",render);
function openCart(){
  $("#cartModal").classList.add("open");
  $("#cartModal").setAttribute("aria-hidden","false");
  $("#cartView").hidden=false; $("#checkoutForm").hidden=true; $("#orderSuccess").hidden=true;
  renderCart();
}
function closeCart(){ $("#cartModal").classList.remove("open"); $("#cartModal").setAttribute("aria-hidden","true"); }
function giftQuantity(){
 return Math.floor(cart.reduce((n,item)=>{const id=typeof item==="object"?item.id:item,ml=typeof item==="object"?item.ml:100,p=products.find(x=>x.id===id);return n+(ml===100&&p&&p.available!==false?1:0)},0)/2);
}
function refreshCheckoutEnabled(){
 const button=$("#checkoutStart");if(!button)return;
 const giftCount=giftQuantity();
 const minis=products.filter(p=>p.volume==="35 мл"&&p.available!==false);
 const missingGift=giftCount>0&&(!minis.length||selectedGiftIds.slice(0,giftCount).some(id=>!minis.some(p=>p.id===id)));
 button.disabled=!cart.length||missingGift;
}
function updateShippingNotes(total){
 const message=total>=2500?"Вітаємо! Доставка безкоштовна по всій Україні.":"Безкоштовна доставка по всій Україні від 2 500 грн.";
 ["#cartShippingNote","#checkoutShippingNote"].forEach(selector=>{const el=$(selector);if(el)el.textContent=message;});
}
function renderGiftOffer(){
 const box=$("#giftOffer"); if(!box)return;
 const giftCount=giftQuantity();
 if(!giftCount){box.hidden=true;box.innerHTML="";selectedGiftIds=[];refreshCheckoutEnabled();return;}
 const minis=products.filter(p=>p.volume==="35 мл"&&p.available!==false);
 box.hidden=false;
 if(!minis.length){selectedGiftIds=[];box.innerHTML=`<div class="gift-offer-head"><span class="gift-mark">✦</span><div><b>Ваші подарунки від ESSENSE</b><small>Зараз немає доступних мініпарфумів для вибору. Зв’яжіться з нами, щоб узгодити подарунок.</small></div></div>`;refreshCheckoutEnabled();return;}
 selectedGiftIds=Array.from({length:giftCount},(_,i)=>minis.some(p=>p.id===selectedGiftIds[i])?selectedGiftIds[i]:null);
 box.innerHTML=`<div class="gift-offer-head"><span class="gift-mark">✦</span><div><b>Оберіть свої подарунки від ESSENSE</b><small>За кожні 2 великі аромати по 100 мл — один мініпарфум 35 мл безкоштовно. Вам доступно: ${giftCount} ${giftCount===1?'подарунок':'подарунки'}.</small></div></div>${selectedGiftIds.map((id,i)=>`<label class="gift-select-label">Подарунок ${i+1} — оберіть аромат<select class="gift-perfume-select" data-gift-index="${i}"><option value="">Оберіть мініпарфум</option>${minis.map(p=>`<option value="${p.id}" ${p.id===id?"selected":""}>${p.brand} — ${p.name}</option>`).join("")}</select></label>`).join("")}<div class="gift-free-price">${giftCount} × 35 мл · <s>${money(249*giftCount)}</s> <strong>0 грн</strong></div><small class="gift-required-note">Оберіть аромат для кожного подарунка, щоб продовжити.</small>`;
 box.querySelectorAll('.gift-perfume-select').forEach(sel=>sel.addEventListener('change',e=>{selectedGiftIds[+e.target.dataset.giftIndex]=e.target.value?+e.target.value:null;refreshCheckoutEnabled();renderCartGiftItems();}));
 refreshCheckoutEnabled();
}

function renderCartGiftItems(){
 const container=$("#cartItems");if(!container)return;
 container.querySelectorAll(".promo-free-gift-item").forEach(el=>el.remove());
 const gifts=selectedGiftIds.slice(0,giftQuantity()).map(id=>products.find(p=>p.id===id)).filter(Boolean);
 if(!gifts.length)return;
 const html=gifts.map((p,i)=>`<div class="cart-item promo-free-gift-item"><img src="${p.image}" alt="${p.name}"><div class="cart-item-info"><b>${p.name}</b><small>${p.brand} · 35 мл · ПОДАРУНОК ${i+1}</small><strong>0 грн <s>${money(249)}</s></strong><span class="promo-free-gift-note">Безкоштовно за акцією ESSENSE</span></div></div>`).join("");
 container.insertAdjacentHTML("beforeend",html);
}
function renderCart(){
 const counts={};cart.forEach(item=>{const key=typeof item==="object"?`${item.id}:${item.ml}`:`${item}:100`;counts[key]=(counts[key]||0)+1});
 const entries=Object.entries(counts).map(([key,qty])=>{const [id,ml]=key.split(":").map(Number);return {p:products.find(p=>p.id===id),ml,qty}}).filter(x=>x.p);
 $("#cartCount").textContent=cart.length;if($("#bottomCartCount"))$("#bottomCartCount").textContent=cart.length;
 if(!entries.length){$("#cartItems").innerHTML='<p class="cart-empty">Тут поки порожньо. Обери аромат у каталозі.</p>';$("#checkoutStart").disabled=true}
 else{$("#checkoutStart").disabled=false;$("#cartItems").innerHTML=entries.map(({p,ml,qty})=>{const price=priceFor(p,ml);return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div class="cart-item-info"><b>${p.name}</b><small>${p.brand} · ${ml} мл</small><strong>${price>0?money(price*qty):"Ціну уточнюйте"}</strong><div class="quantity"><button type="button" data-qty-minus="${p.id}" data-ml="${ml}">−</button><span>${qty}</span><button type="button" data-qty-plus="${p.id}" data-ml="${ml}" ${p.available===false?'disabled title="Немає в наявності"':""}>+</button><button type="button" class="remove-item" data-remove="${p.id}" data-ml="${ml}">Видалити</button></div></div></div>`}).join("")}
 const total=entries.reduce((s,x)=>s+(priceFor(x.p,x.ml))*x.qty,0);
 const promoDiscount=appliedPromo?Math.min(total,appliedPromo.discount_type==="percent"?Math.round(total*appliedPromo.discount_value/100):Number(appliedPromo.discount_value)||0):0;
 const finalTotal=Math.max(0,total-promoDiscount);
 $("#cartTotal").textContent=money(total);
 const subtotalEl=$("#checkoutSubtotal");if(subtotalEl)subtotalEl.textContent=money(total);
 const discountRow=$("#checkoutDiscountRow"),discountEl=$("#checkoutDiscount");
 if(discountRow)discountRow.hidden=!(appliedPromo&&promoDiscount>0);
 if(discountEl)discountEl.textContent="−"+money(promoDiscount);
 $("#checkoutTotal").textContent=money(finalTotal);
 updateShippingNotes(total);
 const preview=$("#checkoutPreview");
 if(preview) preview.innerHTML=entries.map(({p,ml,qty})=>{const price=priceFor(p,ml);return `<div class="checkout-preview-item"><img src="${p.image}" alt="${p.name}"><div class="checkout-preview-info"><b>${p.name}</b><small>${p.brand} · ${ml} мл · ${qty} шт.</small><strong>${price>0?money(price*qty):"Ціну уточнюйте"}</strong></div></div>`}).join("");
 renderGiftOffer();
 renderCartGiftItems();
 refreshCheckoutEnabled();
}
$("#cartItems").addEventListener("click",e=>{
 const plus=e.target.closest("[data-qty-plus]"),minus=e.target.closest("[data-qty-minus]"),remove=e.target.closest("[data-remove]");
 if(plus){const p=products.find(x=>x.id===+plus.dataset.qtyPlus);if(p&&p.available!==false)cart.push({id:p.id,ml:+plus.dataset.ml});else toast("Товару немає в наявності")}
 if(minus){const id=+minus.dataset.qtyMinus,ml=+minus.dataset.ml;const i=cart.findIndex(x=>typeof x==="object"&&x.id===id&&x.ml===ml);if(i>=0)cart.splice(i,1)}
 if(remove){const id=+remove.dataset.remove,ml=+remove.dataset.ml;cart=cart.filter(x=>!(typeof x==="object"&&x.id===id&&x.ml===ml))}
 render();renderCart();
});
function openFavorites(){
 const modal=$("#favoritesModal"), content=$("#favoritesContent");
 const saved=products.filter(p=>favorites.includes(p.id));
 content.innerHTML=saved.length?`<div class="favorites-grid">${saved.map(p=>`<article class="favorite-row"><img src="${p.image}" alt="${p.name}"><div><small>${p.brand}</small><b>${p.name}</b><span>${p.volume} · ${money(p.price)}</span></div><button type="button" data-remove-fav="${p.id}" aria-label="Видалити з обраного">×</button></article>`).join("")}</div>`:`<div class="favorites-empty"><div class="empty-heart">♡</div><h3>Тут поки порожньо</h3><p>Зберігай аромати, які сподобалися, щоб швидко знайти їх знову.</p><button type="button" id="favoritesGoCatalog">Перейти до ароматів</button></div>`;
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");setActiveNav("fav");
}
function closeFavorites(){const m=$("#favoritesModal");m.classList.remove("open");m.setAttribute("aria-hidden","true");setActiveNav("home")}
function setActiveNav(which){document.querySelectorAll(".bottom-item").forEach(x=>x.classList.remove("active"));const map={home:"#bottomHome",fav:"#bottomFav",cart:"#bottomCart",search:"#bottomSearch"};$(map[which])?.classList.add("active")}
$("#favoritesContent").addEventListener("click",e=>{const remove=e.target.closest("[data-remove-fav]");if(remove){favorites=favorites.filter(id=>id!==+remove.dataset.removeFav);render();openFavorites()}if(e.target.closest("#favoritesGoCatalog")){closeFavorites();document.querySelector("#catalog").scrollIntoView({behavior:"smooth"})}});
document.querySelectorAll("[data-close-favorites]").forEach(el=>el.addEventListener("click",closeFavorites));
$("#cartBtn").onclick=$("#bottomCart").onclick=()=>{closeFavorites();openCart();setActiveNav("cart")};
$("#favoritesBtn").onclick=$("#bottomFav").onclick=()=>openFavorites();
$("#bottomSearch").onclick=()=>{closeFavorites();setActiveNav("search");const field=$("#search");field?.focus();window.scrollTo({top:0,behavior:"smooth"});};
$("#bottomHome").onclick=()=>{closeFavorites();setActiveNav("home");window.scrollTo({top:0,behavior:"smooth"})};
// Swipe left/right to switch between the four bottom sections.
let swipeStart=null;document.addEventListener("touchstart",e=>{if(e.touches.length===1)swipeStart={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
document.addEventListener("touchend",e=>{if(!swipeStart)return;const dx=e.changedTouches[0].clientX-swipeStart.x,dy=e.changedTouches[0].clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)<85||Math.abs(dx)<Math.abs(dy)*1.25)return;if($("#detailModal")?.classList.contains("open")||$("#cartModal")?.classList.contains("open"))return;const order=["home","fav","cart","search"];let current=order.findIndex(k=>$("#bottom"+({home:"Home",fav:"Fav",cart:"Cart",search:"Search"}[k]))?.classList.contains("active"));if(current<0)current=0;const next=order[Math.max(0,Math.min(order.length-1,current+(dx<0?1:-1)))];if(next===current)return;({home:$("#bottomHome").click,fav:$("#bottomFav").click,cart:$("#bottomCart").click,search:$("#bottomSearch").click})[next]?.();},{passive:true});
document.querySelectorAll("[data-close-cart]").forEach(el=>el.addEventListener("click",closeCart));
$("#checkoutStart").addEventListener("click",()=>{$("#cartView").hidden=true;$("#checkoutForm").hidden=false;renderCart()});
$("#backToCart").addEventListener("click",()=>{$("#checkoutForm").hidden=true;$("#cartView").hidden=false});
const phoneInput=$("#phoneInput");
if(phoneInput){
 phoneInput.addEventListener("beforeinput",e=>{
  if(e.inputType==="insertText" && e.data && /[^0-9]/.test(e.data)) e.preventDefault();
 });
 phoneInput.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  if(["Backspace","Delete","Tab","ArrowLeft","ArrowRight","Home","End","Enter"].includes(e.key)) return;
  if(e.key.length===1 && !/[0-9]/.test(e.key)) e.preventDefault();
 });
 phoneInput.addEventListener("input",()=>{
  phoneInput.value=phoneInput.value.replace(/\D/g,"").slice(0,9);
 });
 phoneInput.addEventListener("paste",e=>{
  e.preventDefault();
  const pasted=(e.clipboardData||window.clipboardData).getData("text");
  phoneInput.value=pasted.replace(/\D/g,"").replace(/^380/,"").replace(/^0/,"").slice(0,9);
 });
}
async function applyCheckoutPromo(){
 const input=$("#promoInput"),feedback=$("#promoFeedback"),btn=$("#applyPromoBtn");
 const code=(input.value||"").trim().toUpperCase(); feedback.classList.remove("error");
 if(!code){appliedPromo=null;feedback.textContent="";renderCart();return}
 if(!promoDb){feedback.textContent="Промокоди тимчасово недоступні.";feedback.classList.add("error");return}
 btn.disabled=true;btn.textContent="ПЕРЕВІРКА…";
 try{
  const {data,error}=await promoDb.rpc("validate_essense_promo",{p_code:code,p_subtotal:Number($("#checkoutSubtotal").textContent.replace(/[^0-9]/g,""))});
  if(error)throw error;
  const result=Array.isArray(data)?data[0]:data;
  if(!result||!result.valid){
   const serverMessage=String(result?.message||"");
   const friendlyMessage=serverMessage.toLowerCase().includes("кошик порожній")
    ? "Промокод не знайдено або він уже вичерпаний."
    : (serverMessage||"Промокод не знайдено або він уже вичерпаний.");
   throw new Error(friendlyMessage);
  }
  appliedPromo={code,discount_type:result.discount_type,discount_value:Number(result.discount_value)};
  feedback.textContent=`Промокод ${code} застосовано!`;renderCart();
 }catch(err){appliedPromo=null;feedback.textContent=err.message||"Не вдалося перевірити промокод.";feedback.classList.add("error");renderCart();}
 finally{btn.disabled=false;btn.textContent="Застосувати";}
}
$("#applyPromoBtn")?.addEventListener("click",applyCheckoutPromo);
$("#promoInput")?.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();applyCheckoutPromo();}});
$("#promoInput")?.addEventListener("input",()=>{if(appliedPromo){appliedPromo=null;$("#promoFeedback").textContent="Промокод змінено. Натисніть «Застосувати».";renderCart();}});

$("#checkoutForm").addEventListener("submit", async e=>{
 e.preventDefault();
 if(!cart.length){toast("Кошик порожній");return}
 if(cart.some(item=>{const id=typeof item==="object"?item.id:item,p=products.find(x=>x.id===id);return !p||p.available===false})){toast("У кошику є товар, якого немає в наявності. Видаліть його перед замовленням.");return}
 const requiredGiftCount=giftQuantity(),availableMiniIds=products.filter(p=>p.volume==="35 мл"&&p.available!==false).map(p=>p.id);
 if(requiredGiftCount&&selectedGiftIds.slice(0,requiredGiftCount).some(id=>!availableMiniIds.includes(id))){toast("Оберіть аромат для кожного безкоштовного подарунка");return}
 const submitButton=e.currentTarget.querySelector('button[type="submit"]');
 const originalButtonText=submitButton?.textContent || "ПІДТВЕРДИТИ ЗАМОВЛЕННЯ";
 if(submitButton){submitButton.disabled=true;submitButton.textContent="НАДСИЛАЄМО ЗАМОВЛЕННЯ…";}
 try {
  const fd=new FormData(e.currentTarget);
  const counts={};cart.forEach(item=>{const id=typeof item==="object"?item.id:item,ml=typeof item==="object"?item.ml:100,key=`${id}:${ml}`;counts[key]=(counts[key]||0)+1});
  const lines=Object.entries(counts).map(([key,qty])=>{const [id,ml]=key.split(":").map(Number),p=products.find(x=>x.id===id),price=priceFor(p,ml);return `${p.name} (${ml} мл) × ${qty} — ${price>0?money(price*qty):"ціну уточнити"}`});
  const total=Object.entries(counts).reduce((s,[key,qty])=>{const [id,ml]=key.split(":").map(Number),p=products.find(x=>x.id===id);return s+(priceFor(p,ml))*qty},0);
  const promoDiscount=appliedPromo?Math.min(total,appliedPromo.discount_type==="percent"?Math.round(total*appliedPromo.discount_value/100):appliedPromo.discount_value):0;
  const finalTotal=Math.max(0,total-promoDiscount);
  const giftProducts=selectedGiftIds.slice(0,giftQuantity()).map(id=>products.find(p=>p.id===id)).filter(Boolean);
  const giftLines=giftProducts.map((p,i)=>`ПОДАРУНОК ${i+1}: ${p.name} (${p.brand}) — 35 мл — БЕЗКОШТОВНО`);
  const orderLines=[...lines,...giftLines];
  const shippingInfo=total>=2500?"Доставка: безкоштовно по всій Україні":"Доставка: за тарифами перевізника";
  const prepayment=200;
  const remaining=Math.max(0,finalTotal-prepayment);
  const textOrder=`НОВЕ ЗАМОВЛЕННЯ ESSENSE\nІм’я: ${fd.get("customerName")}\nТелефон: +380${fd.get("phone")}\nМісто та відділення Нової пошти: ${fd.get("delivery")}\n\n${orderLines.join("\n")}\n\nСума товарів: ${money(total)}${appliedPromo?`\nПромокод: ${appliedPromo.code}\nЗнижка: −${money(promoDiscount)}`:""}\nРазом до сплати: ${money(finalTotal)}\nПередоплата: ${money(Math.min(prepayment,finalTotal))}\nЗалишок: ${money(remaining)}\n${shippingInfo}${giftProducts.length?`\nПодарунків: ${giftProducts.length} — 0 грн`:""}${fd.get("comment")?`\nКоментар: ${fd.get("comment")}`:""}`;

  const projectUrl=window.ESSENSE_SUPABASE_URL;
  const publishableKey=window.ESSENSE_SUPABASE_PUBLISHABLE_KEY;
  if(!projectUrl || !publishableKey) throw new Error("Не налаштовано підключення до Supabase.");
  if(appliedPromo){
    const {data:promoCheck,error:promoCheckError}=await promoDb.rpc("validate_essense_promo",{p_code:appliedPromo.code,p_subtotal:total});
    const checked=Array.isArray(promoCheck)?promoCheck[0]:promoCheck;
    if(promoCheckError) throw promoCheckError;
    if(!checked?.valid) throw new Error(checked?.message||"Промокод більше не дійсний. Перевірте його ще раз.");
    appliedPromo.discount_type=checked.discount_type;
    appliedPromo.discount_value=Number(checked.discount_value);
  }

  // Send to the deployed function slug shown in the Supabase dashboard.
  // Abort after 20 seconds so the checkout button cannot remain disabled forever.
  const controller=new AbortController();
  const timeoutId=setTimeout(()=>controller.abort(),20000);
  let response, result={};
  try {
    response=await fetch(`${projectUrl.replace(/\/$/,"")}/functions/v1/dynamic-endpoint`,{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "apikey":publishableKey,
        "Authorization":`Bearer ${publishableKey}`
      },
      body:JSON.stringify({message:textOrder}),
      signal:controller.signal
    });
    const raw=await response.text();
    try { result=raw ? JSON.parse(raw) : {}; }
    catch { throw new Error("Сервер повернув некоректну відповідь."); }
  } finally {
    clearTimeout(timeoutId);
  }

  if(!response.ok) {
    console.error("ESSENSE Telegram function:",response.status,result);
    throw new Error(result?.error || `Помилка сервера (${response.status}).`);
  }
  if(result?.error || result?.ok===false) throw new Error(result.error || "Не вдалося надіслати замовлення.");

  // Count a promo redemption only after Telegram accepted the order.
  if(appliedPromo){
    const {data:redeemed,error:redeemError}=await promoDb.rpc("redeem_essense_promo",{p_code:appliedPromo.code});
    if(redeemError||redeemed!==true) console.warn("ESSENSE promo redemption was not recorded:",redeemError||redeemed);
  }
  // Clear the purchased cart only after the server confirms success.
  appliedPromo=null;$("#promoInput").value="";$("#promoFeedback").textContent="";
  cart=[];
  selectedGiftIds=[];
  renderCart();
  $("#orderSuccess").hidden=false;
  $("#checkoutForm").hidden=true;
  $("#cartView").hidden=true;
 } catch(err) {
  console.error("ESSENSE Telegram order error:",err);
  const errorText=err?.name==="AbortError"
    ? "Сервер не відповів за 20 секунд. Перевірте Telegram перед повторною спробою, щоб не створити дубль."
    : (err?.message || "Не вдалося надіслати замовлення. Спробуйте ще раз.");
  toast(errorText);
 } finally {
  if(submitButton){submitButton.disabled=false;submitButton.textContent=originalButtonText;}
 }
});
render();
}

async function loadEssenseProducts() {
  // Якщо Supabase ще не налаштований або тимчасово недоступний,
  // магазин автоматично використає локальний products.json.
  try {
    const cfg = window.ESSENSE_SUPABASE_URL && window.ESSENSE_SUPABASE_PUBLISHABLE_KEY;
    const sdk = window.supabase && window.supabase.createClient;
    if (!cfg || !sdk) throw new Error("Supabase config/SDK is not available");

    const client = window.supabase.createClient(
      window.ESSENSE_SUPABASE_URL,
      window.ESSENSE_SUPABASE_PUBLISHABLE_KEY
    );
    const { data, error } = await client
      .from("products")
      .select("*")
      .order("id", { ascending: true });

    if (error) throw error;
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Supabase повернув порожній каталог");
    }

    // Supabase є основним джерелом каталогу: ціни та зміни з адмін-панелі
    // мають одразу відображатися на сайті. products.json використовується
    // лише як резерв, якщо Supabase недоступний або повернув помилку.

    products = data.map((p) => {
      let image = p.image || "";
      if (image && !/^https?:\/\//i.test(image)) {
        const { data: publicImage } = client.storage
          .from(window.ESSENSE_SUPABASE_BUCKET || "perfume-images")
          .getPublicUrl(image.replace(/^\/+/, ""));
        image = publicImage.publicUrl;
      }
      return { ...p, image };
    });

    console.info("ESSENSE: каталог завантажено із Supabase:", products.length);
    startShop();
  } catch (supabaseError) {
    console.warn("ESSENSE: Supabase недоступний, завантажую резервний products.json.", supabaseError);
    fetch("./products.json", { cache: "no-store" })
      .then(response => {
        if (!response.ok) throw new Error("Не вдалося завантажити products.json");
        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error("products.json має містити масив товарів");
        products = data;
        startShop();
      })
      .catch(error => {
        console.warn("ESSENSE: використовую вбудований резервний список товарів.", error);
        startShop();
      });
  }
}
loadEssenseProducts();
// ESSENSE — легкий сніг
(() => {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let w, h;
  const flakes = Array.from({length: 25}, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.5 + 0.7,
    speed: Math.random() * 0.5 + 0.3
  }));

  function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
  }

  function snow() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,.75)";
    flakes.forEach(f => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      f.y += f.speed;
      f.x += 0.2;
      if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
    });
    requestAnimationFrame(snow);
  }

  resize();
  window.addEventListener("resize", resize);
  snow();
})();
