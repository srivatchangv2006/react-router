import React from 'react';
import Section from '../components/Section';

const Projects = () => {
  return (
    <div>
      <Section title="Projects">
        <h3>Temporal Analytics for Fleet Telemetry (May 2025 – June 2025)</h3>
        <p>Apache Kafka, Azure Blob Storage, Python, LSTM, Folium</p>
        <ul>
          <li>Real-time telematics ingestion; cloud storage on Azure Blob.</li>
          <li>Dashboard for vehicle metrics and interactive trip maps.</li>
          <li>LSTM model to identify harsh events and behavior patterns.</li>
        </ul>
        <h3>Gym Membership Management Website (Feb 2025 – Mar 2025)</h3>
        <p>PHP, MySQL, HTML, CSS, JavaScript</p>
        <ul>
          <li>Secure auth, plan assignment, admin panel, email support.</li>
        </ul>
        <h3>Automated Light System using Motion Detection (Dec 2024 – Jan 2025)</h3>
        <p>Python, OpenCV, HOG+SVM, Mediapipe</p>
        <ul>
          <li>Smart lighting triggered by motion/presence; energy efficient.</li>
        </ul>
      </Section>
    </div>
  );
};

export default Projects;


