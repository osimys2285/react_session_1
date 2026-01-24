import "./Footer.css";
import instagram from "../assets/svg/instagram.svg";
import facebook from "../assets/svg/facebook.svg";
import likedIn from "../assets/svg/linkedIn.svg";
import twitter from "../assets/svg/twitter.svg";

function Footer() {
  return (
    <>
      <section className="footer">
        <p className="p">Copyright © 2020 Invoriem</p>
        <p>info@invoriem.com</p>
        <div className="Links">
          <img src={instagram} alt="instagram" />
          <img src={facebook} alt="facebook" />
          <img src={twitter} alt="twitter" />
          <img src={likedIn} alt="linkedin" />
        </div>
      </section>
    </>
  );
}

export default Footer;
