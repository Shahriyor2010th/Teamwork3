
import "./Finantial.css";


const solutions = [
  {
    title: "Tailored",
    description:
      "Only for physicians — because there's no one-size-fits-all approach quite like yours.",
  },
  {
    title: "Empowering",
    description:
      "The actionable information you need to make confident financial decisions.",
  },
  {
    title: "Convenient",
    description:
      "Always-on digital solution that fits in seamlessly with your always-on lifestyle.",
  },
];

export default function FinancialSolutions() {
  return (
    <section className="solutions-container">

      {/* LEFT CONTENT */}
      <div className="solutions-left">

        <h2>
          A Financial Solutions
          <br />
          Platform that is...
        </h2>

        <div className="solutions-list">
          {solutions.map((item, index) => (
            <div className="solution-item" key={index}>

              <div className="solution-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <button className="solution-plus">
                +
              </button>

            </div>
          ))}
        </div>

        <button className="learn-more">
          Learn More
        </button>

      </div>

      {/* RIGHT PHONE MOCKUP */}
      <div className="solutions-right">

        <div className="phone">

          <div className="phone-top">
            $
          </div>

          <div className="attend-button">
            Attend
          </div>

          <div className="phone-lines">
            <span></span>
            <span></span>
          </div>

          <div className="phone-card">

            {[1, 2, 3, 4].map((item) => (
              <div className="phone-card-item" key={item}>
                <div className="card-icon">$</div>

                <div className="card-lines">
                  <span></span>
                  <span></span>
                </div>
              </div>
            ))}

          </div>

          <div className="phone-bottom-button"></div>

        </div>

      </div>

    </section>
  );
}
