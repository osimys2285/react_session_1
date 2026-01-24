import "./Header.css";

function Header() {
  return (
    <header className="Header-side header">
      <section className="sect-one">
        <div className="header-div">
          <img className="logo" src="../assets/svg/logo.svg" alt="" />
          <button className="about-us">About Us</button>
          <div className="TalkTime">
            <button>Let's Talk</button>
            <img
              className="arrow-first"
              src="../assets/svg/logo.jpg"
              alt=""
            />
          </div>
        </div>
      </section>

      <section className="sect-two">
        <div>
          <h1></h1>

          <p></p>

          <div className="TalkTime-two">
            <button>Let's Talk</button>
            <img
              className="arrow-first"
              src="../assets/svg/logo.jpg"
              alt=""
            />
          </div>
        </div>
      </section>
    </header>
  );
}

export default Header;
