import { useState } from 'react'
import SearchBar from './components/SearchBar'
import ProjectList from './components/ProjectList'
import ProjectForm from './components/ProjectForm'
import './App.css'

function App() {
  const [projects, setProjects] = useState([
      {id: 1, title: 'Project 1', description: 'Description of the project'},
      { id: 2, title: 'Project 2', description: 'Description of the project' },
      { id: 3, title: 'Project 3', description: 'Description of the project' }
    ])


    const [searchTerm, setSearchTerm] = useState('')

    const addProject = (newProject) =>{
      setProjects([...projects, {...newProject, id:Date.now() }])
    }

    const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLocaleLowerCase()))


 return (
  <div className="app-container">
    <header className="header">
      <h2>Personal Project Showcase App</h2>
    </header>

    <main>
      <ProjectForm addProject={addProject} />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ProjectList projects={filteredProjects} />
    </main>
  </div>
)
}


export default App
