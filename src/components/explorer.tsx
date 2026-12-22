"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, MapPin, Menu, Search, X } from "lucide-react";

type Place = { name: string; category: string; description: string; address: string; hours: string; image: string };
const asset = "https://www.figma.com/api/mcp/asset/b392b8db-0ae4-4b2b-9659-2d15aa86a4f3/";
const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
const places: Place[] = [
  { name: "Wild Garden Café", category: "Cafés", description: "Coffee and a meal in Amethyst’s leafy garden on Whites Road.", address: "Royapettah", hours: "", image: photo("photo-1445116572660-236099ec97a0") },
  { name: "Semmozhi Poonga", category: "Parks", description: "A botanical garden with shady paths off bustling Cathedral Road.", address: "Teynampet", hours: "", image: photo("photo-1441974231531-c6227db76b6e") },
  { name: "Higginbothams", category: "Bookshop", description: "Browse books inside the historic flagship store on Anna Salai.", address: "Anna Salai", hours: "", image: photo("photo-1507842217343-583bb7270b66") },
  { name: "Writer’s Café", category: "Cafés", description: "A café on Peters Road where you can browse books over coffee.", address: "Gopalapuram", hours: "", image: photo("photo-1554118811-1e0d58224f24") },
  { name: "Nageswara Rao Park", category: "Parks", description: "A neighborhood park with walking paths and a children’s play area.", address: "Mylapore", hours: "", image: photo("photo-1519331379826-f10be5486c6f") },
  { name: "Kalpa Druma", category: "Shops", description: "Discover thoughtful finds and local favorites in a welcoming shop.", address: "Alwarpet", hours: "", image: "8733ea3d937c5255.png" },
  { name: "Phoenix Marketcity", category: "Shops", description: "A destination for shopping, dining, and a day out in the city.", address: "Velachery", hours: "", image: "6d4e6ea3394c046f.png" },
  { name: "Nalli Silks", category: "Clothing", description: "Explore a celebrated Chennai silk and clothing store.", address: "T. Nagar", hours: "", image: "045c20900fd5c924.png" },
  { name: "Express Avenue Food Court", category: "Food courts", description: "Find a table and a bite from a range of city favorites.", address: "Royapettah", hours: "", image: "105e35afbc850c07.png" },
  { name: "Taj Connemara", category: "Stays", description: "A landmark Chennai stay with a gracious sense of history.", address: "Binny Road", hours: "", image: "0cbda27b75d64e0c.png" },
  { name: "Broad Lands", category: "Stays", description: "A characterful place to stay in the heart of the city.", address: "Triplicane", hours: "", image: "94a0fbbeae055398.png" },
  { name: "Naturals Salon", category: "Salons", description: "A neighborhood spot for a little time to yourself.", address: "Mylapore", hours: "", image: "1b8e7c46697eb798.png" },
  { name: "GRT Jewellers", category: "Shops", description: "Browse jewelry and thoughtful gifts in a Chennai favorite.", address: "T. Nagar", hours: "", image: "9cb3bd6f94a4e6c7.png" },
  { name: "Croma", category: "Shops", description: "Explore useful tech and everyday electronics.", address: "Adyar", hours: "", image: "c1ad554dde7af202.png" },
  { name: "ITC Grand Chola", category: "Stays", description: "A grand Chennai landmark offering a memorable city stay.", address: "Guindy", hours: "", image: "0cbda27b75d64e0c.png" },
  { name: "VR Chennai", category: "Shops", description: "Shopping, food, and entertainment together in Anna Nagar.", address: "Anna Nagar", hours: "", image: "6d4e6ea3394c046f.png" },
  { name: "Pothys Boutique", category: "Clothing", description: "Discover clothing and textiles at a much-loved local store.", address: "T. Nagar", hours: "", image: "045c20900fd5c924.png" },
  { name: "The Leela Palace Chennai", category: "Stays", description: "A waterfront hotel with views across the Bay of Bengal.", address: "MRC Nagar", hours: "", image: "94a0fbbeae055398.png" },
  { name: "PVR Sathyam Cinemas", category: "Cinemas", description: "Catch a film at one of Chennai’s best-known cinemas.", address: "Royapettah", hours: "", image: "105e35afbc850c07.png" },
  { name: "PVR Palazzo", category: "Cinemas", description: "Make a movie night part of your Chennai exploring.", address: "Velachery", hours: "", image: "105e35afbc850c07.png" },
  { name: "Rohini Silver Screens", category: "Cinemas", description: "A neighborhood cinema with a long local following.", address: "Koyambedu", hours: "", image: "105e35afbc850c07.png" },
  { name: "Trends", category: "Clothing", description: "Browse everyday fashion and seasonal finds.", address: "Adyar", hours: "", image: "045c20900fd5c924.png" },
  { name: "Easybuy", category: "Clothing", description: "Find easygoing styles for the whole family.", address: "Velachery", hours: "", image: "045c20900fd5c924.png" },
  { name: "Max Fashion", category: "Clothing", description: "Everyday clothing and accessories for all ages.", address: "Anna Nagar", hours: "", image: "045c20900fd5c924.png" },
  { name: "Zudio", category: "Clothing", description: "Colorful, affordable finds for a wardrobe refresh.", address: "T. Nagar", hours: "", image: "045c20900fd5c924.png" },
  { name: "Unlimited Fashion", category: "Clothing", description: "Explore casual styles and useful everyday pieces.", address: "Porur", hours: "", image: "045c20900fd5c924.png" },
  { name: "Style Union", category: "Clothing", description: "Discover contemporary styles and new-season picks.", address: "Adyar", hours: "", image: "045c20900fd5c924.png" },
  { name: "Westside", category: "Clothing", description: "A broad selection of fashion, home, and beauty finds.", address: "Velachery", hours: "", image: "045c20900fd5c924.png" },
  { name: "Pantaloons", category: "Clothing", description: "Shop clothing and accessories for every day.", address: "Anna Nagar", hours: "", image: "045c20900fd5c924.png" },
  { name: "Lifestyle", category: "Clothing", description: "Browse fashion, beauty, and accessories in one stop.", address: "T. Nagar", hours: "", image: "045c20900fd5c924.png" },
];
const filters = ["All places", "Cafés", "Parks", "Shops", "Stays", "Salons", "Food courts", "Cinemas", "Clothing"];
const uniquePhotos = [
  "photo-1445116572660-236099ec97a0", "photo-1441974231531-c6227db76b6e", "photo-1507842217343-583bb7270b66", "photo-1554118811-1e0d58224f24", "photo-1519331379826-f10be5486c6f", "photo-1441986300917-64674bd600d8", "photo-1528698827591-e19ccd7bc23d", "photo-1503342217505-b0a15ec3261c", "photo-1555396273-367ea4eb4db5", "photo-1566073771259-6a8506099945", "photo-1511895426328-dc8714191300", "photo-1560066984-138dadb4c035", "photo-1515562141207-7a88fb7ce338", "photo-1526738549149-8e07eca6c147", "photo-1542314831-068cd1dbfeeb", "photo-1519567241046-7f570eee3ce6", "photo-1515886657613-9f3515b0c78f", "photo-1571896349842-33c89424de2d", "photo-1489599849927-2ee91b3a0a6a", "photo-1478720568477-152d9b164e26", "photo-1517604931442-7e0c8ed2963c", "photo-1490481651871-ab68de25d43d", "photo-1529139574466-a303027c1d8b", "photo-1483985988355-763728e1935b", "photo-1515372039744-b8f02a3ae446", "photo-1525507119028-ed4c629a60a3", "photo-1503342217505-b0a15ec3261c", "photo-1490481651871-ab68de25d43d", "photo-1515886657613-9f3515b0c78f", "photo-1523381210434-271e8be1f52b"
];

function fallbackImage(place: Place) {
  const hue = [...place.name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360;
  const label = place.category === "Cafés" ? "Cafe" : place.category;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 500"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${hue} 32% 42%)"/><stop offset="1" stop-color="hsl(${(hue + 45) % 360} 38% 20%)"/></linearGradient></defs><rect width="900" height="500" fill="url(#g)"/><circle cx="735" cy="120" r="145" fill="#fff" opacity=".1"/><path d="M0 390Q220 280 450 390T900 370V500H0Z" fill="#fff" opacity=".12"/><text x="54" y="400" fill="white" font-family="Arial,sans-serif" font-size="36" font-weight="600">${place.name.replace(/[&<>]/g, " ")}</text><text x="56" y="444" fill="white" opacity=".8" font-family="Arial,sans-serif" font-size="18">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function PlaceCard({ place, featured = false }: { place: Place; featured?: boolean }) {
  const imageIndex = places.findIndex((item) => item.name === place.name);
  const image = photo(uniquePhotos[imageIndex] ?? "photo-1441986300917-64674bd600d8");
  const [imageSrc, setImageSrc] = useState(image);
  return <article className="overflow-hidden rounded-2xl border border-[#dbdbce] bg-[#fffdf8]">
    <div className={`relative ${featured ? "h-[205px]" : "h-[174px]"}`}><img src={imageSrc} onError={() => setImageSrc(fallbackImage(place))} alt={`${place.name} — ${place.category}`} className="h-full w-full object-cover" /></div>
    <div className="flex min-h-[247px] flex-col items-start p-[21px]">
      <span className={`rounded-full px-[9px] py-1 text-[11px] font-semibold ${place.category === "Parks" ? "bg-[#e6ecde] text-[#294d3b]" : "bg-[#f3e6d9] text-[#93472f]"}`}>{place.category === "Cafés" ? "Café" : place.category === "Parks" ? "Park" : place.category === "Shops" ? "Shop" : place.category}</span>
      <h3 className="mt-3 font-[family-name:var(--font-lora)] text-[25px] leading-8 text-[#24372c]">{place.name}</h3>
      <p className="mt-1 min-h-11 text-sm leading-[22px] text-[#4d594e]">{place.description}</p>
      <div className="mt-3 space-y-1.5 text-[13px] text-[#4d594e]"><p className="flex items-center gap-[7px]"><MapPin size={15} className="text-[#294d3b]" />{place.address}</p>{place.hours && <p className="flex items-center gap-[7px]"><Clock3 size={15} className="text-[#294d3b]" />{place.hours}</p>}</div>
      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address}, Chennai, Tamil Nadu, India}`)}`} target="_blank" rel="noreferrer" className="mt-auto flex items-center gap-1 pt-3 text-[13px] font-semibold text-[#294d3b] underline underline-offset-2">Get directions <ArrowUpRight size={14} /></a>
    </div>
  </article>;
}

export default function Explorer() {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("All places"); const [menuOpen, setMenuOpen] = useState(false);
  const visible = useMemo(() => places.filter(p => (category === "All places" || p.category === category) && `${p.name} ${p.category} ${p.description} ${p.address}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  return <main className="min-h-screen bg-[#fffaf2] text-[#24372c]">
    <header className="border-b border-[#dcdccf] bg-[#faf7ef]"><div className="mx-auto flex h-[79px] max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-24">
      <a href="#home" className="flex items-center gap-2.5"><span className="grid size-8 place-items-center rounded-[9px] bg-[#294d3b] text-white"><MapPin size={18} /></span><span className="font-[family-name:var(--font-lora)] text-[23px]">The Explorer</span></a>
      <button aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)} className="rounded-md p-2 md:hidden">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={`${menuOpen ? "absolute left-0 right-0 top-[78px] z-20 flex border-b bg-[#faf7ef] px-6 py-5" : "hidden"} flex-col gap-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}><a className="font-semibold text-[#93472f]" href="#home" onClick={() => setMenuOpen(false)}>Home</a><a href="#places" onClick={() => setMenuOpen(false)}>Places</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></nav>
    </div></header>
    <section id="home" className="bg-[#faf7ef]"><div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-14 sm:px-10 lg:grid-cols-[1fr_1fr] lg:gap-[72px] lg:px-24 lg:py-[50px]">
      <div><p className="flex items-center gap-2 text-[11px] font-semibold tracking-[1.8px] text-[#93472f]"><span className="h-px w-[22px] bg-[#93472f]" />THE CHENNAI GUIDE</p><h1 className="mt-6 font-[family-name:var(--font-lora)] text-[clamp(48px,6vw,66px)] leading-[1.1]">Get to know<br /><em className="text-[#294d3b]">Chennai.</em></h1><p className="mt-6 max-w-[440px] text-lg leading-[29px] text-[#4d594e]">Find a garden café in Royapettah, browse for books on Anna Salai, or take a morning walk in Mylapore.</p><a href="#places" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#294d3b] px-[19px] py-[13px] text-sm font-semibold text-white">Browse places <ArrowRight size={18} /></a></div>
      <figure><img src={`${asset}6056fb7f14f35539.png`} alt="Chennai neighborhood placeholder" className="h-[280px] w-full rounded-[22px] object-cover sm:h-[382px]" /><figcaption className="mt-2 flex justify-between text-[10px] font-semibold tracking-[1.2px]"><span className="text-[#294d3b]">CHENNAI, TAMIL NADU</span><span className="text-[#4d594e]">PLACEHOLDER PHOTO</span></figcaption></figure>
    </div></section>
    <section className="bg-[#f4eee2] px-5 py-14 sm:px-10 lg:px-24"><div className="mx-auto max-w-[1248px]"><SectionTitle number="01 / LOCAL FAVORITES" title="Featured places" subtitle="A garden café, a botanical garden, and a storied bookshop." /><div className="mt-7 grid gap-5 md:grid-cols-3">{places.slice(0, 3).map(p => <PlaceCard key={p.name} place={p} featured />)}</div></div></section>
    <section id="places" className="px-5 py-14 sm:px-10 lg:px-24"><div className="mx-auto max-w-[1248px]"><SectionTitle number="02 / THE DIRECTORY" title="Find a place to go" subtitle="Search by place or neighborhood, or browse by category." />
      <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center"><label className="flex h-[46px] items-center gap-3 rounded-lg border border-[#dcdccf] bg-white px-4 lg:w-[408px]"><Search size={19} className="text-[#4d594e]" /><input aria-label="Search places" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search Chennai places" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#7a8178]" />{query && <button aria-label="Clear search" onClick={() => setQuery("")}><X size={16} /></button>}</label>
        <div className="flex gap-2 overflow-x-auto pb-1">{filters.map(f => <button key={f} onClick={() => setCategory(f)} className={`h-[44px] shrink-0 rounded-full border px-4 text-sm transition ${category === f ? "border-[#294d3b] bg-[#294d3b] text-white" : "border-[#dcdccf] bg-[#fffdf8] text-[#24372c] hover:border-[#294d3b]"}`}>{f}</button>)}</div></div>
      <p className="mt-5 text-sm text-[#697267]">{visible.length} {visible.length === 1 ? "place" : "places"} to explore</p><div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map(p => <PlaceCard key={p.name} place={p} />)}</div>{visible.length === 0 && <div className="rounded-2xl border border-dashed border-[#c8c9bd] py-16 text-center text-[#4d594e]">No places found. Try another search.</div>}</div></section>
    <section id="about" className="bg-[#e9ede3] px-5 py-16 sm:px-10 lg:px-24"><div className="mx-auto grid max-w-[1248px] items-center gap-8 md:grid-cols-[1fr_auto]"><div><p className="text-[11px] font-semibold tracking-[1.6px] text-[#93472f]">03 / AROUND THE CORNER</p><h2 className="mt-3 font-[family-name:var(--font-lora)] text-4xl">Chennai is made of little things.</h2><p className="mt-4 max-w-2xl leading-7 text-[#4d594e]">From a garden café in Royapettah to a bookshop on Anna Salai, The Explorer helps you find the places that make Chennai yours.</p></div><a href="#places" className="inline-flex items-center gap-2 rounded-full border border-[#294d3b] px-5 py-3 font-semibold text-[#294d3b]">Explore the guide <ArrowDown size={17} /></a></div></section>
    <section id="contact" className="px-5 py-16 sm:px-10 lg:px-24"><div className="mx-auto flex max-w-[1248px] flex-col gap-6 rounded-2xl bg-[#294d3b] p-8 text-[#fffaf2] sm:p-12 md:flex-row md:items-center md:justify-between"><div><p className="text-[11px] font-semibold tracking-[1.6px] text-[#e7b89c]">04 / SAY HELLO</p><h2 className="mt-2 font-[family-name:var(--font-lora)] text-3xl">Know a good place?</h2><p className="mt-2 max-w-xl leading-7 text-[#e4e9df]">Tell us about the neighborhood favorite we should add to the guide.</p></div><a className="inline-flex items-center gap-2 self-start rounded-full bg-[#fffaf2] px-5 py-3 font-semibold text-[#294d3b] md:self-center" href="mailto:hello@example.com">hello@example.com <ArrowRight size={17} /></a></div></section>
    <footer className="border-t border-[#dcdccf] bg-[#faf7ef] px-5 py-6 sm:px-10 lg:px-24"><div className="mx-auto flex max-w-[1248px] flex-col gap-2 text-sm text-[#697267] sm:flex-row sm:items-center sm:justify-between"><span className="font-[family-name:var(--font-lora)] text-lg text-[#24372c]">The Explorer</span><span>Your local guide to cafés, parks, shops, and more.</span><span>A little guide to Chennai, Tamil Nadu.</span></div></footer>
  </main>;
}
function SectionTitle({ number, title, subtitle }: { number: string; title: string; subtitle: string }) { return <div><p className="text-[11px] font-semibold tracking-[1.6px] text-[#93472f]">{number}</p><h2 className="mt-2 font-[family-name:var(--font-lora)] text-[clamp(34px,4vw,45px)] leading-tight">{title}</h2><p className="mt-2 text-[#4d594e]">{subtitle}</p></div>; }
