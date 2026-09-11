'use strict';

import { renderRegistration } from './renderRegistration.js';
import { updateToken } from './token.js';
import { updateName } from './name.js';
import { renderComments } from './renderComments.js';
import { postLogin, fetchComments } from './api.js';

export const renderLogin = () => {
    const container = document.querySelector('.container');

    const loginHTML = `
    <section class = "add-form">
        <h1 class="entry-form">Форма входа</h1>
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
            <button class = "add-form-button-main button-main" type = "sumbit"> Войти </button>
            <u class="add-form-button-link registry" > Зарегистрироваться </u>
        </fieldset>
    </section>`;

    container.innerHTML = loginHTML;

    document.querySelector('.registry').addEventListener('click', () => {
        renderRegistration();
    });

    const login = document.querySelector('#login');
    const password = document.querySelector('#password');
    const submitButton = document.querySelector('.button-main');

    submitButton.addEventListener('click', () => {
        postLogin({
            login: login.value,
            password: password.value,
        })
            .then((data) => {
                //console.log('Получить: ', data.user.token, ' ', data.user.name);
                updateToken(data.user.token);
                updateName(data.user.name);
                fetchComments();
            })
            .then(() => {
                renderComments();
            })
            .catch((error) => {
                if (error.message === 'Неверный запрос') {
                    alert('Неправильный ввод логина или пароля');
                }
            });
    });
};
