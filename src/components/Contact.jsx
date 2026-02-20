import SectionTitle from "./SectionTitle.jsx";
import { FaUserCircle } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle title="Contact Me" icon={<FaUserCircle />} />

        <div className="contactCard">
          <h3 className="subhead">LET’S TALK</h3>

          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("✅ Submitted (demo). Connect EmailJS / backend later.");
            }}
          >
            <div className="formRow">
              <input className="input" placeholder="Name" required />
              <input
                className="input"
                placeholder="Email"
                type="email"
                required
              />
            </div>
            <textarea
              className="input"
              placeholder="Description"
              rows={6}
              required
            />
            <button className="btn btn--wide" type="submit">
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
