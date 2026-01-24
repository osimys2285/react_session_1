import "./App.css";
import logo from './assets/svg/logo.svg'
import arr_wht from './assets/svg/arrow_white.svg'
import arr_grn from './assets/svg/arrow_green.svg'


function App() {
  return (
    <div className="body">
      <header className="header">
        <section className="sect-one">
          <div className="header-div">
            <img className="logo" src={logo} alt="" />
            <button className="about-us">About Us</button>
            <div className="TalkTime">
              <button>Let's Talk</button>
              <img className="arrow-first" src={arr_grn} alt="" />
            </div>
          </div>
        </section>

        <section className="sect-two">
          <div className="div-two">
            <h1 id="h1">We build dreams, not just walls</h1>

            <p id="p">
              Fulfill your international property developments with us
            </p>

            <div className="TalkTime-two">
              <button id="button">Let's Talk</button>
              <img className="arrow-first" src={arr_wht} alt="" />
            </div>
          </div>
        </section>
      </header>

      <main></main>
    </div>
  );
}

export default App;
