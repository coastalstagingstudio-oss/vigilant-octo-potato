
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Camera, GalleryHorizontal, Paintbrush, Sparkles, Clock, DollarSign, Download, Building2, Home, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const coastal = { teal:"#0E9BA4", deepTeal:"#0A6D74", seafoam:"#E6F3F3", sand:"#F6EFE7", navy:"#173A5E" };

const SectionTitle: React.FC<{eyebrow?: string; title: string; sub?: string}> = ({ eyebrow, title, sub }) => (
  <div className="max-w-3xl mx-auto text-center mb-10">
    {eyebrow && (<div className="text-sm tracking-wide uppercase font-semibold" style={{ color: coastal.teal }}>{eyebrow}</div>)}
    <h2 className="text-3xl md:text-4xl font-bold mt-2" style={{ color: coastal.navy }}>{title}</h2>
    {sub && <p className="mt-3 text-slate-600">{sub}</p>}
  </div>
);

const Wave = () => (
  <svg viewBox="0 0 1440 200" className="w-full" preserveAspectRatio="none" aria-hidden>
    <path fill={coastal.seafoam} d="M0,160L80,133.3C160,107,320,53,480,37.3C640,21,800,43,960,69.3C1120,96,1280,128,1360,144L1440,160L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z" />
  </svg>
);

function WorldwideGlobe() {
  return (
    <div className="aspect-video flex items-center justify-center rounded-3xl bg-gradient-to-br from-blue-100 via-cyan-100 to-teal-100 border border-slate-200">
      <div className="flex flex-col items-center text-center">
        <Globe className="w-16 h-16 text-teal-600 mb-3 animate-spin" style={{ animationDuration: '12s' }} />
        <h3 className="text-lg font-semibold text-slate-700">Worldwide Virtual Staging</h3>
        <p className="text-slate-600 text-sm max-w-md">
          We work with clients across every continent—from beachside cottages to city penthouses.
          Upload your photos, choose your style, and we’ll deliver beautifully staged images anywhere in the world.
        </p>
      </div>
    </div>
  );
}

function OrderAndPay() {
  const [pkg, setPkg] = React.useState("basic"); // basic | premium | str
  const [count, setCount] = React.useState<number>(6);
  const [styles, setStyles] = React.useState<string[]>(["Coastal"]);
  const [email, setEmail] = React.useState("");

  const PRICES = { basic: 35, premium: 60, str: 299 } as const;
  const ORDERS_EMAIL = "usseryken@gmail.com"; // change to your business inbox later

  const computeTotal = () => {
    if (pkg === "str") return PRICES.str; // flat up to 8 images
    const qty = Math.max(1, Number.isFinite(count) ? count : 1);
    return qty * (pkg === "basic" ? PRICES.basic : PRICES.premium);
  };
  const total = computeTotal();

  const onPkgChange = (val: string) => {
    setPkg(val);
    if (val === "str" && count > 8) setCount(8); // STR pack note
  };

  const sendOrderEmail = () => {
    const subject = `New Order — ${pkg.toUpperCase()}`;
    const details = [
      `Package: ${pkg}`,
      pkg === 'str' ? `Images: up to 8 (flat pack)` : `Images: ${count}`,
      `Styles: ${styles.join(', ') || 'n/a'}`,
      `Customer Email: ${email || 'n/a'}`,
      `Total: $${total.toFixed(2)}`
    ].join('\\n');
    const body = encodeURIComponent(`Order details\\n\\n${details}\\n\\n(Attached photos via site upload or follow‑up email.)`);
    const mailto = `mailto:${ORDERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailto;
  };

  return (
    <section id="order" className="py-20 px-6 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <Globe className="w-14 h-14 mx-auto text-teal-600 mb-4" />
        <h2 className="text-4xl font-bold text-slate-800">Place an Order & Pay Securely</h2>
        <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
          Choose a package, set the number of images, and send your order. We deliver staged images within 24–48 hours — worldwide.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-8">
            <form className="grid md:grid-cols-2 gap-6" onSubmit={(e)=>e.preventDefault()}>
              <div className="md:col-span-2">
                <label className="text-sm text-slate-600">Select Package</label>
                <select className="mt-1 w-full border rounded-xl p-3" value={pkg} onChange={(e)=>onPkgChange(e.target.value)}>
                  <option value="basic">Basic Virtual Staging — ${PRICES.basic} per image</option>
                  <option value="premium">Premium Custom Style — ${PRICES.premium} per image</option>
                  <option value="str">STR / Airbnb Pack — ${PRICES.str} (up to 8 images)</option>
                </select>
              </div>

              {pkg !== "str" ? (
                <div>
                  <label className="text-sm text-slate-600">Number of Images</label>
                  <Input type="number" min={1} value={Number.isFinite(count) ? count : 1} onChange={(e)=> setCount(parseInt(e.target.value || "1"))} placeholder="e.g., 6" />
                </div>
              ) : (
                <div className="text-sm text-slate-600">STR Pack includes up to 8 images (flat ${PRICES.str}).</div>
              )}

              <div>
                <label className="text-sm text-slate-600">Preferred Style(s)</label>
                <select multiple className="mt-1 w-full border rounded-xl p-3" value={styles} onChange={(e)=>{
                  const vals = Array.from(e.target.selectedOptions).map(o=>o.value);
                  setStyles(vals);
                }}>
                  {["Coastal","Modern","Farmhouse","Boho","Industrial","Luxury","Scandinavian","Desert","Mountain"].map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-slate-600">Your Email for Delivery</label>
                <Input placeholder="you@example.com" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-slate-600">Upload Room Photos</label>
                <input type="file" multiple accept="image/*" className="mt-2 w-full border rounded-xl p-3" />
              </div>

              <div className="md:col-span-2 flex justify-between items-center mt-2">
                <div className="text-lg font-semibold text-slate-800">Total: ${total.toFixed(2)}</div>
                <div className="flex gap-3">
                  <Button className="rounded-2xl text-white px-6 py-3" style={{ background: '#0E9BA4' }} type="button" onClick={sendOrderEmail}>Submit Order (Email)</Button>
                  <Button className="rounded-2xl text-white px-6 py-3 opacity-60 cursor-not-allowed" style={{ background: '#0E9BA4' }} type="button" title="Stripe checkout will be enabled after activation">Pay with Stripe (Soon)</Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
        <p className="text-xs text-slate-500 mt-4 text-center">
          Prices: Basic ${PRICES.basic}/image, Premium ${PRICES.premium}/image, STR Pack ${PRICES.str} flat (up to 8 images). Stripe payment will be enabled after activation.
        </p>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: `linear-gradient(180deg, ${coastal.seafoam}, #ffffff)` }} />
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-30 blur-3xl rounded-full w-[60rem] h-[60rem]" style={{ background: coastal.sand }} />

        <nav className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm" style={{ background: coastal.teal }}>
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-extrabold tracking-wide text-xl" style={{ color: coastal.navy }}>Coastal Staging Studio</div>
              <div className="text-xs text-slate-600 -mt-1">Virtual Home Staging — Worldwide</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-slate-700">
            <a href="#services" className="hover:underline">Services</a>
            <a href="#portfolio" className="hover:underline">Portfolio</a>
            <a href="#pricing" className="hover:underline">Pricing</a>
            <a href="#faq" className="hover:underline">FAQ</a>
            <a href="#areas" className="hover:underline">Areas</a>
            <a href="#order" className="hover:underline">Order</a>
            <Button className="rounded-2xl px-4" style={{ background: coastal.teal }}>Get a Quote</Button>
          </div>
        </nav>

        <div className="mx-auto max-w-7xl px-6 pt-8 pb-16 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="text-sm tracking-wide uppercase font-semibold" style={{ color: coastal.teal }}>Coastal Aesthetic • Worldwide</div>
            <h1 className="text-4xl md:text-6xl font-extrabold mt-4 leading-tight" style={{ color: coastal.navy }}>
              Transform Empty Rooms into <span style={{ color: coastal.teal }}>Irresistible Listings</span>
            </h1>
            <p className="mt-5 text-lg text-slate-700 max-w-xl">
              High‑quality virtual staging that sells faster. Realistic furniture, tailored styles, and quick 24–48 hr turnaround—perfect for realtors, investors, STR hosts, builders, and commercial.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl h-11 px-6" style={{ background: coastal.teal }}>
                <Camera className="mr-2 h-4 w-4" /> Start a Project
              </Button>
              <Button variant="outline" className="rounded-2xl h-11 px-6 border-2" style={{ borderColor: coastal.teal, color: coastal.deepTeal }}>
                <GalleryHorizontal className="mr-2 h-4 w-4" /> View Portfolio
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> 24–48 hr delivery</div>
              <div className="flex items-center gap-2"><DollarSign className="w-4 h-4" /> From $35 per image</div>
              <div className="flex items-center gap-2"><Sparkles className="w-4 h-4" /> Custom styles</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="relative rounded-3xl overflow-hidden shadow-xl ring-1" style={{ ringColor: coastal.seafoam }}>
              <div className="grid grid-cols-2">
                <div className="p-6 bg-slate-100">
                  <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">Before</div>
                  <div className="aspect-video rounded-xl bg-slate-200 flex items-center justify-center text-slate-500">Empty Room</div>
                </div>
                <div className="p-6" style={{ background: coastal.sand }}>
                  <div className="text-xs uppercase tracking-wide text-slate-600 mb-2">After</div>
                  <div className="aspect-video rounded-xl flex items-center justify-center text-slate-700" style={{ background: coastal.seafoam }}>Charleston Coastal Styling</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        <Wave />
      </header>

      <section id="services" className="py-16 md:py-24 px-6">
        <SectionTitle eyebrow="Services" title="Virtual Staging Across Styles & Spaces" sub="Residential, STRs, multifamily, new construction & commercial." />
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6">
          {[{
            icon: <Paintbrush />, title: "Virtual Staging", desc: "Add realistic furniture & décor to empty rooms to help buyers visualize the space."
          },{
            icon: <Sparkles />, title: "Custom Style Matching", desc: "Coastal, Modern, Farmhouse, Boho, Industrial, Luxury, Scandinavian, Desert, Mountain—tailored to your listing."
          },{
            icon: <Home />, title: "Exterior & Curb Appeal", desc: "Landscaping, lighting, HOA‑friendly tweaks, and day‑to‑dusk conversions."
          },{
            icon: <Building2 />, title: "Commercial & Multifamily", desc: "Model units, leasing galleries, lobby concepts, and retail shells."
          }].map((s, i) => (
            <Card key={i} className="rounded-2xl border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-3" style={{ color: coastal.navy }}>
                  <span className="p-2 rounded-xl" style={{ background: coastal.seafoam, color: coastal.teal }}>{s.icon}</span>
                  {s.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="portfolio" className="py-16 md:py-24 px-6" style={{ background: `linear-gradient(180deg, #ffffff, ${coastal.seafoam})` }}>
        <SectionTitle eyebrow="Portfolio" title="Before & After Showcase" sub="Coastal to Modern and beyond." />
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {["Coastal","Modern","Farmhouse","Boho","Industrial","Luxury"].map((s,idx)=>(
            <div key={idx} className="group rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
              <div className="aspect-video bg-slate-200 flex items-center justify-center text-slate-500">Before</div>
              <div className="p-4" style={{ background: coastal.sand }}><div className="aspect-video rounded-xl flex items-center justify-center text-slate-700" style={{ background: coastal.seafoam }}>After — {s}</div></div>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-10 text-center">
          <a href="/downloads/business-plan.pdf" target="_blank" rel="noopener">
            <Button variant="outline" className="rounded-2xl" style={{ borderColor: coastal.teal, color: coastal.deepTeal }}><Download className="mr-2 h-4 w-4" /> Download Business Plan (PDF)</Button>
          </a>
        </div>
      </section>

      <section id="pricing" className="py-16 md:py-24 px-6">
        <SectionTitle eyebrow="Pricing" title="Simple, Transparent Packages" sub="Agents, STR hosts, builders & commercial." />
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6">
          {[{
            name: "Agent Essentials", price: "$35", note: "per image", features: ["MLS‑ready JPGs","2 revisions","48‑hr delivery"]
          },{
            name: "Premium Custom", price: "$60", note: "per image", features: ["Exact style match","3 revisions","Priority turn"]
          },{
            name: "STR/Airbnb Pack", price: "$299", note: "up to 8 images", features: ["Cohesive theme","Cover photo focus","Amenity highlights"]
          },{
            name: "Builder/Commercial", price: "Custom", note: "quote", features: ["Model sets","Lobby/retail concepts","Volume pricing"]
          }].map((p, i) => (
            <Card key={i} className={`rounded-2xl border-slate-200 ${i===1 ? 'ring-2' : ''}`} style={i===1 ? { ringColor: coastal.teal } : {}}>
              <CardHeader>
                <CardTitle className="text-2xl" style={{ color: coastal.navy }}>{p.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <div className="text-4xl font-extrabold" style={{ color: coastal.teal }}>{p.price}</div>
                  <div className="text-slate-500">{p.note}</div>
                </div>
                <ul className="mt-4 space-y-2 text-slate-600">
                  {p.features.map((f, idx) => (<li key={idx}>• {f}</li>))}
                </ul>
                <Button className="mt-6 w-full rounded-2xl" style={{ background: coastal.teal }}>Choose {p.name}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="testimonials" className="py-16 md:py-24 px-6">
        <SectionTitle eyebrow="Testimonials" title="Agents & Owners Love the Results" sub="Real feedback across use‑cases." />
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {[{q:"Under contract in 3 days. Photos popped on MLS.",n:"Marissa R.",r:"Broker"},
            {q:"Matched our Modern + Coastal brief perfectly.",n:"Devon K.",r:"STR Host"},
            {q:"Great for model units—consistent, scalable.",n:"Lee P.",r:"Multifamily PM"}].map((t,i)=>(
            <Card key={i} className="rounded-2xl border-slate-200"><CardContent className="p-6"><p className="text-slate-800 italic">“{t.q}”</p><div className="mt-4 text-sm text-slate-600">— {t.n}, {t.r}</div></CardContent></Card>
          ))}
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24 px-6" style={{ background: coastal.seafoam }}>
        <SectionTitle eyebrow="FAQ" title="Common Questions" sub="Realism, MLS rules, turnaround, revisions." />
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1"><AccordionTrigger>How realistic are the images?</AccordionTrigger><AccordionContent>High‑quality rendering + post‑editing for natural scale, lighting, and shadows. MLS‑ready JPGs.</AccordionContent></AccordionItem>
            <AccordionItem value="item-2"><AccordionTrigger>Allowed on MLS?</AccordionTrigger><AccordionContent>Most MLS boards allow virtual staging with disclosure. Optional “virtually staged” label provided.</AccordionContent></AccordionItem>
            <AccordionItem value="item-3"><AccordionTrigger>Turnaround time?</AccordionTrigger><AccordionContent>Standard 24–48 hours for up to 10 images. Rush available.</AccordionContent></AccordionItem>
            <AccordionItem value="item-4"><AccordionTrigger>Revisions included?</AccordionTrigger><AccordionContent>Basic: 2; Premium: 3. Covers décor, layout, and color adjustments.</AccordionContent></AccordionItem>
          </Accordion>
        </div>
      </section>

      <section id="areas" className="py-16 md:py-24 px-6" style={{ background: `linear-gradient(180deg, #ffffff, ${coastal.sand})` }}>
        <SectionTitle eyebrow="Areas" title="Where We Stage" sub="Residential, STRs/Airbnb, multifamily, new construction & commercial." />
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[{t:"Residential Sales",p:["MLS‑optimized photos","Room‑by‑room packages","Day‑to‑dusk"]},
            {t:"STR / Airbnb",p:["Theme development","Amenity callouts","Cover image polish"]},
            {t:"Multifamily & Builders",p:["Model units","Leasing galleries","Finish options"]},
            {t:"Commercial",p:["Lobby & retail shells","Office test‑fits","Tenant marketing"]},
            {t:"Virtual Renovations",p:["Kitchens & baths","Material swaps","Layout studies"]},
            {t:"Add‑Ons",p:["Floor plans","Listing copy","Photo enhancement"]}].map((b,i)=>(
            <Card key={i} className="rounded-2xl"><CardHeader><CardTitle style={{color:coastal.navy}}>{b.t}</CardTitle></CardHeader><CardContent><ul className="space-y-2 text-slate-600">{b.p.map((x,idx)=><li key={idx}>• {x}</li>)}</ul></CardContent></Card>
          ))}
        </div>
      </section>

      <section id="markets" className="py-16 md:py-24 px-6">
        <SectionTitle eyebrow="Worldwide" title="We Serve Clients Globally" sub="Remote virtual staging delivered anywhere—MLS‑ready files tailored to local buyer preferences." />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 items-stretch">
          <Card className="rounded-2xl"><CardContent className="p-6">
            <h3 className="text-xl font-semibold" style={{ color: coastal.navy }}>How it works, anywhere:</h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              <li>• Upload your room photos</li>
              <li>• Choose style(s) and package</li>
              <li>• We stage and deliver within 24–48 hours</li>
            </ul>
            <p className="mt-3 text-slate-700">We adapt styles to your region—coastal, modern city lofts, mountain, desert, and more.</p>
          </CardContent></Card>
          <Card className="rounded-2xl"><CardContent className="p-6">
            <div className="aspect-video flex items-center justify-center rounded-3xl bg-gradient-to-br from-blue-100 via-cyan-100 to-teal-100 border border-slate-200">
              <div className="flex flex-col items-center text-center">
                <Globe className="w-16 h-16 text-teal-600 mb-3 animate-spin" style={{ animationDuration: '12s' }} />
                <h3 className="text-lg font-semibold text-slate-700">Worldwide Virtual Staging</h3>
                <p className="text-slate-600 text-sm max-w-md">From North America to Europe, APAC, and beyond—if you can send photos, we can stage it.</p>
              </div>
            </div>
          </CardContent></Card>
        </div>
      </section>

      <OrderAndPay />

      <footer className="px-6 py-10" style={{ background: coastal.navy }}>
        <div className="max-w-7xl mx-auto text-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm">© {new Date().getFullYear()} Coastal Staging Studio. All rights reserved.</div>
          <div className="text-sm">Built with Next.js, Tailwind & shadcn-style components.</div>
        </div>
      </footer>
    </div>
  );
}
