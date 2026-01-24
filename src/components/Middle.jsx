import "./Middle.css";
// Вы импортировали файл и назвали его myImage
import imageUrl from "../assets/imgs/Slider slides.jpg";

function Middle() {
  return (
    <>
      <section className="MainSec">
        <div className="div">
          <h1>Case Studies</h1>
          <p>
            We deliver a unique and truly bespoke approach to delivering
            international developments to market, with over 10 years success
            around the world.
          </p>
        </div>

        <main>
          <div className="counters">
            <div className="slider-viewport">
              <div className="slider-track">
                {/* Первая копия изображения */}
                <img src={imageUrl} alt="slider" className="slider-img" />
                {/* Вторая копия изображения для бесшовности */}
                <img src={imageUrl} alt="slider" className="slider-img" />
              </div>
            </div>
          </div>
        </main>
      </section>
    </>
  );
}

export default Middle;
