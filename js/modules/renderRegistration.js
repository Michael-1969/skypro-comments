'use strict';
import { renderLogin } from './renderLogin.js';
import { updateToken } from './token.js';
import { updateName } from './name.js';
import { postRegistration, fetchComments } from './api.js';

export const renderRegistration = () => {
    const container = document.querySelector('.container');

    const loginHTML = `
    <section class = "add-form">
        <h1 class="entry-form">Форма регистрации</h1>
        <input 
            type = "text"
            class = "add-form-name"
            placeholder = "Введите имя"
            id ="name"
            required 
            autocomplete="username"
            />
        <input 
            type = "text"
            class = "add-form-name"
            placeholder = "Введите логин"
            id ="login"
            required 
            autocomplete="name"
            />
        <input 
            type = "password"
            class = "add-form-name"
            placeholder = "Введите пароль"
            id ="password"
            required 
            autocomplete="new-password"
        ></input>
        <fieldset class = "add-form-registry">
            <button class = "add-form-button-main button-main" type = "sumbit"> Зарегистрироваться </button>
            <u class="add-form-button-link entry" > Войти </u>
        </fieldset>
    </section>`;

    container.innerHTML = loginHTML;

    document.querySelector('.entry').addEventListener('click', () => {
        renderLogin();
    });

    const name = document.querySelector('#name');
    const login = document.querySelector('#login');
    const password = document.querySelector('#password');
    const submitButton = document.querySelector('.button-main');

    submitButton.addEventListener('click', () => {
        postRegistration({
            name: name.value,
            login: login.value,
            password: password.value,
        })
            .then((response) => {
                return response.json();
            })
            .then((data) => {
                updateToken(data.user.token);
                updateName(data.user.name);
                fetchComments();
            })
            .catch((error) => {
                if (error.message === 'Неверный запрос') {
                    alert('Пользователь с таким логином уже существует');
                }
            });
    });
};
