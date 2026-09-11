'use strict';
import * as utils from './utils.js';
import { updateComments } from './comments.js';
import { token } from './token.js';

const host = 'https://wedev-api.sky.pro/api/v2/Michael-1969';
const authHost = 'https://wedev-api.sky.pro/api/user';

const overlay = document.getElementById('overlay');

export const fetchComments = () => {
    overlay.style.display = 'flex';

    return fetch(`${host}/comments`, {
        method: 'GET',
        headers: {
            'Cache-Control': 'no-cache',
            Authorization: `Bearer ${token}`,
        },
    })
        .then((res) => {
            if (!res.ok) {
                throw new Error(`Error when uploading comments: ${res.status}`);
            }
            return res.json();
        })
        .then((resData) => {
            // console.log('Comments from server:', resData.comments);
            const appComments = resData.comments.map((comment) => {
                return {
                    id: comment.id,
                    name: comment.author?.name || 'Anonymous',
                    date: utils.todayDate(comment.date),
                    text: comment.text || '',
                    likes: comment.likes || 0,
                    isLiked: comment.isLiked || false,
                };
            });
            //   console.log('Updated array of comments:', appComments);
            return updateComments(appComments);
        })
        .catch((error) => {
            console.error('Error:', error);
            throw error;
        })
        .finally(() => {
            overlay.style.display = 'none';
        });
};

export const postComment = (text, clickCount = 0) => {
    overlay.style.display = 'flex';

    let comments = 'comments';
    let myObject;
    if (text.length <= 2) {
        comments = 'commnets_404';
        clickCount = 0;
    }
    //console.log(clickCount);
    if (clickCount < 3) myObject = { text: text, forceError: true };
    else myObject = { text: text, forceError: false };

    return fetch(`${host}/${comments}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json;',
            'Cache-Control': 'no-cache',
            Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify(myObject),
    })
        .then((res) => {
            if (res.status === Number(500)) {
                throw new Error(`${res.status}`);
            } else if (res.status === Number(401)) {
                throw new Error(`No authorization: ${res.status}`);
            } else if (!res.ok) {
                throw new Error(`Server error when sending a comment: ${res.status}`);
            }
            return res.json();
        })
        .then(() => {
            return fetchComments();
        })
        .catch((error) => {
            if (error === Number(500)) {
                alert(`Сервер временно завис с ошибкой ${error}`);
            } else if (error === Number(401)) {
                alert(`No access rights ${error}`);
            } else {
                alert('Erorr: ' + error);
                overlay.style.display = 'none';
            }
            throw error;
        })
        .then(() => {
            overlay.style.display = 'none';
        });
};

export const postLogin = ({ login, password }) => {
    return fetch(`${authHost}/login`, {
        method: 'POST',
        Authorization: `Bearer ${token}`,
        body: JSON.stringify({
            login: login,
            password: password,
            forceError: true,
        }),
    })
        .then((res) => {
            if (res.status === Number(201)) {
                return res.json();
            } else {
                if (res.status === Number(500)) {
                    console.log('Erorr = 500');
                    throw new Error(`Server error 500: ${res.status}`);
                }
                if (res.status === Number(400)) {
                    console.log('Erorr = 400');
                    throw new Error(`Client error 400: ${res.status}`);
                }
            }
        })
        .then((data) => {
            overlay.style.display = 'none';
            return data;
        })
        .catch((error) => {
            console.log('catch', error);
            throw error;
        });
};

export const postRegistration = ({ name, login, password }) => {
    return fetch(`${authHost}`, {
        method: 'POST',
        body: JSON.stringify({
            name: name,
            login: login,
            password: password,
        }),
    }).then((res) => {
        if (!res.ok) {
            return res.json().then((errorData) => {
                if (errorData.error && errorData.error.includes('already exists')) {
                    throw new Error('Пользователь с таким логином уже существует');
                } else if (errorData.error && errorData.error.includes('password')) {
                    throw new Error('Пароль слишком короткий или не соответствует требованиям');
                } else {
                    throw new Error(errorData.error || 'Ошибка регистрации');
                }
            });
        }
        return res.json();
    });
};
