//бургер-меню
const burgerButton = document.querySelector(".burger-button");
const navigation = document.querySelector("#main-nav");

burgerButton.addEventListener('click', () => {
    navigation.classList.toggle("menu-open");
    const isOpen = navigation.classList.contains("menu-open");
    burgerButton.setAttribute("aria-expanded", String(isOpen));
    burgerButton.classList.toggle("active");
    if (isOpen) {
        burgerButton.setAttribute("aria-label", "Закрыть меню");
    } else {
        burgerButton.setAttribute("aria-label", "Открыть меню");
    }
});

const navLinks = document.querySelectorAll("#main-nav a");
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("menu-open");
        burgerButton.classList.remove("active");
        burgerButton.setAttribute("aria-expanded", "false");
        burgerButton.setAttribute("aria-label", "Открыть меню");
    });
});


// Демонстрационные данные вместо недоступной на GitHub Pages базы PostgreSQL.
const services = [
{"id": 1, "name": "Замена моторного масла", "category": "ТО", "price": 2500},
{"id": 2, "name": "Замена воздушного фильтра", "category": "ТО", "price": 900},
{"id": 3, "name": "Компьютерная диагностика", "category": "Диагностика", "price": 3000},
{"id": 4, "name": "Диагностика тормозной системы", "category": "Диагностика", "price": 2200},
{"id": 5, "name": "Замена тормозных колодок", "category": "Тормозная система", "price": 4500},
{"id": 6, "name": "Ремонт суппорта", "category": "Тормозная система", "price": 6500},
{"id": 7, "name": "Диагностика подвески", "category": "Ходовая часть", "price": 1800},
{"id": 8, "name": "Замена амортизатора", "category": "Ходовая часть", "price": 3800},
{"id": 9, "name": "Замена топливного фильтра", "category": "ТО", "price": 1500},
{"id": 10, "name": "Диагностика электрики", "category": "Диагностика", "price": 2800},
{"id": 11, "name": "Замена ступичного подшипника", "category": "Ходовая часть", "price": 7200},
{"id": 12, "name": "Проверка пневмосистемы", "category": "Тормозная система", "price": 2400}
];
const searchInput = document.querySelector('#service-search');
const servicesList = document.querySelector('#services-list');
const categoriesContainer = document.querySelector('#services-categories');
const loadMoreButton = document.querySelector('#load-more-btn');
const cartList = document.querySelector('#cart-list');
const cart = new Map();
let currentCategory = '';
let visibleCount = 10;
const money = value => value.toLocaleString('ru-RU') + ' ₽';
function makeButton(text, handler) {
    const button = document.createElement('button');
    button.type = 'button'; button.classList.add('action-btn');
    button.textContent = text; button.addEventListener('click', handler);
    return button;
}
function addService(service) {
    if (cart.has(service.id)) return;
    cart.set(service.id, service);
    const row = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = service.name + ' — ' + money(service.price);
    const removeButton = makeButton('Удалить', () => {
        cart.delete(service.id); row.remove(); updateCart();
    });
    row.append(label, removeButton); cartList.append(row); updateCart();
}
function updateCart() {
    document.querySelector('#cart-count').textContent = cart.size;
    document.querySelector('#cart-empty').hidden = cart.size > 0;
    document.querySelector('#total').textContent = money([...cart.values()].reduce((sum,s)=>sum+s.price,0));
    document.querySelectorAll('[data-service-id]').forEach(button => {
        const selected = cart.has(Number(button.dataset.serviceId));
        button.disabled = selected; button.textContent = selected ? 'Выбрано' : 'Добавить';
        if(button.closest('tr')) button.closest('tr').classList.toggle('selected',selected);
    });
}
function serviceButton(service) {
    const button = makeButton('Добавить', () => addService(service));
    button.dataset.serviceId = service.id; return button;
}
function createServiceCard(service) {
    const card = document.createElement('article'); card.classList.add('service-item');
    const info = document.createElement('div'); info.classList.add('service-info');
    const name = document.createElement('span'); name.classList.add('service-name'); name.textContent = service.name;
    const category = document.createElement('span'); category.classList.add('service-category'); category.textContent = service.category;
    const price = document.createElement('span'); price.classList.add('service-price'); price.textContent = money(service.price);
    info.append(name,category); card.append(info,price,serviceButton(service)); return card;
}
function renderServices() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = services.filter(service => service.name.toLowerCase().includes(query) && (!currentCategory || service.category === currentCategory));
    servicesList.replaceChildren();
    filtered.slice(0,visibleCount).forEach(service => servicesList.append(createServiceCard(service)));
    document.querySelector('#results').textContent = 'Найдено услуг: ' + filtered.length;
    if (!filtered.length) { const message = document.createElement('p'); message.textContent = 'Услуги не найдены'; servicesList.append(message); }
    loadMoreButton.hidden = filtered.length <= visibleCount; updateCart();
}
function renderCategories() {
    ['', ...new Set(services.map(service=>service.category))].forEach(category => {
        const button = document.createElement('button'); button.type = 'button'; button.classList.add('category-btn');
        button.textContent = category || 'Все услуги'; button.dataset.category = category;
        button.setAttribute('aria-pressed',String(category === currentCategory)); button.classList.toggle('active',category === currentCategory);
        button.addEventListener('click', () => {
            currentCategory = category; visibleCount = 10;
            categoriesContainer.querySelectorAll('button').forEach(tab => {const active = tab.dataset.category === category; tab.classList.toggle('active',active); tab.setAttribute('aria-pressed',String(active));});
            renderServices();
        }); categoriesContainer.append(button);
    });
}
searchInput.addEventListener('input',()=>{visibleCount=10;renderServices();});
loadMoreButton.addEventListener('click',()=>{visibleCount+=10;renderServices();});
function renderTable(){
    const body = document.querySelector('#price-body');
    services.forEach(service=>{const row=document.createElement('tr'); [service.id,service.name,service.category,service.price.toLocaleString('ru-RU')].forEach(value=>{const cell=document.createElement('td');cell.textContent=value;row.append(cell);});const cell=document.createElement('td');cell.append(serviceButton(service));row.append(cell);body.append(row);});
}
const form = document.querySelector('#booking-form');
const submitButton = document.querySelector('#submit-btn');
const message = document.querySelector('#form-message');
function validateForm(){
    const fields = form.elements;
    const phone = fields.phone.value.replace(/[\s()+-]/g,'');
    if(fields.customer.value.trim().length<2) return 'Введите имя (не менее двух символов).';
    if(!fields.email.validity.valid) return 'Введите корректный email.';
    if(!/^\d{10,15}$/.test(phone)) return 'Введите корректный телефон.';
    if(!fields.vehicle.value.trim() || !fields.center.value || !fields.quantity.validity.valid) return 'Укажите автомобиль, количество от 1 до 30 и техцентр.';
    if(!fields.consent.checked) return 'Подтвердите учебный характер формы.';
    return '';
}
function updateForm(){submitButton.disabled=!form.elements.consent.checked;message.textContent='';message.classList.remove('error','success');}
form.addEventListener('input',updateForm); form.addEventListener('change',updateForm);
form.addEventListener('submit',event=>{event.preventDefault();const error=validateForm();message.classList.remove('error','success');if(error){message.textContent=error;message.classList.add('error');}else{message.textContent='Проверка успешна! Учебная заявка не отправлена.';message.classList.add('success');}});
renderCategories();renderTable();renderServices();
