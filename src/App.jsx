
// // src/App.jsx (or App.js)
// import React, { useEffect, useState, useRef } from "react";
// import styled from "styled-components";
// import emailjs from "@emailjs/browser";
// import "./App.css";
// import Navbar from "./Navbar.jsx";

// // 🔹 IMPORT LOCAL STUDENT IMAGES
// import img1 from "./assets/Ankita Mishra.jpg";
// import img2 from "./assets/Arti Nimkar.jpg";
// import img3 from "./assets/Biswajit Behera.jpg";
// import img4 from "./assets/Hara prasad Patra.jpg";
// import img5 from "./assets/Hrushikesh Pradhan.jpg";
// import img6 from "./assets/K Hari Krishna.jpg"; // Now img6
// import img7 from "./assets/Kiran Anga.jpg"; // Now img7 (renamed to resolve conflict)
// import img8 from "./assets/Komal Kumre.jpg"; // Now img8 (shifted down)
// import img9 from "./assets/M Sharmila.jpg"; // Now img9 (shifted down)
// import img10 from "./assets/Mahmood Mujahar.jpg"; // Now img10 (shifted down)
// import img11 from "./assets/Nadiminti vinay.jpg"; // Now img11 (shifted down)
// import img12 from "./assets/Niyamol nair.jpg"; // Now img12 (shifted down)
// import img13 from "./assets/Priyanka Mohankar.jpg"; // Now img13 (shifted down)
// import img14 from "./assets/Rajalaxmi Mallick.jpg"; // Now img14 (shifted down)
// import img15 from "./assets/Rajendra Kumar Mahalik.jpg"; // Now img15 (shifted down)
// import img16 from "./assets/Rama Raman Jagadev.jpg"; // Now img16 (shifted down)
// import img17 from "./assets/Rojalin Gouda.jpg"; // Now img17 (shifted down)
// import img18 from "./assets/Saladi Pravalika.jpg"; // Now img18 (shifted down)
// import img19 from "./assets/Sandep .jpg"; // Now img19 (shifted down)
// import img20 from "./assets/Shwetha Mahabaleshwara.jpg"; // Now img20 (shifted down)
// import img21 from "./assets/Srijan Srivastava.jpg"; // Now img21 (shifted down)
// import img22 from "./assets/Subhrajit Beura.jpg"; // Now img22 (shifted down)
// import img23 from "./assets/Suryakanta Sahoo.jpg"; // Now img23 (shifted down)
// import img24 from "./assets/Tanmay Bisan.jpg"; // Now img24 (shifted down)
// import img25 from "./assets/Tanu Choudhary.jpg"; // Now img25 (shifted down)
// import img26 from "./assets/Urvashi Sonkawade.jpg"; // Now img26 (shifted down)
// import img27 from "./assets/Vijaya manikanta Kottu.jpg"; // Now img27 (shifted down)
// import img28 from "./assets/Yellaswamy.jpg"; // Now img28 (shifted down)
// import img29 from "./assets/Zarafshan Begum.jpg"; // Added as img29

// // 🔹 STUDENT DATA
// const students = [
//   { id: 1, name: "Ankita Mishra", image: img1, description: "Industry-Level Exposure,Real-Time Problem-Solving,Teamwork & Communication" },
//   { id: 2, name: "Arti Nimkar", image: img2, description: "Empowering, Growth, Reliable" },
//   { id: 3, name: "Biswajit Behera", image: img3, description: "Supportive team members, Productive work environment, Good mentorship support" },
//   { id: 4, name: "Hara Prasad Patra", image: img4, description: "Critical Thinking Development, Office Culture Awareness" },
//   { id: 5, name: "Hrushikesh Pradhan", image: img5, description: "Real-World Learnings, Workplace Readiness, Corporate Experience" },
//   { id: 6, name: "K Hari Krishna", image: img6, description: "" }, // New Entry
//   { id: 7, name: "Kiran Anga", image: img7, description: "Internship fuels growth" }, // Shifted ID/Image
//   { id: 8, name: "Komal Kumre", image: img8, description: "Knowledge gaining, Real Time problem solving, corporate experience" },
//   { id: 9, name: "M Sharmila", image: img9, description: "" },
//   { id: 10, name: "Mahmood Mujahar", image: img10, description: "" },
//   { id: 11, name: "Nadiminti Vinay", image: img11, description: "" },
//   { id: 12, name: "Niyamol Nair", image: img12, description: "Insightful corporate practices,Skill-building opportunity,Supportive and motivating" },
//   { id: 13, name: "Priyanka Mohankar", image: img13, description: "" },
//   { id: 14, name: "Rajalaxmi Mallick", image: img14, description: "Knowledge gaining, Skill enhancing, Future-ready" },
//   { id: 15, name: "Rajendra Kumar Mahalik", image: img15, description: "Career-shaping experience, Corporate exposure gained and Great learning journey" },
//   { id: 16, name: "Rama Raman Jagadev", image: img16, description: "Supportive mentors,Good environment,Soft skills improved" },
//   { id: 17, name: "Rojalin Gouda", image: img17, description: "Career Focused Learning Path, Future Workplace Skillest Development" },
//   { id: 18, name: "Saladi Pravalika", image: img18, description: "" },
//   { id: 19, name: "Sandeep", image: img19, description: "" },
//   { id: 20, name: "Shwetha Mahabaleshwara", image: img20, description: "" },
//   { id: 21, name: "Srijan Srivastava", image: img21, description: "Practical industry exposure, Corporate work experience, Supportive mentors" },
//   { id: 22, name: "Subhrajit Beura", image: img22, description: "Empowering, Industry-Exposure, Career-Shaping" },
//   { id: 23, name: "Suryakanta Sahoo", image: img23, description: "Decision-Making Capability , Team Collaboration Experience" },
//   { id: 24, name: "Tanmay Bisan", image: img24, description: "Learning Opportunities Structured Process, Skill Development" },
//   { id: 25, name: "Tanu Choudhary", image: img25, description: "" },
//   { id: 26, name: "Urvashi Sonkawade", image: img26, description: "" },
//   { id: 27, name: "Vijaya Manikanta Kottu", image: img27, description: "" },
//   { id: 28, name: "Yellaswamy", image: img28, description: "" },
//   { id: 29, name: "Zarafshan Begum", image: img29, description: "Real world exposure,teamwork,communication skills" }, // Shifted to img29 (assuming img28 in original list was Zarafshan Begum.jpg)
// ].map((s) => ({
//   ...s,

// }));

// function App() {
//   const [theme, setTheme] = useState("dark");

//   // Feedback state
//   const [fbName, setFbName] = useState("");
//   const [fbRole, setFbRole] = useState("");
//   const [fbMessage, setFbMessage] = useState("");
//   const [submittedFeedbacks, setSubmittedFeedbacks] = useState([]);

//   // EmailJS + success animation state
//   const formRef = useRef(null);
//   const [isSending, setIsSending] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");

//   useEffect(() => {
//     document.body.classList.toggle("theme-light", theme === "light");
//     document.body.classList.toggle("theme-dark", theme === "dark");
//   }, [theme]);

//   const handleToggleTheme = () => {
//     setTheme((prev) => (prev === "dark" ? "light" : "dark"));
//   };

//   const handleFeedbackSubmit = (e) => {
//     e.preventDefault();

//     if (!fbName.trim() || !fbMessage.trim()) {
//       alert("Please fill in your name and message.");
//       return;
//     }

//     setIsSending(true);

//     // 🔹 Replace with your real EmailJS IDs from dashboard
//     const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
//     const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
//     const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;



//     emailjs
//       .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
//       .then(
//         () => {
//           // Store feedback locally
//           const newFeedback = {
//             id: Date.now(),
//             name: fbName.trim(),
//             role: fbRole.trim(),
//             message: fbMessage.trim(),
//           };
//           setSubmittedFeedbacks((prev) => [newFeedback, ...prev]);

//           // Auto-clear form
//           setFbName("");
//           setFbRole("");
//           setFbMessage("");
//           if (formRef.current) {
//             formRef.current.reset();
//           }

//           // Success toast animation
//           setSuccessMessage("Thank you! Your feedback has been sent.");
//           setTimeout(() => setSuccessMessage(""), 3000);
//         },
//         () => {
//           alert(
//             "Something went wrong while sending the email. Please check your EmailJS configuration."
//           );
//         }
//       )
//       .finally(() => {
//         setIsSending(false);
//       });
//   };

//   return (
//     <div className="page-wrapper" id="top">
//       <Navbar currentTheme={theme} onToggleTheme={handleToggleTheme} />

//       <main>
//         {/* Hero / Poster Message */}
//         <section className="hero" id="home">
//           <div className="hero-label">Student Appreciation Note</div>
//           <h1 className="hero-title">A Heartfelt Thank You</h1>
//           <p className="hero-subtitle">
//             Honouring the trainers and mentors who shaped our confidence,
//             communication, and character.
//           </p>
//           <div className="hero-divider" />

//           <div className="hero-text-block">
//             <p>
//               We, the students, extend our heartfelt gratitude to our respected
//               trainers and mentors for your exceptional guidance, dedication,
//               and support throughout our soft-skills training journey. You have
//               helped us develop stronger communication, professional behaviour,
//               teamwork, and confidence for real-world opportunities.
//             </p>

//             <p>More Than Skills — You Gave Us Perspective</p>
//             <ul>
//               <li>You taught us to speak with clarity.</li>
//               <li>To present with confidence.</li>
//               <li>To work with respect.</li>
//               <li>To behave with professionalism.</li>
//               <li>And above all, to believe in our own potential.</li>
//             </ul>

//             <p>
//               Your mentorship has gone beyond skills. You taught us how to speak
//               with clarity, present with confidence, collaborate with respect,
//               and conduct ourselves with professionalism. These are not just
//               topics from a session, but lifelong assets we will carry into
//               every interview, every team, and every organisation we become part
//               of.
//             </p>
//             <p>
//               This page stands as a token of our appreciation for your patience,
//               encouragement, and belief in our potential. Thank you for
//               transforming learning into growth and guidance into inspiration.
//             </p>
//           </div>

//           <div className="hero-footer">
//             <div className="hero-sign">
//               With sincere gratitude,
//               <br />
//               All the Students (PMIS Batch 1)
//             </div>
//             <div className="hero-meta"></div>
//           </div>
//         </section>

//         {/* Trainers */}
//         <section id="trainers">
//           <h2>Architects of Our Growth</h2>

//           <div className="trainer-grid">
//             {[
//               "Bidisha Sinha Roy",
//               "Oyceline V",
//               "Kritika S.A",
//               "Epsyclara M",
//               "Geethu Goose",
//               "Harshitha Sr",
//               "Samir Jain",
//               "Sheena Mathew",
//               "Kishor Pramanik",
//               "Ambujakshan Nair",
//               "Priya Joseph Rajkumar",
//               "Ananta Katayani",
//               "Manoj Kumar",
//               "Sharmistha Mazumder",
//               "Sreeja Ramchandran",
//               "Tresa Maria",
//               "Farnush Kumar"
//             ].map((name, index) => (
//               <div className="trainer-card" key={index}>
//                 <div className="trainer-photo" />
//                 <div className="trainer-name">{name}</div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Students – all 20 */}
//         <section id="students">
//           <h2>Student Voices &amp; Memories</h2>
//           <p className="section-intro">
//             Celebrating every student who made this internship journey special.
//           </p>

//           <div className="card-grid">
//             {students.map((s) => (
//               <div className="card" key={s.id}>
//                 <div
//                   className="student-photo"
//                   style={{
//                     width: "100%",
//                     height: "50vh",
//                     borderRadius: "12px",
//                     backgroundImage: `url(${s.image})`,
//                     backgroundSize: "cover",
//                     backgroundPosition: "center",
//                     marginBottom: "10px",
//                   }}
//                 />
//                 <div className="card-title">{s.name}</div>
//                 {/* <div className="card-subtitle">
//                   Student ID: {s.id.toString().padStart(2, "0")}
//                 </div> */}
//                 <div className="card-text">{s.description}</div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Feedback Page */}
//         <section id="feedback">
//           <h2>A Note to Your Students</h2>
//           <p className="section-intro">
//             Dear Trainers and Mentors, we invite you to share a short message,
//             guidance, or appreciation note for the students who have been part of
//             this internship journey. Your words will motivate and inspire us.
//           </p>


//           <StyledFeedbackWrapper>
//             {successMessage && (
//               <div className="success-toast">{successMessage}</div>
//             )}

//             <form
//               ref={formRef}
//               className="feedback-box"
//               onSubmit={handleFeedbackSubmit}
//             >
//               <p>FEEDBACK</p>

//               {/* Floating Name Input */}
//               <div className="form__group field">
//                 <input
//                   name="user_name"
//                   type="text"
//                   className="form__field"
//                   placeholder="Name"
//                   value={fbName}
//                   onChange={(e) => setFbName(e.target.value)}
//                   required
//                 />
//                 <label htmlFor="name" className="form__label">
//                   Your Name
//                 </label>
//               </div>

//               {/* Floating Role Input */}
//               <div className="form__group field">
//                 <input
//                   name="user_role"
//                   type="text"
//                   className="form__field"
//                   placeholder="Role"
//                   value={fbRole}
//                   onChange={(e) => setFbRole(e.target.value)}
//                 />
//                 <label htmlFor="role" className="form__label">
//                   Your Mail/Number
//                 </label>
//               </div>

//               {/* Floating Message Input */}
//               <div className="form__group field">
//                 <textarea
//                   name="message"
//                   className="form__field"
//                   placeholder="Message"
//                   rows="3"
//                   value={fbMessage}
//                   onChange={(e) => setFbMessage(e.target.value)}
//                   required
//                   style={{ resize: "none" }}
//                 />
//                 <label htmlFor="message" className="form__label">
//                   Your Message
//                 </label>
//               </div>

//               <button
//                 type="submit"
//                 className={`submit-btn ${isSending ? "disabled" : ""}`}
//                 disabled={isSending}
//               >
//                 {isSending ? "SENDING..." : "SUBMIT"}
//               </button>
//             </form>
//           </StyledFeedbackWrapper>

//           {/* Recent feedback list */}
//           {submittedFeedbacks.length > 0 && (
//             <div className="feedback-list">
//               <h3>Recent Feedback</h3>
//               {submittedFeedbacks.map((f) => (
//                 <div className="feedback-item" key={f.id}>
//                   <p className="feedback-name">
//                     {f.name}
//                     {f.role && ` • ${f.role}`}
//                   </p>
//                   <p className="feedback-message">{f.message}</p>
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>
//       </main>

//       {/* Footer */}
//       <footer className="footer">
//         <p>
//           <strong>Disclaimer:</strong> All student photos and content belong to
//           their respective owners. This page is created only for appreciation
//           and academic purposes.
//         </p>
//       </footer>
//     </div>
//   );
// }

// /* 🎨 Styled feedback wrapper – SUBSCRIBE-style + floating inputs */
// const StyledFeedbackWrapper = styled.div`
//   display: flex;
//   justify-content: center;
//   margin: 20px 0 40px;
//   position: relative;

//   .feedback-box {
//     position: relative;
//     height: auto;
//     width: 280px;
//     padding: 24px 20px 36px;
//     background-color: #fff;
//     border-radius: 4px;
//     color: #333;
//     box-shadow: 0px 0px 60px 5px rgba(0, 0, 0, 0.4);
//   }

//   .feedback-box:after {
//     position: absolute;
//     content: "";
//     right: -10px;
//     bottom: 18px;
//     width: 0;
//     height: 0;
//     border-right: 10px solid transparent;
//     border-bottom: 10px solid #1a044e;
//   }

//   .feedback-box p {
//     text-align: center;
//     font-size: 20px;
//     font-weight: bold;
//     letter-spacing: 4px;
//     line-height: 28px;
//     margin-bottom: 8px;
//   }

//   .submit-btn {
//     position: absolute;
//     border-radius: 30px;
//     border-bottom-right-radius: 0;
//     border-top-right-radius: 0;
//     background-color: #0f0092;
//     color: #fff;
//     padding: 10px 26px;
//     display: inline-block;
//     font-size: 12px;
//     font-weight: bold;
//     letter-spacing: 5px;
//     right: -10px;
//     bottom: -20px;
//     cursor: pointer;
//     transition: all 0.25s ease;
//     box-shadow: -5px 6px 20px 0px rgba(26, 26, 26, 0.4);
//     border: none;
//   }

//   .submit-btn:hover {
//     background-color: #07013d;
//     box-shadow: -5px 6px 20px 0px rgba(88, 88, 88, 0.569);
//   }

//   .submit-btn.disabled {
//     opacity: 0.7;
//     cursor: default;
//     box-shadow: none;
//   }

//   .success-toast {
//     position: absolute;
//     top: -50px;
//     background: #16a34a;
//     color: #f9fafb;
//     padding: 8px 16px;
//     border-radius: 999px;
//     font-size: 0.85rem;
//     box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35);
//     animation: slideUpFade 0.4s ease-out;
//     white-space: nowrap;
//   }

//   @keyframes slideUpFade {
//     from {
//       opacity: 0;
//       transform: translateY(10px);
//     }
//     to {
//       opacity: 1;
//       transform: translateY(0);
//     }
//   }

//   /* 🔹 Floating Input Style */
//   .form__group {
//     position: relative;
//     padding: 15px 0 0;
//     width: 100%;
//     margin-top: 12px;
//   }

//   .form__field {
//     font-family: inherit;
//     width: 100%;
//     border: none;
//     border-bottom: 2px solid #9b9b9b;
//     outline: 0;
//     font-size: 16px;
//     color: #333;
//     padding: 7px 0;
//     background: transparent;
//     transition: border-color 0.2s;
//   }

//   .form__field::placeholder {
//     color: transparent;
//   }

//   .form__field:placeholder-shown ~ .form__label {
//     font-size: 16px;
//     cursor: text;
//     top: 20px;
//   }

//   .form__label {
//     position: absolute;
//     top: 0;
//     display: block;
//     transition: 0.2s;
//     font-size: 16px;
//     color: #9b9b9b;
//     pointer-events: none;
//   }

//   .form__field:focus {
//     padding-bottom: 6px;
//     font-weight: 700;
//     border-width: 3px;
//     border-image: linear-gradient(to right, #116399, #38caef);
//     border-image-slice: 1;
//   }

//   .form__field:focus ~ .form__label {
//     top: 0;
//     font-size: 16px;
//     color: #38caef;
//     font-weight: 700;
//   }

//   .form__field:required,
//   .form__field:invalid {
//     box-shadow: none;
//   }
// `;

// export default App;




// src/App.jsx (or App.js)
import React, { useEffect, useState, useRef } from "react";
import styled from "styled-components";
import emailjs from "@emailjs/browser";
import "./App.css";
import Navbar from "./Navbar.jsx";

// 🔹 IMPORT LOCAL STUDENT IMAGES
import img1 from "./assets/Ankita Mishra.jpg";
import img2 from "./assets/Arti Nimkar.jpg";
import img3 from "./assets/Biswajit Behera.jpg";
import img4 from "./assets/Hara prasad Patra.jpg";
import img5 from "./assets/Hrushikesh Pradhan.jpg";
import img6 from "./assets/K Hari Krishna.jpg";
import img7 from "./assets/Kiran Anga.jpg";
import img8 from "./assets/Komal Kumre.jpg";
import img9 from "./assets/M Sharmila.jpg";
import img10 from "./assets/Mahmood Mujahar.jpg";
import img11 from "./assets/Nadiminti vinay.jpg";
import img12 from "./assets/Niyamol nair.jpg";
import img13 from "./assets/Priyanka Mohankar.jpg";
import img14 from "./assets/Rajalaxmi Mallick.jpg";
import img15 from "./assets/Rajendra Kumar Mahalik.jpg";
import img16 from "./assets/Rama Raman Jagadev.jpg";
import img17 from "./assets/Rojalin Gouda.jpg";
import img18 from "./assets/Saladi Pravalika.jpg";
import img19 from "./assets/Sandep .jpg";
import img20 from "./assets/Shwetha Mahabaleshwara.jpg";
import img21 from "./assets/Srijan Srivastava.jpg";
import img22 from "./assets/Subhrajit Beura.jpg";
import img23 from "./assets/Suryakanta Sahoo.jpg";
import img24 from "./assets/Tanmay Bisan.jpg";
import img25 from "./assets/Tanu Choudhary.jpg";
import img26 from "./assets/Urvashi Sonkawade.jpg";
import img27 from "./assets/Vijaya manikanta Kottu.jpg";
import img28 from "./assets/Yellaswamy.jpg";
import img29 from "./assets/Zarafshan Begum.jpg";

// 🔹 STUDENT DATA
const students = [
  {
    id: 1,
    name: "Ankita Mishra",
    image: img1,
    description:
      "Industry-Level Exposure,Real-Time Problem-Solving,Teamwork & Communication",
  },
  {
    id: 2,
    name: "Arti Nimkar",
    image: img2,
    description: "Empowering, Growth, Reliable",
  },
  {
    id: 3,
    name: "Biswajit Behera",
    image: img3,
    description:
      "Supportive team members, Productive work environment, Good mentorship support",
  },
  {
    id: 4,
    name: "Hara Prasad Patra",
    image: img4,
    description: "Critical Thinking Development, Office Culture Awareness",
  },
  {
    id: 5,
    name: "Hrushikesh Pradhan",
    image: img5,
    description:
      "Real-World Learnings, Workplace Readiness, Corporate Experience",
  },
  { id: 6, name: "K Hari Krishna", image: img6, description: "" },
  {
    id: 7,
    name: "Kiran Anga",
    image: img7,
    description: "Internship fuels growth",
  },
  {
    id: 8,
    name: "Komal Kumre",
    image: img8,
    description:
      "Knowledge gaining, Real Time problem solving, corporate experience",
  },
  { id: 9, name: "M Sharmila", image: img9, description: "" },
  { id: 10, name: "Mahmood Mujahar", image: img10, description: "" },
  { id: 11, name: "Nadiminti Vinay", image: img11, description: "" },
  {
    id: 12,
    name: "Niyamol Nair",
    image: img12,
    description:
      "Insightful corporate practices,Skill-building opportunity,Supportive and motivating",
  },
  { id: 13, name: "Priyanka Mohankar", image: img13, description: "" },
  {
    id: 14,
    name: "Rajalaxmi Mallick",
    image: img14,
    description: "Knowledge gaining, Skill enhancing, Future-ready",
  },
  {
    id: 15,
    name: "Rajendra Kumar Mahalik",
    image: img15,
    description:
      "Career-shaping experience, Corporate exposure gained and Great learning journey",
  },
  {
    id: 16,
    name: "Rama Raman Jagadev",
    image: img16,
    description: "Supportive mentors,Good environment,Soft skills improved",
  },
  {
    id: 17,
    name: "Rojalin Gouda",
    image: img17,
    description: "Career Focused Learning Path, Future Workplace Skillest Development",
  },
  { id: 18, name: "Saladi Pravalika", image: img18, description: "" },
  { id: 19, name: "Sandeep", image: img19, description: "" },
  { id: 20, name: "Shwetha Mahabaleshwara", image: img20, description: "" },
  {
    id: 21,
    name: "Srijan Srivastava",
    image: img21,
    description:
      "Practical industry exposure, Corporate work experience, Supportive mentors",
  },
  {
    id: 22,
    name: "Subhrajit Beura",
    image: img22,
    description: "Empowering, Industry-Exposure, Career-Shaping",
  },
  {
    id: 23,
    name: "Suryakanta Sahoo",
    image: img23,
    description: "Decision-Making Capability , Team Collaboration Experience",
  },
  {
    id: 24,
    name: "Tanmay Bisan",
    image: img24,
    description: "Learning Opportunities Structured Process, Skill Development",
  },
  { id: 25, name: "Tanu Choudhary", image: img25, description: "" },
  { id: 26, name: "Urvashi Sonkawade", image: img26, description: "" },
  { id: 27, name: "Vijaya Manikanta Kottu", image: img27, description: "" },
  { id: 28, name: "Yellaswamy", image: img28, description: "" },
  {
    id: 29,
    name: "Zarafshan Begum",
    image: img29,
    description: "Real world exposure,teamwork,communication skills",
  },
].map((s) => ({
  ...s,
}));

function App() {
  const [theme, setTheme] = useState("dark");

  // Feedback state
  const [fbName, setFbName] = useState("");
  const [fbRole, setFbRole] = useState("");
  const [fbMessage, setFbMessage] = useState("");
  const [submittedFeedbacks, setSubmittedFeedbacks] = useState([]);

  // EmailJS + success animation state
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    document.body.classList.toggle("theme-light", theme === "light");
    document.body.classList.toggle("theme-dark", theme === "dark");
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();

    if (!fbName.trim() || !fbMessage.trim()) {
      alert("Please fill in your name and message.");
      return;
    }

    setIsSending(true);

    // 🔹 EmailJS IDs from Vite environment variables (.env)
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Optional: simple safety check
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      alert("EmailJS configuration is missing. Please check your .env values.");
      setIsSending(false);
      return;
    }

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        () => {
          // Store feedback locally
          const newFeedback = {
            id: Date.now(),
            name: fbName.trim(),
            role: fbRole.trim(),
            message: fbMessage.trim(),
          };
          setSubmittedFeedbacks((prev) => [newFeedback, ...prev]);

          // Auto-clear form
          setFbName("");
          setFbRole("");
          setFbMessage("");
          if (formRef.current) {
            formRef.current.reset();
          }

          // Success toast animation
          setSuccessMessage("Thank you! Your feedback has been sent.");
          setTimeout(() => setSuccessMessage(""), 3000);
        },
        (error) => {
          console.error("EmailJS FAILED:", error);
          alert(
            "Something went wrong while sending the email. Please check your EmailJS configuration."
          );
        }
      )
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <div className="page-wrapper" id="top">
      <Navbar currentTheme={theme} onToggleTheme={handleToggleTheme} />

      <main>
        {/* Hero / Poster Message */}
        <section className="hero" id="home">
          <div className="hero-label">Student Appreciation Note</div>
          <h1 className="hero-title">A Heartfelt Thank You</h1>
          <p className="hero-subtitle">
            Honouring the trainers and mentors who shaped our confidence,
            communication, and character.
          </p>
          <div className="hero-divider" />

          <div className="hero-text-block">
            <p>
              We, the students, extend our heartfelt gratitude to our respected
              trainers and mentors for your exceptional guidance, dedication,
              and support throughout our soft-skills training journey. You have
              helped us develop stronger communication, professional behaviour,
              teamwork, and confidence for real-world opportunities.
            </p>

            <p>More Than Skills — You Gave Us Perspective</p>
            <ul>
              <li>You taught us to speak with clarity.</li>
              <li>To present with confidence.</li>
              <li>To work with respect.</li>
              <li>To behave with professionalism.</li>
              <li>And above all, to believe in our own potential.</li>
            </ul>

            <p>
              Your mentorship has gone beyond skills. You taught us how to speak
              with clarity, present with confidence, collaborate with respect,
              and conduct ourselves with professionalism. These are not just
              topics from a session, but lifelong assets we will carry into
              every interview, every team, and every organisation we become part
              of.
            </p>
            <p>
              This page stands as a token of our appreciation for your patience,
              encouragement, and belief in our potential. Thank you for
              transforming learning into growth and guidance into inspiration.
            </p>
          </div>

          <div className="hero-footer">
            <div className="hero-sign">
              With sincere gratitude,
              <br />
              All the Students (PMIS Batch 1)
            </div>
            <div className="hero-meta"></div>
          </div>
        </section>

        {/* Trainers */}
        <section id="trainers">
          <h2>Architects of Our Growth</h2>

          <div className="trainer-grid">
            {[
              "Bidisha Sinha Roy",
              "Oyceline V",
              "Kritika S.A",
              "Epsyclara M",
              "Geethu Goose",
              "Harshitha Sr",
              "Samir Jain",
              "Sheena Mathew",
              "Kishor Pramanik",
              "Ambujakshan Nair",
              "Priya Joseph Rajkumar",
              "Ananta Katayani",
              "Manoj Kumar",
              "Sharmistha Mazumder",
              "Sreeja Ramchandran",
              "Tresa Maria",
              "Farnush Kumar",
            ].map((name, index) => (
              <div className="trainer-card" key={index}>
                <div className="trainer-photo" />
                <div className="trainer-name">{name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Students */}
        <section id="students">
          <h2>Student Voices &amp; Memories</h2>
          <p className="section-intro">
            Celebrating every student who made this internship journey special.
          </p>

          <div className="card-grid">
            {students.map((s) => (
              <div className="card" key={s.id}>
                <div
                  className="student-photo"
                  style={{
                    width: "100%",
                    height: "50vh",
                    borderRadius: "12px",
                    backgroundImage: `url(${s.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    marginBottom: "10px",
                  }}
                />
                <div className="card-title">{s.name}</div>
                <div className="card-text">{s.description}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Feedback Page */}
        <section id="feedback">
          <h2>A Note to Your Students</h2>
          <p className="section-intro">
            Dear Trainers and Mentors, we invite you to share a short message,
            guidance, or appreciation note for the students who have been part
            of this internship journey. Your words will motivate and inspire us.
          </p>

          <StyledFeedbackWrapper>
            {successMessage && (
              <div className="success-toast">{successMessage}</div>
            )}

            <form
              ref={formRef}
              className="feedback-box"
              onSubmit={handleFeedbackSubmit}
            >
              <p>FEEDBACK</p>

              {/* Floating Name Input */}
              <div className="form__group field">
                <input
                  name="user_name"
                  type="text"
                  className="form__field"
                  placeholder="Name"
                  value={fbName}
                  onChange={(e) => setFbName(e.target.value)}
                  required
                />
                <label htmlFor="name" className="form__label">
                  Your Name
                </label>
              </div>

              {/* Floating Role Input */}
              <div className="form__group field">
                <input
                  name="user_role"
                  type="text"
                  className="form__field"
                  placeholder="Role"
                  value={fbRole}
                  onChange={(e) => setFbRole(e.target.value)}
                />
                <label htmlFor="role" className="form__label">
                  Your Mail/Number
                </label>
              </div>

              {/* Floating Message Input */}
              <div className="form__group field">
                <textarea
                  name="message"
                  className="form__field"
                  placeholder="Message"
                  rows="3"
                  value={fbMessage}
                  onChange={(e) => setFbMessage(e.target.value)}
                  required
                  style={{ resize: "none" }}
                />
                <label htmlFor="message" className="form__label">
                  Your Message
                </label>
              </div>

              <button
                type="submit"
                className={`submit-btn ${isSending ? "disabled" : ""}`}
                disabled={isSending}
              >
                {isSending ? "SENDING..." : "SUBMIT"}
              </button>
            </form>
          </StyledFeedbackWrapper>

          {/* Recent feedback list */}
          {submittedFeedbacks.length > 0 && (
            <div className="feedback-list">
              <h3>Recent Feedback</h3>
              {submittedFeedbacks.map((f) => (
                <div className="feedback-item" key={f.id}>
                  <p className="feedback-name">
                    {f.name}
                    {f.role && ` • ${f.role}`}
                  </p>
                  <p className="feedback-message">{f.message}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>
          <strong>Disclaimer:</strong> All student photos and content belong to
          their respective owners. This page is created only for appreciation
          and academic purposes.
        </p>
      </footer>
    </div>
  );
}

/* 🎨 Styled feedback wrapper – SUBSCRIBE-style + floating inputs */
const StyledFeedbackWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin: 20px 0 40px;
  position: relative;

  .feedback-box {
    position: relative;
    height: auto;
    width: 280px;
    padding: 24px 20px 36px;
    background-color: #fff;
    border-radius: 4px;
    color: #333;
    box-shadow: 0px 0px 60px 5px rgba(0, 0, 0, 0.4);
  }

  .feedback-box:after {
    position: absolute;
    content: "";
    right: -10px;
    bottom: 18px;
    width: 0;
    height: 0;
    border-right: 10px solid transparent;
    border-bottom: 10px solid #1a044e;
  }

  .feedback-box p {
    text-align: center;
    font-size: 20px;
    font-weight: bold;
    letter-spacing: 4px;
    line-height: 28px;
    margin-bottom: 8px;
  }

  .submit-btn {
    position: absolute;
    border-radius: 30px;
    border-bottom-right-radius: 0;
    border-top-right-radius: 0;
    background-color: #0f0092;
    color: #fff;
    padding: 10px 26px;
    display: inline-block;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 5px;
    right: -10px;
    bottom: -20px;
    cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: -5px 6px 20px 0px rgba(26, 26, 26, 0.4);
    border: none;
  }

  .submit-btn:hover {
    background-color: #07013d;
    box-shadow: -5px 6px 20px 0px rgba(88, 88, 88, 0.569);
  }

  .submit-btn.disabled {
    opacity: 0.7;
    cursor: default;
    box-shadow: none;
  }

  .success-toast {
    position: absolute;
    top: -50px;
    background: #16a34a;
    color: #f9fafb;
    padding: 8px 16px;
    border-radius: 999px;
    font-size: 0.85rem;
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35);
    animation: slideUpFade 0.4s ease-out;
    white-space: nowrap;
  }

  @keyframes slideUpFade {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* 🔹 Floating Input Style */
  .form__group {
    position: relative;
    padding: 15px 0 0;
    width: 100%;
    margin-top: 12px;
  }

  .form__field {
    font-family: inherit;
    width: 100%;
    border: none;
    border-bottom: 2px solid #9b9b9b;
    outline: 0;
    font-size: 16px;
    color: #333;
    padding: 7px 0;
    background: transparent;
    transition: border-color 0.2s;
  }

  .form__field::placeholder {
    color: transparent;
  }

  .form__field:placeholder-shown ~ .form__label {
    font-size: 16px;
    cursor: text;
    top: 20px;
  }

  .form__label {
    position: absolute;
    top: 0;
    display: block;
    transition: 0.2s;
    font-size: 16px;
    color: #9b9b9b;
    pointer-events: none;
  }

  .form__field:focus {
    padding-bottom: 6px;
    font-weight: 700;
    border-width: 3px;
    border-image: linear-gradient(to right, #116399, #38caef);
    border-image-slice: 1;
  }

  .form__field:focus ~ .form__label {
    top: 0;
    font-size: 16px;
    color: #38caef;
    font-weight: 700;
  }

  .form__field:required,
  .form__field:invalid {
    box-shadow: none;
  }
`;

export default App;

