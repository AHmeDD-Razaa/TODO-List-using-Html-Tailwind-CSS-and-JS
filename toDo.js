let editTask = null;
document.querySelector("#Push").onclick = function () {
    let input = document.querySelector('#inputTask')
    if (input.value.length === 0) {
        alert("Enter the task")
        return
    }

    if (editTask) {
        editTask.querySelector('#taskName').innerText = input.value;
        editTask = null;
        input.value = ""
    }


    else {
        document.querySelector('.tasks').innerHTML +=
            `<div class="mb-3 p-5 task flex rounded-[20px] gap-x-5 text-white text-2xl bg-[#62c1e5]" >
            <span id="taskName">
                ${input.value}
            </span>
            <button class="edit flex justify-center items-center p-2 bg-blue-950 rounded-[10px]"  ><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="delete flex justify-center items-center p-2 bg-blue-950 rounded-[10px]"  ><i class="fa-solid fa-trash"></i></button>

        </div>`

    }
    input.value = ""
    addEvents();

}

function addEvents() {

    // Delete
    document.querySelectorAll(".delete").forEach(btn => {
        btn.onclick = function () {
            btn.parentNode.remove();
        };
    });

    // Edit
    document.querySelectorAll(".edit").forEach(btn => {
        btn.onclick = function () {
            let taskDiv = btn.parentNode;
            let taskText = taskDiv.querySelector('#taskName').innerText;

            let input = document.querySelector('#inputTask');
            input.value = taskText;
            input.focus(); // cursor input mein

            editTask = taskDiv;
        };
    });

}
