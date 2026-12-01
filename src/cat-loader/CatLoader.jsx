import './cat-loader.css';
import sheet from './cat-run.png';
import beeSheet from './bee-fly.png';

// A pixel cat chasing a bee that keeps flying away. Pure CSS animation.
// By default it fills the screen and sits in the center. Pass `inline` to place it inside a layout instead.
export default function CatLoader({label='Loading…',inline=false}){
 const box=(
  <div className="catl" role="status" aria-live="polite" style={{'--sheet':`url(${sheet})`,'--bee':`url(${beeSheet})`}}>
   <div className="cat" aria-hidden="true"/>
   <div className="cat lunge" aria-hidden="true"/>
   <div className="cbee" aria-hidden="true"/>
   <span className="sr-only">{label}</span>
  </div>
 );
 return inline?box:<div className="catl-screen">{box}</div>;
}
