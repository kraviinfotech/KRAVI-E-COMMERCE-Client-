"use client";
import { useState } from "react";
import { Truck, Gift, MapPin, Headphones, Phone, Search, User, Heart, ShoppingCart, Menu, ChevronDown, ChevronUp, House, Tag, ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Package, Award, SlidersHorizontal, Star } from "lucide-react";

const cats = ["Men's Fashion","Women's Fashion","Kids' Wear","Footwear","Electronics","Beauty & Personal Care","Grocery & Essentials","Home & Kitchen","Accessories"];
const filters = [["Fashion","2,418"],["Footwear","1,026"],["Electronics","3,540"],["Beauty & Personal Care","1,987"],["Grocery & Essentials","2,203"],["Home & Kitchen","1,740"],["Accessories","980"]];
const tabs = ["All","Fashion","Footwear","Electronics","Beauty","Grocery","Home & Kitchen","Accessories"];
const products = [
  ["Men's Denim Jacket","Stylish & Comfortable",1799,2999,40,"4.5","1.2k","Fashion"],
  ["Sports Running Shoes","Lightweight & Durable",2599,3999,35,"4.6","2.3k","Footwear"],
  ["Wireless Headphones","Deep Bass | 40H Playtime",2159,2999,28,"4.4","3.1k","Electronics"],
  ["Face Care Combo","Cleanse | Hydrate | Protect",1099,1999,45,"4.7","4.8k","Beauty"],
  ["Smartwatch Pro","Fitness | Calls | Health",3499,4999,30,"4.5","2.1k","Electronics"],
  ["Digital Air Fryer 4.5L","Healthy & Oil-Free Cooking",4799,7999,40,"4.5","1.9k","Home & Kitchen"],
] as const;
const perks = [[Truck,"Fast & Reliable Delivery","Across India"],[ShieldCheck,"Secure Payments","100% Safe & Encrypted"],[Package,"Easy Returns","Within 7 Days"],[Award,"Genuine Products","Trusted Brands"],[Headphones,"Dedicated Support","We're Here to Help"]] as const;
const rs = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function Home() {
  const [tab, setTab] = useState("All");
  const [checked, setChecked] = useState<string[]>([]);
  const [max, setMax] = useState(50000);
  const [cart, setCart] = useState(0);
  const [wish, setWish] = useState<string[]>([]);
  const toggle = (l: string[], v: string) => l.includes(v) ? l.filter(x => x !== v) : [...l, v];
  const shown = products.filter(p => (tab === "All" || p[7] === tab) && p[2] <= max &&
    (!checked.length || checked.some(c => c.startsWith(p[7]))));

  return (<>
    <div className="top">
      <span><Truck/>Free Delivery on Orders Above ₹999</span><i/>
      <span><Gift/>New User Offer: Get 10% OFF – Code: <b>CNNEW10</b></span>
      <span className="push"><MapPin/>Track Order</span><i/><span><Headphones/>Help &amp; Support</span><i/><span><Phone/>+91 98765 43210</span>
    </div>
    <header>
      <img src="/logo.png" alt="CartNova" width={247} />
      <div className="search"><Search/><input aria-label="Search" placeholder="Search for clothing, electronics, beauty, groceries and more..."/><button aria-label="Search"><Search/></button></div>
      <div className="acct"><User size={34}/><span>Hello, Sign In<br/>My Account</span></div>
      <div className="acct"><Heart size={30}/><b>Wishlist</b></div>
      <div className="acct cart"><ShoppingCart size={34}/><em>{cart}</em><span>My Cart</span></div>
    </header>
    <nav>
      <button className="allcat"><Menu/>All Categories<ChevronDown className="push"/></button>
      <a className="on" href="#"><House/>Home</a>
      {["Fashion","Footwear","Electronics","Beauty & Personal Care","Grocery & Essentials","Home & Kitchen","Accessories"].map(n => <a key={n} href="#">{n}<ChevronDown/></a>)}
      <a className="btn deals" href="#"><Tag/>Deals</a>
    </nav>
    <main>
      <section className="banners">
        <div className="hero">
          <img src="/hero.png" alt="Couple with shopping bags"/>
          <div className="copy">
            <p className="kicker">New Season Collection</p>
            <h1>Upgrade Your<br/>Lifestyle</h1>
            <p>Fashion • Electronics • Beauty • Grocery • Home</p>
            <a className="btn" href="#trending">Shop Now <ArrowRight/></a>
          </div>
          <button className="arrow l" aria-label="Previous"><ChevronLeft/></button><button className="arrow r" aria-label="Next"><ChevronRight/></button>
          <div className="dots"><s/><s/><s/><s/></div>
        </div>
        <div className="deal">
          <img src="/deal.png" alt=""/>
          <h2>Mega Deal Days</h2><p>Up to</p><strong>60% OFF</strong><p>On Top Brands</p>
          <a className="btn" href="#trending">Explore Deals <ArrowRight/></a>
        </div>
      </section>
      <section className="perks">{perks.map(([I,t,s]) => <div key={t}><I size={42}/><span><b>{t}</b><br/>{s}</span></div>)}</section>
      <div className="body">
        <aside>
          <h3><SlidersHorizontal/>Filters</h3>
          <h4>Category<ChevronUp className="push"/></h4>
          {filters.map(([n,c]) => <label key={n}><input type="checkbox" checked={checked.includes(n)} onChange={() => setChecked(toggle(checked,n))}/>{n} <small>({c})</small></label>)}
          <h4 className="price">Price Range<ChevronUp className="push"/></h4>
          <input type="range" aria-label="Maximum price" min={0} max={50000} step={500} value={max} onChange={e => setMax(+e.target.value)}/>
          <div className="range"><span>₹0</span><span>{rs(max)}{max === 50000 && "+"}</span></div>
        </aside>
        <div className="content">
          <div className="head"><h2>Shop by Category</h2><a className="push" href="#">View All Categories <ArrowRight/></a></div>
          <div className="cats">{cats.map((c,i) => <a key={c} href="#"><img src={`/cat${i}.png`} alt=""/><span>{c}</span></a>)}</div>
          <div className="head" id="trending"><h2>Trending Products</h2>
            {tabs.map(t => <button key={t} className={"tab" + (tab === t ? " on" : "")} onClick={() => setTab(t)}>{t}</button>)}
            <a className="push" href="#">View All <ArrowRight/></a></div>
          <div className="row">
            <div className="products">
              {shown.map(p => { const i = products.indexOf(p); return (
                <article key={p[0]}>
                  <mark>{p[4]}% OFF</mark>
                  <button className="heart" aria-label="Wishlist" aria-pressed={wish.includes(p[0])} onClick={() => setWish(toggle(wish,p[0]))}><Heart fill={wish.includes(p[0]) ? "currentColor" : "none"}/></button>
                  <img src={`/p${i}.png`} alt={p[0]}/>
                  <b>{p[0]}</b><small>{p[1]}</small>
                  <div><strong>{rs(p[2])}</strong> <del>{rs(p[3])}</del></div>
                  <div><Star className="star"/><b>{p[5]}</b> ({p[6]})</div>
                  <button className="btn" onClick={() => setCart(cart+1)}><ShoppingCart/>Add to Cart</button>
                </article>); })}
              {!shown.length && <p>No products match. Clear a filter to see more.</p>}
            </div>
            <a className="promo" href="#"><img src="/home.png" alt="Home & Kitchen Essentials, up to 50% off. Shop now"/></a>
          </div>
        </div>
      </div>
    </main>
  </>);
}
