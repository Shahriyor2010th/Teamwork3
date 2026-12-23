import "./Hero.css";
import img from "../../assets/IMAGE.png";
import img2 from "../../assets/IMAGE_1.png";

export default function Hero() {
  return (
    <div className="container">
      <div className="left">
        <h1>
          Take <br />
          Care <br />
          of You
        </h1>

        <p>
          Meet the modern finance platform created for physicians,
          by physicians. Your path to financial independence is here.
        </p>

        <button>Join the waitlist</button>
      </div>

      <div className="right">
        <img className="main-img" src={img} alt="Doctor" />
        <img className="secondary-img" src={img2} alt="Doctor consultation" />
      </div>
    </div>
  );
}