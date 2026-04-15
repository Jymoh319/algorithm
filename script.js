function trackGoal() {
  let name = document.getElementById("name").value;
  let goal = Number(document.getElementById("goal").value);
  let saved = Number(document.getElementById("saved").value);
  let targetDate = new Date(document.getElementById("date").value);
  let today = new Date();

  let remaining = goal - saved;
  let timeDiff = targetDate - today;
  let daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

  let message = "";

  if (saved >= goal) {
    message += "Goal Achieved! 🎉<br>";
  } else {
    message += "Remaining: " + remaining + "<br>";
  }

  if (daysLeft <= 5 && saved < goal) {
    message += "⚠ Deadline is approaching!<br>";
  }

  message += "Days Left: " + daysLeft + "<br>";

  document.getElementById("output").innerHTML =
    "User: " + name + "<br>" +
    message;
}