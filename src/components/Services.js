import React from "react";
import "./Services.css";

const services = [
  {
    title: "Home Based Nursing Care",
    image: require("../images/health.jpg"),
    description: [
      "We provide skilled home-based nursing care as part of our comprehensive services. Our trained nurses offer expert medical support such as wound care, medication management, chronic disease monitoring, post-surgery recovery assistance and daily living help, all delivered compassionately in the comfort of patients' homes.",
      "This nursing care promotes patient independence, dignity and safety with personalized attention and 24/7 monitoring, reducing the need for hospital visits and enhancing wellbeing.",
    ],
  },
  {
    title: "Elderly Care",
    image: require("../images/health.jpg"),
    description: [
      "Evolve Homecare KE provides specialized elderly care services designed to support seniors at the comfort of their homes. Our trained caregivers assist with daily activities, mobility, personal care and chronic disease management, while promoting independence, dignity, and safety.",
      "This includes compassionate companionship and 24/7 monitoring to ensure well-being and peace of mind for both the elderly and their families.",
    ],
  },
  {
    title: "Respite Care",
    image: require("../images/health.jpg"),
    description: [
      "Respite Care offers temporary relief for family caregivers by providing professional, compassionate care to loved ones in their absence.",
      "This service allows regular carers to rest, recharge or attend to personal needs while ensuring their family members continue to receive skilled support and attention at home.",
    ],
  },
  {
    title: "Physiotherapy",
    image: require("../images/health.jpg"),
    description: [
      "Physiotherapy is key to support patients' recovery and physical well-being at home. We offer personalized treatment plans to improve mobility, manage pain, aid post-surgery rehabilitation and restore physical function.",
      "This is provided by our trained professionals who focus on promoting independence and enhancing quality of life through exercises, manual therapy, and other techniques tailored to each patient's needs.",
    ],
  },
  {
    title: "Occupational Therapy",
    image: require("../images/health.jpg"),
    description: [
      "Our occupational therapy services include personalized assessments and tailored interventions focused on enhancing abilities in activities such as bathing, dressing, mobility and household tasks, often incorporating environmental modifications and adaptive equipment.",
      "The goal is to maximize patients' functional independence, safety, and quality of life in their own homes.",
    ],
  },
  {
    title: "Palliative Care",
    image: require("../images/health.jpg"),
    description: [
      "Evolve Homecare KE's palliative care service focuses on providing compassionate, holistic support to patients with serious, life-limiting illnesses.",
      "This aims to relieve pain and other distressing symptoms while addressing emotional, social and spiritual needs in the comfort of home. This service promotes dignity, comfort and improved quality of life for both patients and their families through personalized care plans and professional, empathetic care providers.",
    ],
  },
  {
    title: "Medical Equipment-Buying and Leasing",
    image: require("../images/health.jpg"),
    description: [
      "We provide access to quality medical equipment for home use, offering both purchase and leasing options.",
      "This supports patients with mobility aids, hospital beds, respiratory devices and other essential homecare equipment, ensuring comfort and convenience while promoting independent, effective care at home.",
    ],
  },
  {
    title: "Training Services",
    image: require("../images/health.jpg"),
    description: [
      "Evolve Homecare KE offers specialized training services designed to equip caregivers and healthcare professionals with the skills needed for quality home-based care.",
      "This training covers essential caregiving skills such as elderly care, medication management, wound care and emergency response. The training also supports professional certification, empowering caregivers for career advancement and ensuring high standards of homecare.",
    ],
  },
  {
    title: "Laboratory Services",
    image: require("../images/health.jpg"),
    description: [
      "As part of our holistic healthcare solutions, we also provide accurate and fast diagnostic tests including blood tests, urinalysis, hormone screenings, infection detection and chronic disease monitoring.",
      "We use modern technology and experienced technicians to deliver precise results, supporting timely diagnosis and effective treatment, all with convenience and confidentiality for patients. This complements our home-based care by enabling comprehensive health monitoring and management.",
    ],
  },
  {
    title: "Pharmacy Services",
    image: require("../images/health.jpg"),
    description: [
      "Evolve Homecare KE's pharmacy services provide reliable access to high-quality prescription and over-the-counter medications, offering expert pharmacist consultations, personalized medication management, and convenient options such as timely refills and home delivery.",
      "These services support safe and effective medication use, affordability, and ease of access, enhancing the overall homecare experience for patients.",
    ],
  },
];

const Services = () => {
  return (
    <section className="services-section">
      {/* <h2 className="services-title">Our Homecare Services</h2> */}
      <div className="services-list">
        {services.map((service, index) => (
          <div
            key={index}
            className={`service-row${index % 2 === 1 ? " reverse" : ""}`}
          >
            {index % 2 === 0 ? (
              <>
                <div className="service-text">
                  <h3 className="service-title">{service.title}</h3>
                  {service.description.map((paragraph, pIndex) => (
                    <p key={pIndex} className="service-desc">
                      {paragraph}
                    </p>
                  ))}
                  
                </div>
                <div className="service-image-content">
                  <div className="service-image-container">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="service-image"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="service-image-content">
                  <div className="service-image-container">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="service-image"
                    />
                  </div>
                </div>
                <div className="service-text">
                  <h3 className="service-title">{service.title}</h3>
                  {service.description.map((paragraph, pIndex) => (
                    <p key={pIndex} className="service-desc">
                      {paragraph}
                    </p>
                  ))}
                  
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
