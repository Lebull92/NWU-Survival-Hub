const searchInput = document.getElementById("searchInput");

if(searchInput){

  searchInput.addEventListener("keyup", function(){

    const filter = searchInput.value.toLowerCase();

    const items = document.querySelectorAll("#resourceList li");

    items.forEach(item => {

      if(item.textContent.toLowerCase().includes(filter)){
        item.style.display = "";
      } else {
        item.style.display = "none";
      }

    });

  });

}

// ===== FAQ ACCORDION =====

const accordions = document.querySelectorAll(".accordion");

accordions.forEach(acc => {

  acc.addEventListener("click", function(){

    this.classList.toggle("active");

    const panel = this.nextElementSibling;

    if(panel.style.display === "block"){
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }

  });

});

// ===== CHECKLIST PROGRESS =====

const tasks = document.querySelectorAll(".task");

const progressBar = document.getElementById("progressBar");

const progressText = document.getElementById("progressText");

if(tasks.length > 0){

  tasks.forEach(task => {

    task.addEventListener("change", updateProgress);

  });

}

function updateProgress(){

  const checked = document.querySelectorAll(".task:checked").length;

  const total = tasks.length;

  const percent = (checked / total) * 100;

  progressBar.style.width = percent + "%";

  progressText.textContent = `${percent}% completed`;

}