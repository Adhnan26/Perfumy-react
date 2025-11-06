import one from "../assets/images/one.jpg"
import two from "../assets/images/two.jpg"
import three from "../assets/images/three.jpg"

//Product Component
function Product() {
  return ( 
    <div className="products">
      <div className="box">
        <img src={one} alt="one"></img>
        <p>609: minimal, magnetic — clean top notes that evolve into a rich, masculine heart.
          Designed to be noticed, not announced.</p>
      </div>

      <div className="box">
        <img src={two} alt="two"></img>
        <p>A deep, long-lasting embrace of spice, leather, and dark woods.
          Intense doesn’t whisper — it declares.</p>
      </div>

      <div className="box">
        <img src={three} alt="three"></img>
        <p>The letter that stands for nightfall: smooth, velvety base with a refined, modern edge.
          N feels classic yet unpredictable.</p>
      </div>
    </div>
  )
}

export default Product