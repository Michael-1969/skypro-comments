'use strict';
import { comments } from './comments.js';
import * as utils from './utils.js';
import { postComment } from './api.js';
import { renderComments } from './renderComments.js';

function delay(interval = 300, target, ind) {
    const classString = utils.waitingDownload(comments[ind]);

    const likes = `<span class="likes-counter">${comments[ind].likes}</span>
                         <button type="button" class="${classString}" data-index="${ind}"></button>`;
    target.closest('.likes').innerHTML = likes;
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, interval);
    });
}

export function initInputListener() {
    const addButton = document.querySelector('.add-form-button');
    const commentInput = document.querySelector('#textarea-field');

    commentInput.addEventListener('input', function () {
        if (this.value === '') {
            addButton.setAttribute('disabled', 'disabled');
            this.classList.add('error-textarea');
        } else {
            this.classList.remove('error-textarea');
            addButton.removeAttribute('disabled');
        }
    });
}

export function initAddCommentListener() {
    const addButton = document.querySelector('.add-form-button');
    // const nameInput = document.querySelector('#input-field');
    const commentInput = document.querySelector('#textarea-field');
    // Переменная для счёта кликов
    let clickCount = 0;
    addButton.addEventListener('click', () => {
        const text =
            utils.correctSymbols(commentInput.value) === ''
                ? String('Комментарии отсутствуют')
                : utils.correctSymbols(commentInput.value);
        clickCount++;
        // console.log('Value: ', name);
        postComment(text, clickCount)
            .then(() => {
                renderComments();
                commentInput.value = '';
                clickCount = 0;
            })
            .catch((error) => {
                console.error('Ошибка клиента :', error.message);
            });
    });
}

export function initListenerReplyToComment() {
    const commentInput = document.querySelector('#textarea-field');
    const commentList = document.querySelector('.comments');
    const addButton = document.querySelector('.add-form-button');

    commentList.addEventListener(
        'click',
        (event) => {
            if (event.target.matches('.comment-body') || event.target.matches('.comment-text')) {
                const indComment = parseInt(
                    event.target.closest('.comment-body').dataset.index,
                    10,
                );
                commentInput.value = `> ${comments[indComment].name}:   ${comments[indComment].text}\n`;
                if (commentInput.classList.contains('error-textarea')) {
                    commentInput.classList.remove('error-textarea');
                    addButton.removeAttribute('disabled');
                }
            }
        },
        { capture: true },
    );
}

export function initLikeListeners() {
    const commentList = document.querySelector('.comments');
    commentList.addEventListener('click', (event) => {
        let indButton;

        if (event.target.matches('.like-button')) {
            event.preventDefault();
            event.stopPropagation();
            indButton = parseInt(event.target.dataset.index, 10);

            //сохраняем в переменную, так как "event.target" после
            // возвращение из Promise будет равным null
            const target = event.target.closest('.likes');

            delay(3000, event.target, indButton)
                .then(() => {
                    if (comments[indButton].isLiked) {
                        comments[indButton].isLiked = false;
                        comments[indButton].likes -= 1;
                    } else {
                        comments[indButton].isLiked = true;
                        comments[indButton].likes += 1;
                    }
                })
                .then(() => {
                    target.closest('.likes').innerHTML = '';
                    const classString = utils.insertLike(comments[indButton]);
                    const likes = `<span class="likes-counter">${comments[indButton].likes}</span>
                           <button type="button" class="${classString}" data-index="${indButton}"></button>`;

                    target.closest('.likes').innerHTML = likes;
                });
        }
    });
}
