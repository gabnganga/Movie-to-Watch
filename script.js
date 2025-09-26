document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector("#movie-list ul")
    const forms = document.forms

    // delete movies
    list.addEventListener("click", function (e) {
        if (e.target.className == 'delete') {
            const li = e.target.parentElement;
            li.parentNode.removeChild(li);
        }
    })

    //add movie
    const addMovieForm = forms['add-movie']
    addMovieForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // create elements
        const value = addMovieForm.querySelector('input[type="text"]').value;

        // check if the input is empty
        if (!value) {
            alert("Please enter a movie name!");
            return;
        }


        const li = document.createElement('li');
        const movieName = document.createElement('span');
        const editBtn = document.createElement('span');
        const deleteBtn = document.createElement('span');
        

        // adding content
        movieName.textContent = value;
        editBtn.textContent = 'Edit'; 
        deleteBtn.textContent = 'Delete';
       

        // adding classes
        movieName.classList.add('name');
        editBtn.classList.add('edit');
        deleteBtn.classList.add('delete');
        

        // append to DOM
        li.appendChild(movieName);
        li.appendChild(editBtn); 
        li.appendChild(deleteBtn);              
        list.appendChild(li);

        // reset the form
        addMovieForm.reset();
    })
   

  // Select the movie list
  const movieList = document.querySelector("#movie-list ul");

  // Add click event listener to handle Edit
  movieList.addEventListener("click", function (e) {
    if (e.target.classList.contains("edit")) {
      // Edit movie inline
      const li = e.target.parentElement;
      const nameSpan = li.querySelector(".name");

      // Create input and replace span
      const input = document.createElement("input");
      input.type = "text";
      input.value = nameSpan.textContent;
      input.classList.add("edit-input");

      li.replaceChild(input, nameSpan);
      input.focus();

      // Save on Enter
      input.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") {
          saveEdit(input, li);
        }
      });

      input.addEventListener("blur", function () {
        saveEdit(input, li);
      });
    }
  });

  function saveEdit(input, li) {
    const newName = input.value.trim();
    const span = document.createElement("span");
    span.classList.add("name");
    span.textContent = newName || "Untitled";
    li.replaceChild(span, input);
  }


})




