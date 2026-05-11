import React from "react"
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube} from 'react-icons/fa';

const WebFooter =()=>{
    return(
        <div>
            <footer>
        <hr />
      <div style={{ display: "flex", justifyContent: "space-between", padding: "40px 20px" }}>
      
      <div>
        <p style={{ fontWeight: "bold" }}>Help</p>
        <p><a href="#">Frequently Asked Questions</a></p>
        <p><a href="#">Terms & Conditions</a></p>
        <p><a href="#">Privacy Policy</a></p>
        <p><a href="#">Disclaimer</a></p>
      </div>

      <div>
        <p style={{ fontWeight: "bold" }}>More From Khaadi</p>
        <p><a href="#">About Us</a></p>
        <p><a href="#">Blogs</a></p>
        <p><a href="#">Cloth Care</a></p>
      </div>

      <div style={{marginRight:"80px"}}>
        <p style={{ fontWeight: "bolder",}}>Our Social</p>

        <div style={{ display: "flex",marginTop:"20px", fontSize: "30px",justifyContent: "space-around", }}>
          <FaTiktok />
          <FaYoutube />
          <FaFacebook />
          <FaInstagram />
        </div>

        <p style={{ fontWeight: "bold", marginTop: "20px" , marginBottom: "10px" }}>GET THE LATEST NEWS</p>
        <input 
          type="email" 
          placeholder="Email Address" 
          style={{ padding: "10px 14px",}} 
        />
        <button style={{ padding: "6px 10px", background:"black",color:"white",borderRadius:"20px" }}>Confirm</button>
        <hr />
      </div>
    </div>
    <hr />
    </footer>
        </div>
    )
}
export default WebFooter;