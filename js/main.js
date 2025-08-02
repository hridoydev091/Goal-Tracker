let goals = [];

function addGoal() {
  const input = document.getElementById('goalInput');
  const text = input.value.trim();
  if (text !== "") {
    goals.push({ text, completed: false });
    input.value = '';
    renderGoals();
  }
}

function toggleComplete(index) {
  goals[index].completed = !goals[index].completed;
  renderGoals();
}

function deleteGoal(index) {
  goals.splice(index, 1);
  renderGoals();
}

function renderGoals() {
  const list = document.getElementById('goalList');
  list.innerHTML = '';
  goals.forEach((goal, index) => {
    const li = document.createElement('li');
    li.className = goal.completed ? 'completed' : '';
    li.innerHTML = `
      <span onclick="toggleComplete(${index})">${goal.text}</span>
      <button onclick="deleteGoal(${index})">❌</button>
    `;
    list.appendChild(li);
  });
}
