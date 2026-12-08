import './style.css';

// Исходные данные студентов (все телефоны уникальны)
const studentsData: Array<{fio: string; age: number; gender: string; height: number; phone: string; email: string}> = [
    { fio: "АВЛАСОВИЧ Константин Андреевич", age: 20, gender: "М", height: 178, phone: "+7 (912) 345-67-89", email: "avlasovich.k@yandex.ru" },
    { fio: "АНДРЕЕВ Тимофей Денисович", age: 19, gender: "М", height: 175, phone: "+7 (903) 456-78-90", email: "andreev.t@yandex.ru" },
    { fio: "БАКАЛОВ Михаил Евгеньевич", age: 21, gender: "М", height: 182, phone: "+7 (925) 567-89-01", email: "bakalov.m@yandex.ru" },
    { fio: "БЕЛОГЛАЗОВ Андрей Игоревич", age: 18, gender: "М", height: 180, phone: "+7 (916) 678-90-12", email: "beloglazov.a@yandex.ru" },
    { fio: "БРУСЕНЦОВ Егор Александрович", age: 20, gender: "М", height: 176, phone: "+7 (905) 789-01-23", email: "brusentsov.e@yandex.ru" },
    { fio: "ВЛАСЕНКО Павел Сергеевич", age: 22, gender: "М", height: 183, phone: "+7 (926) 890-12-34", email: "vlasenko.p@yandex.ru" },
    { fio: "ДУБРОВИН Александр Алексеевич", age: 19, gender: "М", height: 179, phone: "+7 (917) 901-23-45", email: "dubrovin.a@yandex.ru" },
    { fio: "ЗЕЙДИН Роман Дмитриевич", age: 21, gender: "М", height: 181, phone: "+7 (909) 012-34-56", email: "zeydin.r@yandex.ru" },
    { fio: "ИЩЕНКО Павел Сергеевич", age: 20, gender: "М", height: 177, phone: "+7 (915) 123-45-67", email: "ishchenko.p@yandex.ru" },
    { fio: "КОКОРИН Кирилл Викторович", age: 18, gender: "М", height: 174, phone: "+7 (926) 234-56-78", email: "kokorin.k@yandex.ru" },
    { fio: "КОСТЯНОВА Анастасия Максимовна", age: 19, gender: "Ж", height: 168, phone: "+7 (903) 345-67-89", email: "kostyanova.a@yandex.ru" },
    { fio: "КРОПОЧЕВ Вадим Борисович", age: 22, gender: "М", height: 185, phone: "+7 (916) 456-78-90", email: "kropochev.v@yandex.ru" },
    { fio: "ЛУБКО Екатерина Андреевна", age: 20, gender: "Ж", height: 165, phone: "+7 (925) 567-89-02", email: "lubko.e@yandex.ru" },
    { fio: "МАНИКОВСКИЙ Артём Николаевич", age: 21, gender: "М", height: 180, phone: "+7 (905) 678-90-13", email: "manikovsky.a@yandex.ru" },
    { fio: "МЕЛЬНИК Юлия Сергеевна", age: 19, gender: "Ж", height: 170, phone: "+7 (917) 789-01-24", email: "melnik.y@yandex.ru" },
    { fio: "ОЖЕРЕЛЬЕВА Дарья Сергеевна", age: 18, gender: "Ж", height: 167, phone: "+7 (909) 890-12-35", email: "ozherelyeva.d@yandex.ru" },
    { fio: "ОСИПЕНКО Никита Максимович", age: 20, gender: "М", height: 178, phone: "+7 (915) 901-23-46", email: "osipenko.n@yandex.ru" },
    { fio: "ПЕРЕГУДОВ Никита Олегович", age: 23, gender: "М", height: 182, phone: "+7 (926) 012-34-57", email: "peregudov.n@yandex.ru" },
    { fio: "ПУТИНЦЕВ Иван Дмитриевич", age: 19, gender: "М", height: 176, phone: "+7 (903) 123-45-68", email: "putintsev.i@yandex.ru" },
    { fio: "РИДЕЛЬ Матвей Егорович", age: 20, gender: "М", height: 179, phone: "+7 (916) 234-56-79", email: "ridel.m@yandex.ru" },
    { fio: "РОМАНОВА Эвелина Максимовна", age: 18, gender: "Ж", height: 166, phone: "+7 (925) 345-67-80", email: "romanova.e@yandex.ru" },
    { fio: "СИНОГИНА Полина Алексеевна", age: 21, gender: "Ж", height: 169, phone: "+7 (905) 456-78-91", email: "sinogina.p@yandex.ru" },
    { fio: "ТЕСЛЯ Владимир Александрович", age: 22, gender: "М", height: 184, phone: "+7 (917) 567-89-03", email: "teslya.v@yandex.ru" },
    { fio: "ТИХОНОВ Яков Александрович", age: 19, gender: "М", height: 177, phone: "+7 (909) 678-90-14", email: "tikhonov.y@yandex.ru" },
    { fio: "ФИЛИМОНОВ Сергей Олегович", age: 20, gender: "М", height: 181, phone: "+7 (915) 789-01-25", email: "filimonov.s@yandex.ru" },
    { fio: "ШУГУРОВА Лиана Раисовна", age: 18, gender: "Ж", height: 164, phone: "+7 (926) 890-12-36", email: "shugurova.l@yandex.ru" },
    { fio: "ЮРЛОВА Анастасия Андреевна", age: 21, gender: "Ж", height: 171, phone: "+7 (903) 901-23-47", email: "yurlova.a@yandex.ru" }
];

let editingIndex = -1;

// Рендер таблицы
function renderTable() {
    const tbody = document.getElementById('tableBody')!;
    tbody.innerHTML = '';

    studentsData.forEach((student, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${student.fio}</td>
            <td>${student.age}</td>
            <td>${student.gender}</td>
            <td>${student.height}</td>
            <td>${student.phone}</td>
            <td><a href="mailto:${student.email}" class="email-link">Связаться</a></td>
            <td class="actions-cell">
                <button class="btn-edit" title="Редактировать" data-index="${index}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
                    </svg>
                </button>
                <button class="btn-delete" title="Удалить" data-index="${index}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        <line x1="10" y1="11" x2="10" y2="17"/>
                        <line x1="14" y1="11" x2="14" y2="17"/>
                    </svg>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Навешиваем обработчики на кнопки редактирования
    tbody.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', (e: Event) => {
            const target = e.currentTarget as HTMLElement;
            const idx = parseInt(target.getAttribute('data-index') || '0');
            editStudent(idx);
        });
    });

    // Навешиваем обработчики на кнопки удаления
    tbody.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e: Event) => {
            const target = e.currentTarget as HTMLElement;
            const idx = parseInt(target.getAttribute('data-index') || '0');
            deleteStudent(idx);
        });
    });
}

// Редактирование студента
function editStudent(index: number) {
    editingIndex = index;
    const student = studentsData[index];

    (document.getElementById('fio') as HTMLInputElement).value = student.fio;
    (document.getElementById('age') as HTMLInputElement).value = String(student.age);
    (document.getElementById('gender') as HTMLSelectElement).value = student.gender;
    (document.getElementById('height') as HTMLInputElement).value = String(student.height);
    (document.getElementById('phone') as HTMLInputElement).value = student.phone;
    (document.getElementById('email') as HTMLInputElement).value = student.email;

    document.getElementById('submitBtn')!.textContent = 'Сохранить';
    document.getElementById('formTitle')!.textContent = 'Редактировать студента';

    document.getElementById('studentForm')!.scrollIntoView({ behavior: 'smooth' });
}

// Удаление студента
function deleteStudent(index: number) {
    if (confirm('Вы уверены, что хотите удалить этого студента?')) {
        studentsData.splice(index, 1);
        renderTable();

        if (editingIndex === index) {
            resetForm();
        } else if (editingIndex > index) {
            editingIndex--;
        }
    }
}

// Сброс формы
function resetForm() {
    editingIndex = -1;
    (document.getElementById('studentForm') as HTMLFormElement).reset();
    document.getElementById('submitBtn')!.textContent = 'Добавить';
    document.getElementById('formTitle')!.textContent = 'Добавить студента';
}

// Обработка отправки формы
document.getElementById('studentForm')!.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = {
        fio: (document.getElementById('fio') as HTMLInputElement).value.trim(),
        age: parseInt((document.getElementById('age') as HTMLInputElement).value),
        gender: (document.getElementById('gender') as HTMLSelectElement).value,
        height: parseInt((document.getElementById('height') as HTMLInputElement).value),
        phone: (document.getElementById('phone') as HTMLInputElement).value.trim(),
        email: (document.getElementById('email') as HTMLInputElement).value.trim()
    };

    if (editingIndex >= 0) {
        studentsData[editingIndex] = formData;
    } else {
        studentsData.push(formData);
    }

    renderTable();
    resetForm();
});

// Инициализация
renderTable();
