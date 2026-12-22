
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Layout from "./components/Layout";

// Existing Pages
import Dashboard from "./pages/Dashboard";
import Learning from "./pages/Learning";
import CourseDetails from "./pages/CourseDetails";
import Practice from "./pages/Practice";
import Guidance from "./pages/Guidance";
import Career from "./pages/Career";
import Certificates from "./pages/Certificates";
import SkillTree from "./pages/SkillTree";


// Training Ground
import TrainingHome from "./pages/TrainingHome";
import TopicLearning from "./pages/TopicLearning";
import Resources from "./pages/Resources";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>

          {/* 7Problem Dashboard */}
          <Route path="/7problem" element={<Dashboard />} />

          {/* Existing Routes */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/learning/:courseId" element={<CourseDetails />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/guidance" element={<Guidance />} />
          <Route path="/career" element={<Career />} />
          <Route path="/certificates" element={<Certificates />} />

          {/* MERN Skill Tree */}
          <Route path="/skill-tree" element={<SkillTree />} />

          {/* Training Ground Home */}
          <Route path="/training-ground" element={<TrainingHome />} />
          <Route path="/topic/:topicId" element={<TopicLearning />} />
          <Route path="/resources" element={<Resources />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
