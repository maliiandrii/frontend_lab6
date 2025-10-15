document.getElementById('loadUser').addEventListener('click', function() {
    fetch('https://randomuser.me/api')
        .then(response => response.json())
        .then(data => {
            const user = data.results[0];

            const userCard = document.createElement('div');
            userCard.className = 'user-card';
            userCard.innerHTML = `
                <img src="${user.picture.large}" alt="User Photo">
                <p>Name: ${user.name.title} ${user.name.first} ${user.name.last}</p>
                <p>City: ${user.location.city}</p>
                <p>Postcode: ${user.location.postcode}</p>
                <p>Phone: ${user.phone}</p>
            `;

            document.getElementById('user-info').appendChild(userCard);
        })
        .catch(error => {
            console.error('Error:', error);
        });
});