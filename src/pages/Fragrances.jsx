import React from "react";
import product1 from "./images/FragrancesGiftSet.webp";
import product2 from "./images/FragrancesGiftSet2.webp";
import product3 from "./images/FragrancesGold.webp";
import product4 from "./images/FragrancesOudLegend.webp";
import product5 from "./images/FragrancesPinkPeonies.webp";
import product6 from "./images/FragrancesSportExtreme.webp";
import product7 from "./images/FragrancesVelvet.webp";
import product8 from "./images/FragrancesWildWhiteFlowers.webp";
import WebFooter from "./footer";


const productarray=[
  
  {
    makeby:"Body Mist | Comfort",
    image:product1,
    product_name:"Gold",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product2,
    product_name:"Gift Set",
    Price:"PKR 2500"
  },
  {
    makeby:"Body Mist | Comfort",
    image:product3,
    product_name:"Oud Legend",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product4,
    product_name:"Sport Extreme",
    Price:"PKR 2500"
  },
  {
    makeby:"Body Mist | Comfort",
    image:product5,
    product_name:"Pink Peonies",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product6,
    product_name:"True Blue",
    Price:"PKR 2500"
  },
  {
    makeby:"Body Mist | Comfort",
    image:product7,
    product_name:"Velvet",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product8,
    product_name:"Wild White Flower",
    Price:"PKR 2500"
  },
  {
    makeby:"Body Mist | Comfort",
    image:product4,
    product_name:"Old Legend",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product7,
    product_name:"True Blue",
    Price:"PKR 2500"
  },
  
  {
    makeby:"Body Mist | Comfort",
    image:product5,
    product_name:"Gold",
    Price:"PKR 2500"
  },
  
  
  {
    makeby:"Body Mist | Comfort",
    image:product1,
    product_name:"Gold",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product2,
    product_name:"Gift Set",
    Price:"PKR 2500"
  },
  {
    makeby:"Body Mist | Comfort",
    image:product3,
    product_name:"Oud Legend",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product4,
    product_name:"Sport Extreme",
    Price:"PKR 2500"
  },
  {
    makeby:"Body Mist | Comfort",
    image:product5,
    product_name:"Pink Peonies",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product6,
    product_name:"True Blue",
    Price:"PKR 2500"
  },
  {
    makeby:"Body Mist | Comfort",
    image:product7,
    product_name:"Velvet",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product8,
    product_name:"Wild White Flower",
    Price:"PKR 2500"
  },
  {
    makeby:"Body Mist | Comfort",
    image:product4,
    product_name:"Old Legend",
    Price:"PKR 2500"
  },
  {
    makeby:"Eau De Parfum",
    image:product7,
    product_name:"True Blue",
    Price:"PKR 2500"
  },
  
  {
    makeby:"Body Mist | Comfort",
    image:product5,
    product_name:"Gold",
    Price:"PKR 2500"
  },
  

]
const Fragrances = () => {
  return (
    <>
      <div style={{display:'flex', flexWrap: 'wrap', padding:'5px', gap:'20px'}}>
    {productarray.map((value,index)=>{
      return (
        <div key={index} style={{border:'1px solid gray', padding:'10px',textAlign:"left"}}>
          <img src={value.image} alt={value.product_name} width="200px" />
          <p style={{color:"gray"}}>{value.makeby}</p>
          <h3>{value.product_name}</h3>
          <span> {value.Price}</span>
          <p><button style={{background:"rgba(235, 232, 231, 1)",borderRadius:"20px", padding:"2px 6px",fontSize:"10px"}}>New</button></p>
          </div>
        )
        
      })}
      </div>
      <WebFooter/>
    </>
  );
};

export default Fragrances;