import { useState } from "react";

function ProjectForm({addProject}) {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        addProject({title, description})

        setTitle('')
        setDescription('')
    }


    return(
        <form className="project-form" onSubmit={handleSubmit}>
            <h3>Add Project</h3>

            <label>Title</label>
            <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required/>

            <label>Descriptionn</label>
            <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required/>

            <button type="submit">Add</button>

        </form>
    )
}

export default ProjectForm