"use client";
import {useMemo,useState} from "react";
import {IMAGES} from "./images";
const GOVS=[["القاهرة","Cairo",60],["الجيزة","Giza",60],["القليوبية","Qalyubia",65],["الإسكندرية","Alexandria",75],["البحيرة","Beheira",80],["الغربية","Gharbia",75],["المنوفية","Monufia",75],["الدقهلية","Dakahlia",80],["دمياط","Damietta",85],["بورسعيد","Port Said",85],["الإسماعيلية","Ismailia",80],["السويس","Suez",80],["الشرقية","Sharqia",75],["كفر الشيخ","Kafr El Sheikh",85],["الفيوم","Fayoum",85],["بني سويف","Beni Suef",90],["المنيا","Minya",100],["أسيوط","Asyut",110],["سوهاج","Sohag",115],["قنا","Qena",125],["الأقصر","Luxor",135],["أسوان","Aswan",145],["البحر الأحمر","Red Sea",150],["الوادي الجديد","New Valley",160],["مطروح","Matrouh",140],["شمال سيناء","North Sinai",150],["جنوب سيناء","South Sinai",160]];
const PRODUCTS=[{"id": "j1", "img": "j1", "cat": "looks", "price": 750, "real": 1, "tag": 1, "tagAr": "لوك 20 ديسمبر", "tagEn": "20 Dec look", "ar": "هودي أسود بياقة فرو — من اللوك الأسود الكامل", "en": "Black fur-hood zip hoodie — from the all-black look"}, {"id": "j2", "img": "j2", "cat": "looks", "price": 450, "real": 1, "tag": 1, "tagAr": "الأكثر تفاعلًا", "tagEn": "Most loved", "ar": "جيبة كاروهات بلاك آند وايت — من لوك التوب الأسود", "en": "Black-and-white plaid skirt — from the black-top look"}, {"id": "j3", "img": "j3", "cat": "looks", "price": 650, "real": 1, "tag": 0, "tagAr": "", "tagEn": "", "ar": "جاكيت هودي منقوش — من لوك الجينز الأسود الواسع", "en": "Patterned hooded jacket — from the black wide-jeans look"}, {"id": "j4", "img": "j4", "cat": "tops", "price": 450, "real": 1, "tag": 1, "tagAr": "New Arrival", "tagEn": "New Arrival", "ar": "شال تريكو قصير بني بأكمام بالون", "en": "Brown cropped knit shrug, balloon sleeves"}, {"id": "j5", "img": "j5", "cat": "tops", "price": 550, "real": 0, "tag": 1, "tagAr": "New Arrival", "tagEn": "New Arrival", "ar": "سويت شيرت عنابي بياقة غير متماثلة", "en": "Burgundy asymmetric-collar sweatshirt"}, {"id": "j6", "img": "j6", "cat": "looks", "price": 550, "real": 1, "tag": 0, "tagAr": "", "tagEn": "", "ar": "بنطلون أسود واسع بخصر عالي — من لوك الفرو الأسود", "en": "Black high-waist flare trousers — from the black fur look"}];
const T={"ar": {"dir": "rtl", "ribbon": "نسخة تجريبية (Demo) لمتجر JURY — ليست المتجر الرسمي، ولا تُنفَّذ طلبات حقيقية من هذه الصفحة", "shop": "التسوق", "story": "حكاية JURY", "help": "الشحن والدفع", "cart": "السلة", "lang": "EN", "kicker": "Women’s Wear · مصر · توصيل لكل المحافظات", "h1a": "اللوك كامل في صورة واحدة.", "h1b": "والسعر مكتوب عليه.", "sub": "JURY بيرتّبلك الأوتفيت كله: القطعة، البنطلون، الشنطة والشوز — زي ما بتشوفيه على إنستجرام. هنا تختاري المقاس وتطلبي على طول، من غير ما تستني رد الرسايل.", "cta1": "شوفي اللوكس", "cta2": "إزاي أطلب؟", "t1": "46K", "t1s": "متابعة على إنستجرام", "t2": "مصر", "t2s": "براند ملابس نسائية", "t3": "27 محافظة", "t3s": "توصيل لكل مصر", "t4": "عند الاستلام", "t4s": "أو إنستاباي / كارت", "shopH": "لوكس الشتا", "shopSub": "صور حقيقية من بوستات JURY. الأسعار المكتوبة على الصور نفسها هي أسعار القطعة؛ وأي سعر مش مكتوب على الصورة متعلّم عليه «تقديري — Demo».", "all": "الكل", "looks": "لوكس كاملة", "tops": "قطع فوق", "est": "سعر تقديري — Demo", "real": "السعر من الصورة", "add": "ضيفي للسلة", "added": "اتضاف ✓", "egp": "ج.م", "storyH": "مين JURY؟", "storyP": "JURY براند ملابس نسائية مصري، شعارها «Everyday looks, elevated». بدل صور القطع لوحدها، كل بوست لوك كامل مرتّب على خلفية بيضا والسعر مكتوب جنب كل قطعة — والطلب كان بيتم من رسايل إنستجرام. المتجر التجريبي ده بيحوّل نفس اللوكس لطلب مباشر بالمقاس والعنوان والدفع.", "helpH": "المقاسات والشحن والدفع", "helpP": "المقاسات S لحد XL. الشحن لكل محافظات مصر الـ27 وبيتحسب حسب المحافظة في صفحة الطلب. الدفع عند الاستلام، أو إنستاباي، أو كارت (تجريبي في النسخة دي — مش هيتخصم أي مبلغ).", "cartH": "سلتك", "empty": "السلة فاضية… اللوك مستنيكي", "subtotal": "المجموع الفرعي", "shipping": "الشحن", "total": "الإجمالي", "shipLater": "بيتحسب في صفحة الطلب", "checkout": "كمّلي الطلب", "remove": "شيلي", "cont": "كمّلي تسوق", "coH": "إتمام الطلب", "name": "الاسم بالكامل", "mobile": "رقم الموبايل", "email": "الإيميل", "gov": "المحافظة", "govPh": "اختاري المحافظة", "city": "المدينة / المركز", "area": "الحي / المنطقة", "street": "الشارع ورقم العمارة والشقة", "notes": "ملاحظات (اختياري)", "payH": "طريقة الدفع", "cod": "الدفع عند الاستلام", "instapay": "إنستاباي (InstaPay)", "card": "كارت بنكي — تجريبي", "cardNote": "في النسخة التجريبية دي مش هيتخصم أي مبلغ من الكارت.", "place": "أكّدي الطلب", "back": "رجوع للمتجر", "eName": "اكتبي الاسم", "eMobile": "رقم مصري صحيح: 01 وبعده 9 أرقام", "eEmail": "إيميل صحيح مطلوب", "eGov": "اختاري المحافظة", "eCity": "اكتبي المدينة", "eArea": "اكتبي الحي", "eStreet": "اكتبي العنوان بالتفصيل", "okH": "الحكم صدر: طلبك وصل", "okP": "هنأكد معاكي على الموبايل قبل الشحن. ده رقم طلبك:", "okName": "الاسم", "okGov": "المحافظة", "okPay": "الدفع", "okTotal": "الإجمالي", "foot": "JURY — ملابس نسائية، مصر. نسخة تجريبية للعرض فقط وليست المتجر الرسمي؛ الأسعار المكتوبة على الصور من بوستات البراند، وما عدا ذلك تقديري، ولا تُنفَّذ طلبات حقيقية من هذه الصفحة.", "size": "المقاس"}, "en": {"dir": "ltr", "ribbon": "Demo store concept for JURY — not the official store; no real orders are fulfilled from this page", "shop": "Shop", "story": "About JURY", "help": "Shipping & payment", "cart": "Cart", "lang": "عربي", "kicker": "Women's Wear · Egypt · Nationwide delivery", "h1a": "The whole look in one photo.", "h1b": "With the price on it.", "sub": "JURY styles the full outfit for you — top, trousers, bag and shoes — exactly like the Instagram flat-lays. Here you pick a size and order straight away, no waiting on DM replies.", "cta1": "Shop the looks", "cta2": "How to order", "t1": "46K", "t1s": "Instagram followers", "t2": "Egypt", "t2s": "Women's wear brand", "t3": "27 governorates", "t3s": "Delivery across Egypt", "t4": "Cash on delivery", "t4s": "Or InstaPay / card", "shopH": "Winter looks", "shopSub": "Real photos from JURY posts. Prices printed on the photos are the piece prices; anything not printed is labelled estimated demo.", "all": "All", "looks": "Full looks", "tops": "Tops", "est": "Estimated demo price", "real": "Price from photo", "add": "Add to cart", "added": "Added ✓", "egp": "EGP", "storyH": "Who is JURY?", "storyP": "JURY is an Egyptian women's wear brand — 'Everyday looks, elevated.' Instead of single pieces, every post is a complete look laid out on white with the price beside each item, ordered through Instagram DMs. This demo turns those same looks into direct ordering with size, address and payment.", "helpH": "Sizes, shipping & payment", "helpP": "Sizes S to XL. Shipping to all 27 Egyptian governorates, calculated by governorate at checkout. Pay cash on delivery, InstaPay, or card (demo here — nothing is charged).", "cartH": "Your cart", "empty": "Your cart is empty… the look is waiting", "subtotal": "Subtotal", "shipping": "Shipping", "total": "Total", "shipLater": "Calculated at checkout", "checkout": "Checkout", "remove": "Remove", "cont": "Continue shopping", "coH": "Checkout", "name": "Full name", "mobile": "Mobile number", "email": "Email", "gov": "Governorate", "govPh": "Choose governorate", "city": "City / district", "area": "Area / neighbourhood", "street": "Street, building & flat", "notes": "Notes (optional)", "payH": "Payment method", "cod": "Cash on delivery", "instapay": "InstaPay", "card": "Bank card — demo", "cardNote": "In this demo version no amount is charged to any card.", "place": "Place order", "back": "Back to store", "eName": "Enter your name", "eMobile": "Valid Egyptian mobile: 01 + 9 digits", "eEmail": "Valid email required", "eGov": "Choose a governorate", "eCity": "Enter your city", "eArea": "Enter your area", "eStreet": "Enter your full address", "okH": "Verdict in: order received", "okP": "We will confirm on your mobile before shipping. Your order number:", "okName": "Name", "okGov": "Governorate", "okPay": "Payment", "okTotal": "Total due", "foot": "JURY — women's wear, Egypt. Demo concept only, not the official store; prices printed on photos come from the brand's posts, the rest are estimated, and no real orders are fulfilled here.", "size": "Size"}};
export default function Page(){
 const [lang,setLang]=useState("ar"); const t=T[lang];
 const [cart,setCart]=useState([]); const [sizes,setSizes]=useState({});
 const [view,setView]=useState("shop"); const [cat,setCat]=useState("all");
 const [form,setForm]=useState({name:"",mobile:"",email:"",gov:"",city:"",area:"",street:"",notes:"",pay:"cod"});
 const [errs,setErrs]=useState({}); const [order,setOrder]=useState(null); const [added,setAdded]=useState("");
 const ship=form.gov===""?0:GOVS[+form.gov][2];
 const sub=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const list=useMemo(()=>cat==="all"?PRODUCTS:PRODUCTS.filter(p=>p.cat===cat),[cat]);
 const add=p=>{const size=sizes[p.id]||"M";setCart(c=>{const k=p.id+size;const ex=c.find(i=>i.key===k);
   return ex?c.map(i=>i.key===k?{...i,qty:i.qty+1}:i):[...c,{key:k,id:p.id,size,qty:1,price:p.price,img:p.img,ar:p.ar,en:p.en}]});setAdded(p.id);setTimeout(()=>setAdded(""),1200);};
 const place=()=>{const e={};
   if(form.name.trim().length<3)e.name=t.eName;
   if(!/^01[0125][0-9]{8}$/.test(form.mobile.trim()))e.mobile=t.eMobile;
   if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))e.email=t.eEmail;
   if(form.gov==="")e.gov=t.eGov;
   if(!form.city.trim())e.city=t.eCity; if(!form.area.trim())e.area=t.eArea; if(form.street.trim().length<5)e.street=t.eStreet;
   setErrs(e); if(Object.keys(e).length)return;
   setOrder({no:"JURY-"+Math.floor(100000+Math.random()*900000),total:sub+ship}); setView("done"); window.scrollTo(0,0);};
 const F=(k,label,type="text",ph="")=>(<label className="fld"><span>{label}</span>
   <input type={type} value={form[k]} placeholder={ph} onChange={e=>setForm({...form,[k]:e.target.value})}/>
   {errs[k]&&<em>{errs[k]}</em>}</label>);
 return(<div dir={t.dir} lang={lang} className="wrap">
  <div className="ribbon">{t.ribbon}</div>
  <header className="top"><a className="logo" href="#" onClick={e=>{e.preventDefault();setView("shop");}}>JURY<span>.</span></a>
   <nav><a href="#shop" onClick={()=>setView("shop")}>{t.shop}</a><a href="#story" onClick={()=>setView("shop")}>{t.story}</a><a href="#help" onClick={()=>setView("shop")}>{t.help}</a></nav>
   <div className="topbtns"><button className="ghost" onClick={()=>setLang(lang==="ar"?"en":"ar")}>{t.lang}</button>
   <button className="cartbtn" onClick={()=>setView("cart")}>{t.cart} ({cart.reduce((s,i)=>s+i.qty,0)})</button></div></header>

  {view==="shop"&&(<main>
   <section className="hero"><div className="heroTx"><p className="kicker">{t.kicker}</p>
    <h1>{t.h1a}<br/><span>{t.h1b}</span></h1><p className="sub">{t.sub}</p>
    <div className="ctas"><a className="btn" href="#shop">{t.cta1}</a><a className="btn alt" href="#help">{t.cta2}</a></div>
    <div className="stats">{[[t.t1,t.t1s],[t.t2,t.t2s],[t.t3,t.t3s],[t.t4,t.t4s]].map((s,i)=>(<div key={i}><b>{s[0]}</b><small>{s[1]}</small></div>))}</div></div>
    <div className="heroImgs"><img src={IMAGES.hero} alt={t.h1a}/><img className="hero2" src={IMAGES.hero2} alt=""/></div></section>

   <section id="shop" className="shop"><h2>{t.shopH}</h2><p className="shopSub">{t.shopSub}</p>
    <div className="cats">{["all", "looks", "tops"].map(c=>(<button key={c} className={cat===c?"on":""} onClick={()=>setCat(c)}>{t[c]}</button>))}</div>
    <div className="grid">{list.map(p=>(<article className="card" key={p.id}>
      <div className="ph"><img src={IMAGES[p.img]} alt={lang==="ar"?p.ar:p.en}/>{p.tag&&<span className="tag">{lang==="ar"?p.tagAr:p.tagEn}</span>}</div>
      <h3>{lang==="ar"?p.ar:p.en}</h3>
      <p className="price">{p.price.toLocaleString()} {t.egp} <small>{p.real?t.real:t.est}</small></p>
      <div className="sizes"><span>{t.size}</span>{["S","M","L","XL"].map(s=>(<button key={s} className={(sizes[p.id]||"M")===s?"on":""} onClick={()=>setSizes({...sizes,[p.id]:s})}>{s}</button>))}</div>
      <button className="btn wide" onClick={()=>add(p)}>{added===p.id?t.added:t.add}</button></article>))}</div></section>

   <section id="story" className="band"><h2>{t.storyH}</h2><p>{t.storyP}</p></section>
   <section id="help" className="band alt2"><h2>{t.helpH}</h2><p>{t.helpP}</p></section>
  </main>)}

  {view==="cart"&&(<main className="panel"><h2>{t.cartH}</h2>
   {cart.length===0?<><p>{t.empty}</p><button className="btn" onClick={()=>setView("shop")}>{t.cont}</button></>:
   <>{cart.map(i=>(<div className="row" key={i.key}><img src={IMAGES[i.img]} alt=""/>
     <div className="rowTx"><b>{lang==="ar"?i.ar:i.en}</b><small>{t.size}: {i.size} · {i.price.toLocaleString()} {t.egp}</small></div>
     <div className="qty"><button onClick={()=>setCart(cart.map(x=>x.key===i.key?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button><span>{i.qty}</span>
     <button onClick={()=>setCart(cart.map(x=>x.key===i.key?{...x,qty:x.qty+1}:x))}>+</button></div>
     <button className="ghost" onClick={()=>setCart(cart.filter(x=>x.key!==i.key))}>{t.remove}</button></div>))}
    <div className="totals"><p><span>{t.subtotal}</span><b>{sub.toLocaleString()} {t.egp}</b></p>
    <p><span>{t.shipping}</span><b>{t.shipLater}</b></p></div>
    <button className="btn wide" onClick={()=>{setView("checkout");window.scrollTo(0,0);}}>{t.checkout}</button>
    <button className="ghost wide2" onClick={()=>setView("shop")}>{t.cont}</button></>}
  </main>)}

  {view==="checkout"&&(<main className="panel"><h2>{t.coH}</h2>
   <div className="form">{F("name",t.name)}{F("mobile",t.mobile,"tel","01xxxxxxxxx")}{F("email",t.email,"email","name@email.com")}
    <label className="fld"><span>{t.gov}</span><select value={form.gov} onChange={e=>setForm({...form,gov:e.target.value})}>
     <option value="">{t.govPh}</option>{GOVS.map((g,i)=>(<option key={i} value={i}>{lang==="ar"?g[0]:g[1]} — {g[2]} {t.egp}</option>))}</select>
     {errs.gov&&<em>{errs.gov}</em>}</label>
    {F("city",t.city)}{F("area",t.area)}{F("street",t.street)}{F("notes",t.notes)}</div>
   <h3>{t.payH}</h3><div className="pays">
    {[["cod",t.cod],["instapay",t.instapay],["card",t.card]].map(([v,l])=>(
     <label key={v} className={form.pay===v?"pay on":"pay"}><input type="radio" name="pay" checked={form.pay===v} onChange={()=>setForm({...form,pay:v})}/>{l}</label>))}
   </div>{form.pay==="card"&&<p className="note">{t.cardNote}</p>}
   <div className="totals"><p><span>{t.subtotal}</span><b>{sub.toLocaleString()} {t.egp}</b></p>
    <p><span>{t.shipping}</span><b>{ship?ship.toLocaleString()+" "+t.egp:t.shipLater}</b></p>
    <p className="grand"><span>{t.total}</span><b>{(sub+ship).toLocaleString()} {t.egp}</b></p></div>
   <button className="btn wide" onClick={place}>{t.place}</button>
   <button className="ghost wide2" onClick={()=>setView("shop")}>{t.back}</button></main>)}

  {view==="done"&&order&&(<main className="panel done"><h2>{t.okH}</h2><p>{t.okP}</p>
   <p className="orderno">{order.no}</p>
   <div className="totals"><p><span>{t.okName}</span><b>{form.name}</b></p>
   <p><span>{t.okGov}</span><b>{lang==="ar"?GOVS[+form.gov][0]:GOVS[+form.gov][1]}</b></p>
   <p><span>{t.okPay}</span><b>{form.pay==="cod"?t.cod:form.pay==="instapay"?t.instapay:t.card}</b></p>
   <p className="grand"><span>{t.okTotal}</span><b>{order.total.toLocaleString()} {t.egp}</b></p></div>
   <button className="btn" onClick={()=>{setCart([]);setView("shop");}}>{t.cont}</button></main>)}

  <footer>{t.foot}<br/><a href="https://www.instagram.com/jury.eg/" target="_blank" rel="noreferrer">Instagram @jury.eg</a></footer>
 </div>);}
