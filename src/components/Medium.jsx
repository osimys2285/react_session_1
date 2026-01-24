import "./Medium.css";
// Вы импортировали файл и назвали его myImage
import myImage from '../assets/svg/Play Btn.svg';

function Medium() {
  return (
    <>
      <section className="MainSec">
        <div className="div">
          <h1>We are Invoriem</h1>
          <p>We fulfill international property developments</p>
        </div>

        <main>
            <div className="back">
                {/* ИСПОЛЬЗУЙТЕ ФИГУРНЫЕ СКОБКИ ЗДЕСЬ */}
                <img src={myImage} alt="Play Button" />
            </div>
        </main>
      </section>
    </>
  );
}

export default Medium;