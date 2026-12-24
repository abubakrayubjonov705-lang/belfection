import React, {useState, useEffect} from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import './style.css'

const instagram = 'https://www.instagram.com/belfection.tj/'
const map = 'https://yandex.tj/maps/org/belfection/81028192545/'
const ids = ['collection','about','contacts']
const info = {
  ru: {
    descriptions: ['Кремы, сыворотки и маски. Расскажите, какой уход вы ищете и какие текстуры вам нравятся.', 'Для губ, глаз и лица. Пришлите фото любимого оттенка или номер тона, чтобы уточнить наличие.', 'Свежие цитрусы, нежные цветы или тёплые древесные ноты? Назовите любимый аромат, и мы предложим варианты.'],
    brands:'Бренды в Belfection', gift:'Подарок по вашему вкусу',
    note:'Соберите бокс для подруги, мамы или для себя. Напишите, на какую сумму рассчитываете и что хочется добавить в набор — уход для волос, крем для тела или декоративную косметику.',
    action:'Собрать подарок', message:'Здравствуйте! Хочу собрать подарочный бокс. Мой бюджет — ',
    faq:'Вопросы о покупке',
    items:[
      ['Как узнать цену и наличие?', 'Нажмите на категорию выше или напишите в Instagram. Укажите бренд, название и объём. Если сохранилось фото упаковки, приложите его к сообщению.'],
      ['Где посмотреть товары онлайн?', 'В Instagram мы показываем новинки и наборы. Часть ассортимента можно посмотреть на странице Belfection в Alif Shop.'],
      ['Как купить в рассрочку?', 'Выберите товар и напишите нам, как вам удобнее платить — через Alif или Salom. Перед оформлением уточните доступный срок и сумму платежа.'],
      ['Можно ли выбрать косметику в магазине?', 'Да, приходите в City Mall в 82-м микрорайоне Душанбе. Если едете за конкретным средством, заранее уточните наличие и часы работы в WhatsApp.']
    ]
  },
  tg: {
    descriptions:['Кремҳо, зардобҳо ва ниқобҳо. Нависед, ки барои пӯстатон чӣ меҷӯед ва кадом навъи маҳсулотро меписандед.', 'Барои лаб, чашм ва рӯй. Акс ё рақами ранги дӯстдоштаатонро фиристед, то дастрас будани онро санҷем.', 'Бӯи тару тозаи ситрусӣ, накҳати гул ё чӯбро меписандед? Атри дӯстдоштаатонро ном баред, то ба шумо чанд навъ пешниҳод кунем.'],
    brands:'Брендҳо дар Belfection',gift:'Туҳфа бо завқи шумо',
    note:'Барои дугона, модар ё худатон маҷмӯа интихоб кунед. Буҷетатонро нависед ва бигӯед, ки ба қуттӣ чӣ гузорем — маҳсулоти нигоҳубини мӯй, креми бадан ё воситаҳои ороишӣ.',
    action:'Интихоби туҳфа',message:'Салом! Мехоҳам маҷмӯаи туҳфавӣ интихоб кунам. Буҷетам — ',
    faq:'Саволҳо дар бораи харид',
    items:[
      ['Нарх ва мавҷудияти маҳсулотро чӣ гуна фаҳмам?', 'Яке аз бахшҳои болоро интихоб кунед ё дар Instagram нависед. Бренд, ном ва ҳаҷми маҳсулотро нишон диҳед. Агар акси бастаашро дошта бошед, онро низ фиристед.'],
      ['Маҳсулотро дар интернет аз куҷо бинам?', 'Дар Instagram мо маҳсулоти нав ва маҷмӯаҳоро нишон медиҳем. Қисме аз маҳсулотро дар саҳифаи Belfection дар Alif Shop дидан мумкин аст.'],
      ['Чӣ тавр ба муҳлат харид кунам?', 'Маҳсулотро интихоб кунед ва нависед, ки пардохт тавассути Alif ё Salom бароятон қулай аст. Пеш аз харид муҳлат ва маблағи пардохтро пурсед.'],
      ['Дар мағоза косметика интихоб карда метавонам?', 'Бале, ба City Mall дар маҳаллаи 82-юми Душанбе биёед. Агар маҳсулоти мушаххасеро ҷустуҷӯ кунед, пешакӣ дар WhatsApp мавҷудияти он ва соатҳои кориро пурсед.']
    ]
  }
}
const copy = {
  ru: {
    nav: ['Ассортимент','О магазине','Контакты'],
    city: 'Душанбе, ТЦ City Mall', title: 'Косметика', second: 'и парфюмерия',
    lead: 'Оригинальная косметика и ароматы от более чем 40 мировых брендов в Душанбе.',
    order: 'Заказать в WhatsApp', ask:'Здравствуйте! Хочу сделать заказ в Belfection.',
    categories:['Уход за кожей','Макияж','Подарочные наборы','Парфюмерия'],
    request:'Здравствуйте! Что есть в наличии в категории «',
    choose:'Выберите категорию, чтобы узнать о наличии в WhatsApp.',
    about:'В Belfection можно найти любимый аромат, подобрать оттенок помады или собрать набор для ежедневного ухода. Приходите в City Mall или напишите нам, что ищете.',
    pay:'Доступна рассрочка через Alif и Salom.',
    contact:'Как нас найти', address:'Душанбе, 82-й микрорайон', route:'Открыть карту', menu:'Меню'
  },
  tg: {
    nav:['Маҳсулот','Дар бораи мо','Тамос'],
    city:'Душанбе, МС City Mall',title:'Косметика',second:'ва атриёт',
    lead:'Косметика ва атриёти аслӣ аз беш аз 40 бренди ҷаҳонӣ дар Душанбе.',
    order:'Фармоиш дар WhatsApp',ask:'Салом! Мехоҳам аз Belfection фармоиш диҳам.',
    categories:['Нигоҳубини пӯст','Ороиши рӯй','Маҷмӯаҳои туҳфавӣ','Атриёт'],
    request:'Салом! Кадом маҳсулот дастрас аст дар бахши «',
    choose:'Барои фаҳмидани он ки кадом маҳсулот дастрас аст, бахшро интихоб карда, дар WhatsApp нависед.',
    about:'Дар Belfection шумо метавонед атри дӯстдоштаатонро пайдо кунед, ранги лабсурхро интихоб кунед ё барои нигоҳубини ҳаррӯза маҷмӯа гиред. Ба City Mall биёед ё ба мо нависед, ки чӣ меҷӯед.',
    pay:'Пардохти қисмӣ тавассути Alif ва Salom имконпазир аст.',
    contact:'Нишонии мо',address:'Душанбе, маҳаллаи 82',route:'Кушодани харита',menu:'Меню'
  }
}
const wa = message => 'https://wa.me/992719997171?text=' + encodeURIComponent(message)
function Icon({type}) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type==='ig' ? <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.7" r=".6"/></> :
    type==='wa' ? <><path d="M3 21l1.3-4.6a9.5 9.5 0 1 1 3.5 3.6Z"/><path fill="currentColor" stroke="none" d="M8 7q1-1 1.6 0l1 2q.3.5-.9 1.7 1 2.2 3.7 3.4l1.2-1.3 2.8 1.3q.5 2.5-2.6 2.9Q9 16 7 10q-.4-2 1-3"/></> :
    <path d={type==='menu'?'M2 8h20M2 16h20':'M5 19 19 5M5 5h14v14'}/>}
  </svg>
}
function App(){
  const [lang,setLang]=useState(localStorage.getItem('lang')==='tg'?'tg':'ru')
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('arrived')
        observer.unobserve(entry.target)
      }
    })
    const blocks = document.querySelectorAll('section[id] > *, #collection .grid > a')
    blocks.forEach(block => {
      if (block.getBoundingClientRect().top >= window.innerHeight) {
        block.classList.add('reveal')
        observer.observe(block)
      }
    })
    return () => observer.disconnect()
  }, [])
  const [open,setOpen]=useState(false)
  const t=copy[lang]
  const x=info[lang]
  useEffect(()=>{
    localStorage.setItem('lang',lang)
    document.documentElement.lang=lang
    document.title='Belfection — '+t.title+' '+t.second+' | Душанбе'
  },[lang,t])
  const buttons=<div className="actions flex flex-wrap gap-3">
    <a href={wa(t.ask)}><Icon type="wa"/>{t.order}</a>
    <a href={instagram}><Icon type="ig"/>Instagram</a>
  </div>
  return <>
    <header className="flex items-center justify-between">
      <a className="logo" href="#top">BELFECTION</a>
      <nav className={open?'shown':''}>{ids.map((id,i)=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{t.nav[i]}</a>)}</nav>
      <div className="flex items-center gap-3">
        {['ru','tg'].map((l,i)=><button key={l} aria-pressed={lang===l} onClick={()=>setLang(l)}>{i?'TJ':'RU'}</button>)}
        <button className="md:hidden ml-2" aria-expanded={open} aria-label={t.menu} onClick={()=>setOpen(!open)}><Icon type="menu"/></button>
      </div>
    </header>
    <main id="top" onClick={()=>setOpen(false)}>
      <section className="hero">
        <div className="photos" aria-hidden="true"></div>
        <div className="eyebrow">{t.city}</div>
        <h1>{t.title}<br/><i>{t.second}</i></h1>
        <p>{t.lead}</p>
        {buttons}
      </section>
      <section id="collection">
        <h2>{t.nav[0]}</h2>
        <p>{t.choose}</p>
        <div className="grid md:grid-cols-3 gap-7 mt-9">
          {[t.categories[0],t.categories[1],t.categories[3]].map((name,i)=><a key={name} href={wa(t.request+name+'»?')}>
            <div className="overflow-hidden"><div className={["picture skin","picture makeup","picture scent"][i]}/></div>
            <h3 className="flex justify-between items-center mt-3">{name}<Icon/></h3><p className="mt-3 text-left">{x.descriptions[i]}</p>
          </a>)}
        </div>
      </section>
      <section id="gifts" className="grid md:grid-cols-2 items-center gap-9">
        <div className="gift" role="img" aria-label="VOIS"/>
        <div><div className="eyebrow">{t.categories[2]}</div><h2>{x.gift}</h2><p>{x.note}</p>
        <div className="actions flex"><a href={wa(x.message)}><Icon type="wa"/>{x.action}</a></div></div>
      </section>
      <section id="about" className="grid md:grid-cols-2 gap-5">
        <div><div className="eyebrow">{t.nav[1]}</div><h2>Belfection</h2><div className="showroom"><div className="store"/><div className="shop"/></div></div>
        <div><p>{t.about}</p><p className="mt-4">{t.pay}</p>
        <div className="eyebrow mt-8">{x.brands}</div>
        <div className="brands">Needly · Parnell · KUNDAL · VOIS · Pupa · ANET · Ariul · Vely Vely</div></div>
      </section>
      <section id="faq" className="grid md:grid-cols-[2fr_3fr] gap-8">
        <h2>{x.faq}</h2>
        <div>{x.items.map(([q,a],i)=><details key={q}><summary>{q}</summary><p>{a}</p>
          {i===1 && <a className="underline inline-flex gap-2 mb-5" href="https://alifshop.tj/shops/belfection?cityId=1&activeTab=products">Belfection · Alif Shop <Icon/></a>}
        </details>)}</div>
      </section>
      <section id="contacts" className="grid md:grid-cols-2 gap-8">
        <div><h2>{t.contact}</h2><p>{t.address} · City Mall</p>
          <a className="inline-flex gap-2 mt-4 underline underline-offset-4" href={map}>{t.route}<Icon/></a></div>
        <div><a className="phone" href="tel:+992719997171">+992 71 999 71 71</a>{buttons}</div>
      </section>
    </main>
  </>
}
createRoot(document.getElementById('root')).render(<App />)


