import CatLoader from './cat-loader/CatLoader.jsx';

// 404 page: the cat is still chasing the bee, but you are somewhere you shouldn't be.
export default function NotFound({home='/'}){
 return(
  <main className="nf">
   <CatLoader inline label="A cat chasing a bee"/>
   <h1>404</h1>
   <p className="nf-sub">You stumbled into unknown territories.</p>
   <a className="btn" href={home}>Take me home</a>
  </main>
 );
}
