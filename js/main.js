var current = null; 

function showRecipe(r) {
  current = r;

  document.getElementById("recipeImg").src = r.image;
  document.getElementById("recipeImg").alt = r.name;
  document.getElementById("rating").innerHTML = r.rating;
  document.getElementById("reviews").innerHTML = "(" + r.reviews + " reviews)";
  document.getElementById("prep").innerHTML = r.prep + " min";
  document.getElementById("cook").innerHTML = r.cook + " min";
  document.getElementById("servings").innerHTML = r.servings + " people";
  document.getElementById("title").innerHTML = r.name;
  document.getElementById("desc").innerHTML = r.desc;
  document.getElementById("cuisine").innerHTML = r.cuisine;

  var d = document.getElementById("difficulty");
  d.innerHTML = r.difficulty;
  if (r.difficulty == "Hard") {
    d.className = "badge rounded-pill me-2 bg-danger-subtle text-danger-emphasis";
  } else {
    d.className = "badge rounded-pill me-2 bg-success-subtle text-success-emphasis";
  }

  var alertBox = document.getElementById("longAlert");
  if (r.prep + r.cook > 45) {
    alertBox.className = "alert alert-danger border-0 border-start border-4 border-danger";
  } else {
    alertBox.className = "alert alert-danger border-0 border-start border-4 border-danger d-none";
  }

  var html = "";
  for (var i = 0; i < r.ingredients.length; i++) {
    html += '<li class="d-flex align-items-center gap-2">' +
              '<span class="num rounded-circle">' + (i + 1) + '</span>' + r.ingredients[i] +
            '</li>';
  }
  document.getElementById("ingredientsList").innerHTML = html;

  html = "";
  for (var i = 0; i < r.instructions.length; i++) {
    html += '<li class="d-flex align-items-center gap-3 mb-3">' +
              '<span class="num num-lg rounded-3">' + (i + 1) + '</span>' + r.instructions[i] +
            '</li>';
  }
  document.getElementById("instructionsList").innerHTML = html;

  var rows = [
    ["calories", "Calories", "fire", "#ea580c"],
    ["protein", "Protein", "dumbbell", "#2563eb"],
    ["carbs", "Carbohydrates", "wheat-awn", "#ca8a04"],
    ["fat", "Fat", "droplet", "#dc2626"],
    ["fiber", "Fiber", "leaf", "#16a34a"],
    ["sodium", "Sodium", "cube", "#db2777"]
  ];
  html = "";
  for (var i = 0; i < rows.length; i++) {
    html += '<div class="col"><div class="bg-light rounded-3 p-3 d-flex align-items-center gap-2">' +
              '<i class="fa-solid fa-' + rows[i][2] + '" style="color:' + rows[i][3] + '"></i>' +
              '<small>' + rows[i][1] + '</small>' +
              '<b class="ms-auto">' + r.nutrition[rows[i][0]] + '</b>' +
            '</div></div>';
  }
  document.getElementById("nutritionGrid").innerHTML = html;

  html = "";
  for (var i = 0; i < r.tips.length; i++) {
    html += '<div class="bg-warning-subtle border-start border-4 border-warning rounded-3 p-3 mb-3 small">' +
              '<i class="fa-solid fa-circle-check text-warning me-2"></i>' + r.tips[i] +
            '</div>';
  }
  document.getElementById("tipsList").innerHTML = html;

  document.getElementById("details").scrollTop = 0;
  document.getElementById("ingredientsList").scrollTop = 0;
  document.getElementById("instructionsList").scrollTop = 0;
}

function randomRecipe() {
  var r = recipes[Math.floor(Math.random() * recipes.length)];
  while (current != null && r.id == current.id) {
    r = recipes[Math.floor(Math.random() * recipes.length)];
  }
  showRecipe(r);
}

randomRecipe();