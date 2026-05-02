import { useState } from "react";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Portfolio Website", description: "My personal site" },
    { id: 2, title: "E-commerce App", description: "Online store" }
  ]);

  const [search, setSearch] = useState("");

  const addProject = (project) => {
    setProjects([...projects, { ...project, id: Date.now() }]);
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>My Portfolio</h1>

      <SearchBar search={search} setSearch={setSearch} />
      <ProjectForm addProject={addProject} />
      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;