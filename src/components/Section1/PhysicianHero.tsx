
import  "./PhysicianHero.css";
import img from "../../../public/images/imgsection1.png"

const PhysicianHero = () => {
  return (
    <section className='hero'>
      <div className="content">
        <h1 className="title">
          The Financial Independence
          <br />
          Platform for Physicians
        </h1>

        <p className="description">
          Doctors make so many sacrifices for the greater good,
          including their own financial wellbeing. Attend is a
          comprehensive digital finance platform designed to
          change that. Now you can take care of yourself the way
          you take care of your patients.
        </p>
      </div>

      <div className="imageWrapper">
        <img
          src={img}
          alt="Physician using a smartphone"
          className="image"
        />
      </div>
    </section>
  );
};

export default PhysicianHero;
