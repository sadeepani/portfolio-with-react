import React from 'react';

export default function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <div className="about-container">
        <section id="profile" className="profile">
          <div className="profile-image">
            <img src="src/image/profile.jpg" alt="Sadeepani Nanayakkara" className="profile-img" />
          </div>
        </section>
        <p>
          I am a Software Engineer currently working as a temporary employee at LankaTech Innovations. Prior to
          that, I honed my technical skills as an ICT Technician at the University of Colombo, managing and
          supporting digital systems and infrastructure.

          I have a Bachelor of ICT (Special) from Asia e University and nearly 5 years of experience in IT and
          software development. I bring a collaborative mindset and a drive for continuous learning, aimed at
          building impactful digital experiences that solve real-world problems.
        </p>
      </div>
    </section>
  );
}