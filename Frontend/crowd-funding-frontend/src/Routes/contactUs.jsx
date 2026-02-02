import React from "react";
import NavBar from "../Components/navbar_notLanding";
import Form from "../Components/queryForm";
import ScrollToTop from "../Components/scrollToTop";
import styles from "../Components/styles/contactUs.module.css";
import college from "../Components/assets/logo192.jpeg"

const AboutUs = () => {
  return (
    <React.Fragment>
      <NavBar />
      <ScrollToTop />
      <div className={styles.container}>
        <h1 className={styles.header}>CONTACT US</h1>
        <div className={styles.content}>
        Jyothishmathi Institute of Technology and Science began its journey of excellence in the year 1997 as a self-financial Engineering college under Shalini Vidya Samithi, Karimnagar with a vision of providing technical education to the rural students by our esteemed chairman Sri. Juvvadi Sagar Rao Garu. JITS is approved by the All India Council for Technical Education (AICTE), New Delhi and is affiliated to Jawaharlal Nehru Technological University (JNTU), Hyderabad.

Jyothishmathi has made meteoric progress during the last 22 years in teaching learning process and thrived into one of the top b.tech colleges in Telangana State. The management of Jyothishmathi is zestful and enlightened. It believes in providing a quality and holistic engineering education through a combination of experienced faculty, innovative programs & course work, industry and institute collaboration in providing research and employment opportunities on campus.

Jyothishmathi is driven by a brilliant team of faculty who contribute to an unparalleled reputation for balancing excellence in their fields with a dedication to their students. Many students secured University ranks bringing laurels to the institution. This institution is the most preferred choice of students, parents, faculty and industry and proved itself as a rolemodel in Technical Education.
          <br />
          <br />
          <div className={styles.imageContainer}>
             <img
                        className={styles.image}
                        src={college}
                        alt="aboutUs- jits"
                      />
          </div>
          <div className="row">
            <div className={`col-md-8 ${styles.contactUs}`}>
              <h1 className={styles.inheader}>Get In Touch</h1>
              <p className={styles.inpara}>
                Feel free to contact us in case of any queries
              </p>
              <div className={styles.content}>
                <Form />
              </div>
            </div>
            <div className={`col-md-4 ${styles.details}`}>
              <h1 className={styles.inheader}>Our Office</h1>
              <p className={styles.incontent}>
                <b>JITS</b>
                <br />
                1ST Campus,
                <br />
                NUSTALPUR,
                <br /> KARIMNAGAR, TELANGANA 505001
                <br /> <br />
                For any queries, reach us out at email : jyothishmathi.ac.in
                <br />
                +91-XXXXXXXX
              </p>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default AboutUs;
