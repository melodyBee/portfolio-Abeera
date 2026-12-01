import {createRoot} from 'react-dom/client';
import {lazy,Suspense,useEffect,useState} from 'react';
import './styles.css';
import Public from './Public.jsx';
import NotFound from './NotFound.jsx';
import CatLoader from './cat-loader/CatLoader.jsx';

// If the site lives in a subfolder (for example GitHub Pages at /my-repo/), change this to '/my-repo/'.
const SITE_PATH='/';

// The admin only exists while you run `npm run dev` on your computer.
// In a production build (Vercel, GitHub Pages) import.meta.env.DEV is false, so the admin code is
// left out completely. If src/Admin.jsx is missing (for example it is not on GitHub), the build still works.
const adminFiles=import.meta.glob('./Admin.jsx');
const Admin=import.meta.env.DEV&&adminFiles['./Admin.jsx']?lazy(adminFiles['./Admin.jsx']):null;
const isAdminHash=()=>!!Admin&&location.hash.startsWith('#/admin');

// The home page is the site root. Any other path, or a hash like #/something, is a 404.
// Normal section links such as #work and #contact are fine.
const isNotFound=()=>{
 const p=location.pathname;
 const onHome=p===SITE_PATH||p===SITE_PATH+'index.html';
 return !onHome||(location.hash.startsWith('#/')&&!isAdminHash());
};

function App(){
 const [,tick]=useState(0);
 useEffect(()=>{
  const f=()=>tick(n=>n+1);
  addEventListener('hashchange',f);
  return()=>removeEventListener('hashchange',f);
 },[]);
 if(isAdminHash())return <Suspense fallback={<CatLoader/>}><Admin/></Suspense>;
 return isNotFound()?<NotFound home={SITE_PATH}/>:<Public/>;
}

createRoot(document.getElementById('root')).render(<App/>);
