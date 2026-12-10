function handleUserInput(event) {
    event.preventDefault();
    const userInput = event.target.userInput.value;

    const userinfo = document.getElementById('userInfo');
    const userPosts = document.getElementById('userPosts');
    userinfo.innerHTML = '';
    userPosts.innerHTML = '';

    fetch("https://jsonplaceholder.typicode.com/users")
        .then((response) => response.json())
        .then((users) => {
            const currentUser = users.filter((user) => user.id === Number(userInput));

            // Check if user exists
            if (currentUser.length === 0) {
                userinfo.innerHTML = `<p>User not found</p>`;
                return;
            }

            const [{ id, name, username, email }] = currentUser;

            // Display user info
            userinfo.innerHTML = `
                <p>ID: ${id}</p>
                <p>Name: ${name}</p>
                <p>Username: ${username}</p>
                <p>Email: ${email}</p>`;

            // Fetch user posts
            fetch("https://jsonplaceholder.typicode.com/posts")
                .then((response) => response.json())
                .then((posts) => {
                    const currentUserPosts = posts.filter((post) => post.userId === id);

                    // Check if user has posts
                    if (currentUserPosts.length === 0) {
                        userPosts.innerHTML = `<p>User has no posts</p>`;
                        return;
                    }

                    // Create a table for posts
                    const table = document.createElement('table');
                    table.classList.add('table', 'table-bordered', 'table-striped', 'mt-3' , 'table-hover');

                    // Create table header
                    table.innerHTML = `
                        <thead>
                            <tr >
                                <th>Post ID</th>
                                <th>Title</th>
                                <th>Body</th>
                            </tr>
                        </thead>
                        <tbody> </tbody>
                    `;

                    const tbody = table.querySelector('tbody');

                    // Populate table rows with posts
                    currentUserPosts.forEach((post) => {
                        const { id, title, body } = post;

                        const row = document.createElement('tr');
                        row.innerHTML = `
                            <td>${id}</td>
                            <td>${title}</td>
                            <td>${body}</td>
                        `;

                        tbody.appendChild(row);
                    });

                    userPosts.appendChild(table); // Append the table to the container
                })
                .catch((error) => {
                    userPosts.innerHTML = `<p>Error fetching posts</p>`;
                });
        })
        .catch((error) => {
            userinfo.innerHTML = `<p>Error fetching user data</p>`;
        });
}