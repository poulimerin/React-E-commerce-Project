import React from "react";
import './Descriptionbox.css'

const Descriptionbox = () => {
    return(
        <div className="descriptionbox">
         <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews (122)</div>

         </div>
         <div className="descriptionbox-description">
            <p>Sundresses are light, breezy, and perfect for warm weather. Characterized by their loose fit, they are often made from light fabrics like cotton and feature bright colors or floral patterns.</p>
            <p>Ball gowns are the most formal dress type, often reserved for black-tie events. They feature a fitted bodice and a full skirt, sometimes made of luxurious fabrics like silk, taffeta, or velvet.</p>
         </div>
        </div>
    )
}
export default Descriptionbox