const courses = [
  { id: 1, title: "HTML for Beginners", lessons: 5 },
  { id: 2, title: "CSS Mastery", lessons: 8 },
  { id: 3, title: "JavaScript Basics", lessons: 10 },
  { id: 4, title: "React Introduction", lessons: 6 }
];

let progress = JSON.parse(localStorage.getItem("progress")) || {};

function showCourses() {
  const container = document.getElementById("courseContainer");
  container.innerHTML = "";

  courses.forEach(course => {
    const completed = progress[course.id] || 0;
    const percent = Math.round((completed / course.lessons) * 100);

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>Lessons: ${course.lessons}</p>
      <p>Completed: ${completed}/${course.lessons}</p>
      <div class="progress-bar">
        <div class="progress-fill" style="width:${percent}%;"></div>
      </div>
      <button onclick="completeLesson(${course.id})">Complete Lesson</button>
    `;
    container.appendChild(card);
  });

  updateTotalProgress();
}

function completeLesson(id) {
  if (!progress[id]) progress[id] = 0;
  const course = courses.find(c => c.id === id);
  if (progress[id] < course.lessons) progress[id]++;
  localStorage.setItem("progress", JSON.stringify(progress));
  showCourses();
}

function updateTotalProgress() {
  let totalLessons = 0;
  let totalDone = 0;

  courses.forEach(c => {
    totalLessons += c.lessons;
    totalDone += progress[c.id] || 0;
  });

  const totalPercent = Math.round((totalDone / totalLessons) * 100);
  document.getElementById("progressPercent").innerText = totalPercent + "%";
}

showCourses();
