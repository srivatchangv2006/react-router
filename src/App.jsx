import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import Layout from './components/Layout';
import Home from './routes/Home';
import Education from './routes/Education';
import Skills from './routes/Skills';
import Projects from './routes/Projects';
import Experience from './routes/Experience';
import Achievements from './routes/Achievements';
import Timer from './routes/Timer/Timer';
import Thermostat from './routes/Thermostat/Thermostat';

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/thermostat" element={<Thermostat />} />
          <Route path="/timer" element={<Timer />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
