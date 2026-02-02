import React from "react";
// import { Link } from "react-router-dom";
import logo from "./assets/logo192.jpeg";
import styles from "./styles/footer.module.css";

const Footer = () => {
  return (
    <footer className={`mb-0 p-4 ${styles.footer}`}>
      <div className="row">
        <div className={`col-12 col-sm-6 col-md-4 ${styles.left}`}>
          <a>
            <img src={logo} alt="logo" />
          </a>
          
          <p className={`${styles.caption}`}>
            JYOTHISMATHI INSITUTE OF TECHNOLOGY AND SCIENCE  <br /> 
          </p>
        </div>
        <div className={`col-12 col-sm-6 col-md-4 ${styles.middle}`}>
          <p>
            <b>Follow us on</b>
          </p>
          <a
            className={`${styles.facebook}`}
            href="https://www.google.com/search?q=jit+facebook&rlz=1C1RXQR_enIN1057IN1057&oq=JITS+FACE&gs_lcrp=EgZjaHJvbWUqCAgBEAAYFhgeMgYIABBFGDkyCAgBEAAYFhgeMgoIAhAAGAoYFhgeMgcIAxAAGO8FMgcIBBAAGO8FMgoIBRAAGIAEGKIEMgcIBhAAGO8FMgcIBxAAGO8F0gEJNjU0NWowajE1qAIIsAIB&sourceid=chrome&ie=UTF-8"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fa fa-facebook"></i>
          </a>
          <a
            className={`${styles.linkedin}`}
            href="https://in.linkedin.com/company/jyothishmathi-group-of-institutions"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fa fa-linkedin"></i>
          </a>
          <br />
          <div className={`${styles.links}`}>
            <a className={`${styles.link}`} href="/about-us">
              About
            </a>
            <a className={`${styles.link}`} href="/contact-us">
              Contact Us
            </a>
            <a
              className={`${styles.link}`}
              href="https://www.iiitm.ac.in/index.php/en/"
              target="_blank"
              rel="noreferrer"
            >
              JITS
            </a>
          </div>
        </div>
        <div className={`col-12 col-sm-12 col-md-4 ${styles.right}`}>
          <p className={`${styles.names}`}>
            <span style={{ fontWeight: "bolder" }}>Developed By </span>
            <br />
            <a
              className={`${styles.name}`}
              href="https://www.linkedin.com/in/adhithya-siripuram-9833bb276/"
              target="_blank"
              rel="noreferrer"
            >
              ADITHYA
              
            </a>
            <br />
            <a
              className={`${styles.name}`}
              href="https://www.linkedin.com/in/akshay-vemula-111910250/"
              target="_blank"
              rel="noreferrer"
            >
              AKSHAY
            </a>
            <br />
            <br />
            <span style={{ fontWeight: "bolder" }}>Designed By </span>
            <br />
            <a
              className={`${styles.name}`}
              href="https://in.linkedin.com/in"
              target="_blank"
              rel="noreferrer"
            >
              Raju Yadav
            </a>
            <br />
            <a
              className={`${styles.name}`}
              href="https://in.linkedin.com/in"
              target="_blank"
              rel="noreferrer"
            >
              Vikas chandra 
            </a>
            <br />
          </p>
          <p>
            For any queries, reach out to us at email
            <br />
            <b></b>
          </p>
        </div>
      </div>

      <div className={`${styles.footerBottom}`}>
        <hr className={`${styles.line}`} />
        <p style={{ textAlign: "center" }}>
          Copyright &copy; 2024 JITS. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
