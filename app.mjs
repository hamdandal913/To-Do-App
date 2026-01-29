function create_tasks(event) {
  event.preventDefault();

  let user_input = document.querySelector("#input");

  if (user_input.value.trim() === "") {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please enter a task!"
    });
    return;
  }

  let localStorage_data = localStorage.getItem("tasks");

  let converted_localStorage_data = JSON.parse(localStorage_data) || [];

  let new_values = [user_input.value, ...converted_localStorage_data];

  let converted_new_values = JSON.stringify(new_values);

  localStorage.setItem("tasks", converted_new_values);

  user_input.value = "";

  get_values();

  Swal.fire({
    position: "center",
    icon: "success",
    title: "Task Is Added Succesfully",
    showConfirmButton: false,
    timer: 1500
  });   
  
}
get_values();

function get_values() {
  let localStorage_data = localStorage.getItem("tasks");

  let converted_localStorage_data = JSON.parse(localStorage_data) || [];

  let output = document.querySelector(".output");
  output.innerHTML = "";

  for (let i = 0; i < converted_localStorage_data.length; i++) {
    output.innerHTML += `
        <div>
        <span>${converted_localStorage_data[i]}</span>
        <button onclick=edit_task(event)>Edit</button>
        <button onclick=delete_task(event)>Delete</button>
        </div>`;
  }
}

function delete_task(event) {
  let text = event.target.parentNode.querySelector("span").textContent;

  let localStorage_data = localStorage.getItem("tasks");
  let converted_localStorage_data = JSON.parse(localStorage_data) || [];

  let task_position = converted_localStorage_data.indexOf(text);

  converted_localStorage_data.splice(task_position, 1);

  let new_values = JSON.stringify(converted_localStorage_data);
  localStorage.setItem("tasks", new_values);

  get_values();

  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Deleted!",
      text: "Your task has been deleted.",
      icon: "success"
    });
  }
});
}
function edit_task(event) {
  let text = event.target.parentNode.querySelector("span").textContent;


  let localStorage_data = localStorage.getItem("tasks");
  let converted_localStorage_data = JSON.parse(localStorage_data) || [];

  Swal.fire({
    title: "Edit Task",
    input: "text",
    inputValue: text,
    showCancelButton: true,
    confirmButtonText: "Update",
    cancelButtonText: "Cancel",
    inputValidator: (value) => {
      if (!value.trim()) {
        return "Task cannot be empty!";
      }
    }
  }).then((result) => {
    if (result.isConfirmed) {
      let index = converted_localStorage_data.indexOf(text);

      if (index !== -1) {
        converted_localStorage_data[index] = result.value;
        localStorage.setItem("tasks", JSON.stringify(converted_localStorage_data));
        get_values();

        Swal.fire({
          icon: "success",
          title: "Task updated!",
          timer: 1200,
          showConfirmButton: false
        });
      }
    }
  });

}

function change_theme(theme_change, nextbtn) {
    document.querySelector('body').className = theme_change

    let all_btns = document.querySelectorAll('.my-btns')

    for (let i = 0; i < all_btns.length; i++) {
        all_btns[i].style.display = "none"
    }

    document.querySelector(`.${nextbtn}`).style.display = "block"

}