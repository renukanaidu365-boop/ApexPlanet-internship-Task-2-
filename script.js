document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const formSuccess = document.getElementById('formSuccess');
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validateForm() {
        let isValid = true;
        formSuccess.textContent = '';

        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required';
            isValid = false;
        } else {
            nameError.textContent = '';
        }

        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required';
            isValid = false;
        } else if (!validateEmail(emailInput.value.trim())) {
            emailError.textContent = 'Enter a valid email address';
            isValid = false;
        } else {
            emailError.textContent = '';
        }

        if (messageInput.value.trim() === '') {
            messageError.textContent = 'Message is required';
            isValid = false;
        } else {
            messageError.textContent = '';
        }

        if (isValid) {
            formSuccess.textContent = '✓ Message sent successfully!';
            form.reset();
            setTimeout(() => {
                formSuccess.textContent = '';
            }, 3000);
        }

        return isValid;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        validateForm();
    });

    function addTask() {
        const taskText = taskInput.value.trim();
        
        if (taskText === '') {
            alert('Please enter a task');
            return;
        }

        const li = document.createElement('li');
        li.innerHTML = `${taskText} <button class="delete-btn">✖</button>`;
        
        li.addEventListener('click', function(e) {
            if (e.target.classList.contains('delete-btn')) {
                return;
            }
            li.classList.toggle('completed');
        });

        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', function() {
            li.remove();
        });

        taskList.appendChild(li);
        taskInput.value = '';
    }

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    const existingTasks = document.querySelectorAll('.task-list li');
    existingTasks.forEach(task => {
        const deleteBtn = task.querySelector('.delete-btn');
        task.addEventListener('click', function(e) {
            if (e.target.classList.contains('delete-btn')) {
                return;
            }
            task.classList.toggle('completed');
        });
        deleteBtn.addEventListener('click', function() {
            task.remove();
        });
    });
});