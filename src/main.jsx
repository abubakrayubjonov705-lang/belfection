import React, {useState, useEffect} from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import './style.css'

const instagram = 'https://www.instagram.com/belfection.tj/'
const map = 'https://yandex.tj/maps/org/belfection/81028192545/'
const ids = ['collection','about','contacts']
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
  const [open,setOpen]=useState(false)
  const t=copy[lang]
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
        <div className="photos" aria-hidden="true"><div className="store"/><div className="shop"/></div>
        <div className="eyebrow">{t.city}</div>
        <h1>{t.title}<br/><i>{t.second}</i></h1>
        <p>{t.lead}</p>
        {buttons}
      </section>
      <section id="collection">
        <h2>{t.nav[0]}</h2>
        <p>{t.choose}</p>
        <div className="grid md:grid-cols-3 gap-7 mt-9">
          {t.categories.slice(0,3).map((name,i)=><a key={name} href={wa(t.request+name+'»?')}>
            <div className="overflow-hidden"><div className={["picture skin","picture makeup","picture gift"][i]}/></div>
            <h3 className="flex justify-between items-center mt-3">{name}<Icon/></h3>
          </a>)}
        </div>
        <a className="inline-flex gap-3 items-center mt-8 underline underline-offset-4" href={wa(t.request+t.categories[3]+'»?')}><Icon type="wa"/>{t.categories[3]}<Icon/></a>
      </section>
      <section id="about" className="grid md:grid-cols-2 gap-5">
        <div><div className="eyebrow">{t.nav[1]}</div><h2>Belfection</h2></div>
        <div><p>{t.about}</p><p className="mt-4">{t.pay}</p></div>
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
