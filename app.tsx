import {useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Box,Compass,Heart,Settings,Search,ArrowUpRight,Download,Check,ImagePlus,RotateCcw,UserRound,Flame,List,LayoutGrid,ChevronRight,ChevronLeft,Layers,SlidersHorizontal,PackageOpen,Tag,ArrowDownWideNarrow,X} from 'lucide-react'
import {Landscape} from './Landscape'
import '@fontsource-variable/inter'
import './style.css'

type Pack={id:string,title:string,author:string,icon:string,downloads:number,description?:string,tags?:string[],followers?:number}
type Query={query:string,filters:string[][],version:string,sort:string,offset:number}
declare global { interface Window {launcher:{catalog:(q:Query)=>Promise<{total:number,items:Pack[]}>,open:(id:string)=>Promise<void>}} }
const colors=['#1bd96a','#46df9b','#73adff','#b89aff','#ff8eb2','#ffae65','#f5d365']
const pages=['Обзор','Избранное','Оформление']
const icons=[Compass,Heart,Settings]
const names:Record<string,string>={fabric:'Fabric',forge:'Forge',neoforge:'NeoForge',quilt:'Quilt',adventure:'Приключения',optimization:'Оптимизация',technology:'Технологии',magic:'Магия',multiplayer:'Мультиплеер',quests:'Квесты',combat:'Сражения',lightweight:'Лёгкие','kitchen-sink':'Смешанные',challenging:'Сложные',decoration:'Декор',worldgen:'Генерация мира',utility:'Утилиты'}
const groups=[Object.keys(names).slice(0,4),Object.keys(names).slice(4,12)]
const fmt=(n:number)=>Intl.NumberFormat('ru',{notation:'compact',maximumFractionDigits:1}).format(n)
function App(){
 const [history,nav]=useState({stack:[0],at:0})
 const page=history.stack[history.at]
 function go(i:number){if(page!==i)nav({stack:[...history.stack.slice(0,history.at+1),i],at:history.at+1})}
 const [q,search]=useState(''),[packs,list]=useState<Pack[]>([])
 const [status,setStatus]=useState('Загрузка…'),[retry,refresh]=useState(0)
 const [saved,save]=useState<Pack[]>(()=>JSON.parse(localStorage.saved||'[]'))
 const [color,tint]=useState(localStorage.color||colors[0]),[bg,background]=useState(localStorage.bg||'')
 const [error,warn]=useState('')
 const [sort,order]=useState('downloads'),[version,setVersion]=useState(''),[filters,filter]=useState<string[]>([])
 const [grid,layout]=useState(localStorage.view==='grid'),[offset,move]=useState(0),[total,count]=useState(0)
 const [hidden,hide]=useState(false)
 useEffect(()=>{
 let active=true
 setStatus('Загрузка…')
 const timer=setTimeout(()=>window.launcher.catalog({query:q.trim(),sort,version,filters:groups.map(g=>g.filter(t=>filters.includes(t))),offset}).then(data=>{
 if(active){list(data.items);count(data.total);setStatus('')}
 }).catch(()=>{if(active)setStatus('Не удалось подключиться к Modrinth')}),300)
 return ()=>{active=false;clearTimeout(timer)}
 },[q,retry,sort,version,filters,offset])
 function favorite(p:Pack,liked:boolean){
 const next=liked?saved.filter(f=>f.id!==p.id):[p,...saved]
 localStorage.saved=JSON.stringify(next);save(next)
 }
 function accent(v:string){localStorage.color=v;tint(v)}
 function backdrop(v:string){localStorage.bg=v;background(v);warn('')}
 async function upload(f:File){
 try{
 const im=await createImageBitmap(f),canvas=document.createElement('canvas')
 const k=Math.min(1,1920/im.width,1200/im.height)
 canvas.width=im.width*k;canvas.height=im.height*k
 canvas.getContext('2d')!.drawImage(im,0,0,canvas.width,canvas.height)
 im.close();backdrop(canvas.toDataURL('image/jpeg',.87))
 }catch{warn('Не удалось сохранить фон. Попробуйте другое изображение.')}
 }

 const data=page===1?saved:packs
 const view=<div className="switch">{[List,LayoutGrid].map((Icon,i)=><button key={i} title={i?'Сетка':'Список'} className={+grid===i?'on':''} onClick={()=>{layout(!!i);localStorage.view=i?'grid':'list'}}><Icon/></button>)}</div>
 return <div className="shell" style={{'--accent':color,backgroundImage:bg?'linear-gradient(#101216b8,#101216ca),url('+bg+')':'none'} as React.CSSProperties}>
 <header><Box className="logo"/><b>Kova</b>
 <button title="Назад" disabled={!history.at} onClick={()=>nav({...history,at:history.at-1})}><ChevronLeft/></button>
 <button title="Вперёд" disabled={history.at===history.stack.length-1} onClick={()=>nav({...history,at:history.at+1})}><ChevronRight/></button>
 <span>{pages[page]}</span>{!page&&<><ChevronRight/>Сборки</>}
 <div className="guest"><UserRound/>Гость</div></header>
 <aside>{icons.map((Icon,i)=><button key={i} title={pages[i]} className={page===i?'active':''} onClick={()=>go(i)}><Icon/></button>)}</aside>
 <main key={page}>
 <div className="heading"><h1>{['Сборки','Избранное','Оформление'][page]}</h1>
 {!page&&<><span className="source">Modrinth</span><button className="right" onClick={()=>window.launcher.open('curseforge')}><Flame/>CurseForge<ArrowUpRight/></button></>}
 {page===1&&<>{saved.length}<div className="right">{view}</div></>}</div>
 {page===2?<><section>{bg?<img src={bg}/>:<Landscape/>}</section>
<div className="panel"><h3>Цвет интерфейса</h3>
 <div className="row">{colors.map((v,i)=><button key={v} title={['Изумрудный','Зелёный','Голубой','Лиловый','Розовый','Оранжевый','Жёлтый'][i]} style={{background:v}} onClick={()=>accent(v)}>{color===v&&<Check color="#111"/>}</button>)}
 <label><input type="color" value={color} onChange={e=>accent(e.target.value)}/>Свой цвет</label></div>
 <h3>Фоновое изображение</h3>
 <div className="row"><label><ImagePlus/>Выбрать файл<input hidden type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{const f=e.target.files?.[0];if(f)void upload(f);e.target.value=''}}/></label>
 <button onClick={()=>{backdrop('');accent(colors[0])}}><RotateCcw/>Сбросить оформление</button></div><p>{error||'Изменения сохраняются на этом компьютере автоматически.'}</p></div>

 </>:<>
 {!page&&<div className="tools">
 <button className={hidden?'':'chosen'} onClick={()=>hide(!hidden)}><SlidersHorizontal/>Фильтры</button>
 <label className="search"><Search/><input placeholder="Поиск сборок на Modrinth…" value={q} maxLength={100} onChange={e=>{search(e.target.value);move(0)}}/>{q&&<button title="Очистить" onClick={()=>{search('');move(0)}}><X/></button>}</label>
 <div className="sort"><ArrowDownWideNarrow/><select aria-label="Сортировка" value={sort} onChange={e=>{order(e.target.value);move(0)}}><option value="downloads">По скачиваниям</option><option value="relevance">По релевантности</option><option value="follows">По подписчикам</option><option value="updated">По обновлению</option><option value="newest">Сначала новые</option></select></div>{view}</div>}
 <div className="body">
 {!page&&!hidden&&<nav>
 <h3><Box/>Версия игры</h3>
 <select aria-label="Версия игры" value={version} onChange={e=>{setVersion(e.target.value);move(0)}}><option value="">Все версии</option>{['1.21.11','1.21.10','1.21.8','1.21.5','1.21.4','1.21.1','1.21','1.20.6','1.20.4','1.20.1','1.19.2','1.18.2','1.16.5','1.12.2'].map(v=><option key={v}>{v}</option>)}</select>
 {groups.map((g,i)=><div key={i}><h3>{i?<><Tag/>Категории</>:<><Layers/>Загрузчик</>}</h3>
 {g.map(t=><label key={t}><input type="checkbox" checked={filters.includes(t)} onChange={e=>{filter(e.target.checked?[...filters,t]:filters.filter(x=>x!==t));move(0)}}/>{names[t]}</label>)}</div>)}
 {!!(version||filters.length)&&<button onClick={()=>{filter([]);setVersion('');move(0)}}><RotateCcw/>Сбросить</button>}</nav>}
 <div className="results" key={page?1:JSON.stringify([q,filters,version,sort,offset])}>
 {!page&&status?<div className="empty">{status}{status.includes('Не удалось')&&<button onClick={()=>refresh(retry+1)}>Повторить</button>}</div>:
 <div className={grid?'grid':'list'}>{data.map(p=>{
 const liked=saved.some(f=>f.id===p.id)
 return <div className="card" key={p.id}>
 {p.icon?<img src={p.icon} alt=""/>:<PackageOpen/>}
 <div className="info"><div className="title"><strong>{p.title}</strong><span>от {p.author}</span></div>
 <p>{p.description}</p><div className="tags">{p.tags?.slice(0,4).map(t=><small key={t}>{names[t]||t}</small>)}</div></div>
 <div className="actions"><div><button title={liked?'Убрать из избранного':'В избранное'} onClick={()=>favorite(p,liked)}><Heart fill={liked?'var(--accent)':'none'} color={liked?'var(--accent)':'currentColor'}/></button>
 <button className="open" style={{color:([1,3,5].reduce((sum,i)=>sum+parseInt(color.slice(i,i+2),16)*({1:.299,3:.587,5:.114}[i]||0),0)>140?"#101518":"white")}} title="Открыть на Modrinth" onClick={()=>window.launcher.open(p.id)}>Открыть<ArrowUpRight/></button></div>
 <span><label><Download/>{fmt(p.downloads)}</label>{p.followers!=null&&<label><Heart/>{fmt(p.followers)}</label>}</span></div></div>
 })}</div>}
 {!data.length&&(page===1||!status)&&<div className="empty">{page?'Нажмите на сердце рядом со сборкой в каталоге.':'Сборок не найдено. Измените запрос или фильтры.'}</div>}
 {!page&&!status&&total>24&&<footer><button disabled={!offset} onClick={()=>move(offset-24)}><ChevronLeft/></button>{1+offset/24} из {Math.ceil(total/24)}<button disabled={offset+24>=total} onClick={()=>move(offset+24)}><ChevronRight/></button></footer>}
 </div></div></>}
 </main></div>
}
createRoot(document.getElementById('root')!).render(<App/>)
