import React from "react";
import product8 from "./images/Shalwar.webp";
import product7 from "./images/kurta2.webp";
import product6 from "./images/Shalwar3.webp";
import product5 from "./images/kurta4.webp";
import product4 from "./images/Shalwar2.webp";
import product3 from "./images/kurta6.webp";
import product2 from "./images/Shalwar.webp";
import product1 from "./images/kurta8.webp";
import WebFooter from "./footer";


const productarray=[
  
  {
    makeby:"Embroidered | Lawn",
    image:product1,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product2,
    product_name:"kurta",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Embroidered | Lawn",
    image:product3,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product4,
    product_name:"kurta",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Embroidered | Lawn",
    image:product5,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product6,
    product_name:"kurta",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Embroidered | Lawn",
    image:product7,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product8,
    product_name:"kurta",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Embroidered | Lawn",
    image:product4,
    product_name:"kurta",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product7,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  
  {
    makeby:"Embroidered | Lawn",
    image:product5,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product1,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Embroidered | Lawn",
    image:product2,
    product_name:"kurta",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product5,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Embroidered | Lawn",
    image:product3,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product7,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Embroidered | Lawn",
    image:product8,
    product_name:"kurta",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product6,
    product_name:"kurta",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Embroidered | Lawn",
    image:product7,
    product_name:"Shalwar",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  {
    makeby:"Printed | Lawn",
    image:product4,
    product_name:"kurta",
    O_price:"PKR 5000",
    Price:"PKR 2500"
  },
  

]
const ReadyToWear = () => {
  return (
    <>
      <div style={{display:'flex', flexWrap: 'wrap', padding:'5px', gap:'20px'}}>
    {productarray.map((value,index)=>{
      return (
        <div key={index} style={{border:'1px solid gray', padding:'10px',textAlign:"left"}}>
          <img src={value.image} alt={value.product_name} width="200px" />
          <p style={{color:"gray"}}>{value.makeby}</p>
          <h3>{value.product_name}</h3>
          <span style={{color:"gray"}}><del>{value.O_price}</del> </span>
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

export default ReadyToWear;