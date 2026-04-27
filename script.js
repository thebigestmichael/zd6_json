fetch("data.json")
  .then(res => res.json())
  .then(data => {

    // Имя
    document.getElementById("name").textContent = data.name;

    // Навыки
    const skillsList = document.getElementById("skills");
    data.skills.forEach(skill => {
      const li = document.createElement("li");
      li.textContent = skill;
      skillsList.appendChild(li);
    });

    // Проекты
    const projectsList = document.getElementById("projects");
    data.projects.forEach(project => {
      const li = document.createElement("li");
      li.textContent = project.title + " — " + project.desc;
      projectsList.appendChild(li);
    });

  })
  .catch(err => console.log("Ошибка загрузки:", err));