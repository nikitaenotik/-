const btn = document.getElementById('btn');
const result = document.getElementById('result');
const crewList = document.getElementById('crew-list');

btn.addEventListener('click', async () => {
    result.innerHTML = 'Отримуємо дані з орбіти...';
    crewList.innerHTML = ''; // Очищуємо список перед новим запитом

    try {
        // Виконуємо два запити паралельно
        const [posResponse, crewResponse] = await Promise.all([
            fetch('http://api.open-notify.org/iss-now.json'),
            fetch('http://api.open-notify.org/astros.json')
        ]);

        const posData = await posResponse.json();
        const crewData = await crewResponse.json();

        // 1. Виводимо координати
        const { latitude, longitude } = posData.iss_position;
        result.innerHTML = `
            <p><strong>Широта:</strong> ${latitude}</p>
            <p><strong>Довгота:</strong> ${longitude}</p>
        `;

        // 2. Виводимо екіпаж (фільтруємо лише тих, хто на МКС)
        const issCrew = crewData.people.filter(person => person.craft === 'ISS');
        
        issCrew.forEach(person => {
            const li = document.createElement('li');
            li.textContent = `🚀 ${person.name}`;
            crewList.appendChild(li);
        });

        if (issCrew.length === 0) {
            crewList.innerHTML = '<li>На даний момент дані про екіпаж відсутні</li>';
        }

    } catch (err) {
        result.textContent = 'Помилка завантаження: ' + err.message;
    }
});