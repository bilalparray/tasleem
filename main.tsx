import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {brand,collection,techniques} from './brand'
import './style.css'

const link = (name:string) => '#'+name.toLowerCase().replace(' ','-')
function Logo(){
  return <a className="logo" href="#home">{brand.logo?<img src={brand.logo} alt={brand.name}/>:brand.name}</a>
}
function WhatsApp({children,message='',className='button',onClick}:{
  children:React.ReactNode
  message?:string
  className?:string
  onClick?:()=>void
}){
  const url = new URL('https://wa.me/'+brand.whatsapp)
  if(message) url.searchParams.set('text',message)
  return <a className={className} href={url.href} onClick={onClick} target="_blank" rel="noopener noreferrer">{children}</a>
}
function DesignEnquiry({title}:{title:string}){
  return <WhatsApp className="under" message={`Hello TASLEEM, I'd like to enquire about the ${title} design.`}>Enquire About This Design ↗</WhatsApp>
}
function Instagram({children,className='button'}:{children:React.ReactNode,className?:string}){
  return <a className={className} href={brand.instagram} target="_blank" rel="noopener noreferrer">{children}</a>
}
function Photo({name,alt}:{name:string,alt:string}){
  return <picture>{name==='hero'&&<source media="(max-width:767px)" srcSet="./portrait.avif" type="image/avif"/>}
    <source srcSet={'./'+name+'.avif'} type="image/avif"/>
    <img src={'./'+name+'.webp'} alt={alt} loading={name==='hero'?'eager':'lazy'} fetchPriority={name==='hero'?'high':'auto'}/>
  </picture>
}
function Navigation({close}:{close?:()=>void}){
  return <nav>{brand.navigation.map(name=><a key={name} onClick={close} href={link(name)}>{name}</a>)}</nav>
}
function Header(){
  const [open,setOpen]=useState(false)
  const [scrolled,setScrolled]=useState(false)
  useEffect(()=>{
    const update=()=>setScrolled(window.scrollY>36)
    update()
    window.addEventListener('scroll',update)
    return ()=>window.removeEventListener('scroll',update)
  },[])
  return <header className={open||scrolled?'solid':''} onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
    <Logo/>
    <div className={open?'menu shown':'menu'}><Navigation close={()=>setOpen(false)}/></div>
    <WhatsApp className="button outline" onClick={()=>setOpen(false)}>Enquire Now <span>↗</span></WhatsApp>
    <button className="toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'×':'☰'}</button>
  </header>
}
function Lookbook(){
  const [index,setIndex]=useState(0)
  const dialog=useRef<HTMLDialogElement>(null)
  const current=collection[index]
  function move(step:number){setIndex((index+step+collection.length)%collection.length)}
  return <section id="collections" className="text-center">
    <small>Style inspiration</small><h2>The Collection</h2>
    <p>Concept imagery for custom enquiries. Please confirm designs with TASLEEM.</p>
    <div className="looks grid grid-cols-2 md:grid-cols-3 gap-5 mt-12">
      {collection.map((item,i)=><article key={item.image}>
        <button className="block w-full" aria-label={'Preview '+item.title} onClick={()=>{setIndex(i);dialog.current?.showModal()}}>
          <Photo name={item.image} alt={item.title}/><h3>{item.title}</h3>
        </button>
        <DesignEnquiry title={item.title}/>
      </article>)}
    </div>
    <dialog ref={dialog} aria-label="Design preview" onKeyDown={e=>{
      if(e.key==='ArrowLeft')move(-1)
      if(e.key==='ArrowRight')move(1)
    }}>
      <button className="close" aria-label="Close" onClick={()=>dialog.current?.close()}>×</button>
      <Photo name={current.image} alt={current.title}/>
      <div className="flex justify-center items-center gap-6">
        <button aria-label="Previous" onClick={()=>move(-1)}>←</button>
        <h3 aria-live="polite">{current.title}</h3>
        <button aria-label="Next" onClick={()=>move(1)}>→</button>
      </div>
      <DesignEnquiry title={current.title}/>
    </dialog>
  </section>
}
function App(){
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    }))
    document.querySelectorAll('section,article').forEach(el=>observer.observe(el))
    return ()=>observer.disconnect()
  },[])
  return <><Header/><main>
    <div id="home" className="hero">
      <Photo name="hero" alt="Gold embroidery on a burgundy velvet pheran"/>
      <div className="copy">
        <small> Kashmir, India </small>
        <h1>Where Tradition<br/>Meets <em>Elegance.</em></h1>
        <p>Customised clothing and exquisite embroidery, inspired by the timeless artistry of Kashmir.</p>
        <div className="flex flex-wrap gap-4 mt-9">
          <a className="button" href="#our-craft">Explore Our Craft <span>→</span></a>
          <a className="button outline" href="#customise">Customise Your Outfit</a>
        </div>
      </div>
      <a className="scroll" href="#about">Scroll to explore</a>
    </div>
    <section id="about" className="split">
      <Photo name="craft0" alt="Metallic floral embroidery on velvet"/>
      <div><small>About TASLEEM</small><h2>Rooted in Kashmir.<br/><em>Crafted for You.</em></h2>
        <p>TASLEEM celebrates the beauty of customised clothing and intricate embroidery. From traditional Tilla to delicate threadwork, discover designs that bring together personal expression and Kashmiri artistry.</p>
      </div>
    </section>
    <section id="our-craft">
      <h2>Our Craft</h2>
      <div className="craft grid md:grid-cols-3 gap-8">
        {techniques.map(([name,description],i)=><article key={name}>
          <Photo name={'craft'+i} alt={name}/><h3>{name}</h3><p>{description}</p>
        </article>)}
      </div>
    </section>
    <Lookbook/>
    <section id="customise" className="split">
      <div><h2>Your Vision. <em>Our Craft.</em></h2>
        <p>Bring your personal style to life with customised clothing and embroidery tailored to your preferences.</p>
        <ol className="list-decimal ml-5 my-8 leading-8">
          <li>Share your inspiration.</li>
          <li>Discuss your preferred design and embroidery.</li>
          <li>Finalise the details with TASLEEM.</li>
        </ol>
        <WhatsApp message="Hello TASLEEM, I'd like to discuss a customised outfit.">Start Your Custom Order ↗</WhatsApp>
      </div>
      <Photo name="craft8" alt="Pink floral embroidery"/>
    </section>
    <section className="text-center">
      <h2>Discover More on Instagram</h2>
      <Instagram className="under">{brand.handle}</Instagram>
      <div className="grid grid-cols-3 gap-4 my-8">{brand.instagramPhotos.map(photo=><Instagram key={photo.src} className="block"><img {...photo} loading="lazy"/></Instagram>)}</div>
      <Instagram>Follow TASLEEM ↗</Instagram>
    </section>
    <section id="contact" className="text-center">
      <small>Based in {brand.location}</small>
      <h2>Let's Create Something Beautiful.</h2>
      <Instagram className="under">Instagram · {brand.handle}</Instagram>
      <div className="mt-9"><WhatsApp>Get in Touch on WhatsApp ↗</WhatsApp></div>
    </section>
  </main><footer>
    <div className="footer-main">
      <div><Logo/><p>Customised Clothing &amp; Handcrafted Embroidery</p></div>
      <Navigation/>
      <div className="footer-links">
        <WhatsApp className="under">WhatsApp ↗</WhatsApp>
        <Instagram className="under">Instagram ↗</Instagram>
      </div>
    </div>
    <div className="footer-base">
      <p>© {new Date().getFullYear()} {brand.name}</p>
      <a href="#home">Back to top ↑</a>
    </div>
  </footer>
  <WhatsApp className="floating-whatsapp">
    <span className="sr-only">Chat with TASLEEM on WhatsApp</span>
    <svg aria-hidden="true" viewBox="0 0 32 32" width="29" height="29" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 22A12.5 12.5 0 1 1 10 27L3 29Z"/>
      <path fill="currentColor" stroke="none" d="M10 9q2-2 3 0l1.5 3.5-2 2.2q1.6 3 5 4.4l2-2.3 4 2q.4 3.6-3.6 4C14 22 8 16 9 11Z"/>
    </svg>
  </WhatsApp></>
}
createRoot(document.getElementById('root')!).render(<App/>)

