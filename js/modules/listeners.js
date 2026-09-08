'use strict';
import { comments } from './comments.js';
import * as utils from './utils.js';
import { postComment } from './api.js';
// import { patchComment } from './api.js';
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

export function initInputListener(commentInput, nameInput) {
    const addButton = document.querySelector('.add-form-button');

    nameInput.addEventListener('input', function () {
        const str = this.value;
        if (/^[A-Za-zА-Яа-яЁё.\s<>/[[\]=()!?,.]+$/.test(str)) {
            this.value = str.charAt(0).toUpperCase() + str.slice(1);
            addButton.removeAttribute('disabled');

            if (this.classList.contains('error-input')) this.classList.remove('error-input');
        } else {
            addButton.setAttribute('disabled', 'disabled');
            this.classList.add('error-input');
            commentInput.classList.add('error-textarea');
            commentInput.readOnly = true;
            return;
        }

        if (str === '') {
            addButton.setAttribute('disabled', 'disabled');
            this.classList.add('error-input');
            commentInput.readOnly = true;
            commentInput.classList.add('error-textarea');
        } else {
            commentInput.readOnly = false;
            commentInput.classList.remove('error-textarea');
        }
    });
}

export function initAddCommentListener(commentList, commentInput, nameInput) {
    const addButton = document.querySelector('.add-form-button');
    // Переменная для счёта кликов
    let clickCount = 0;
    addButton.addEventListener('click', () => {
        const name = utils.correctSymbols(nameInput.value);
        const text =
            utils.correctSymbols(commentInput.value) === ''
                ? String('Комментарии отсутствуют')
                : utils.correctSymbols(commentInput.value);
        clickCount++;
        postComment(text, name, clickCount)
            .then(() => {
                renderComments(commentList);
                nameInput.value = '';
                commentInput.value = '';
                clickCount = 0;
            })
            .catch((error) => {
                console.error('Ошибка клиента :', error.message);
            });
    });
}

export function initListenerReplyToComment(commentList, commentInput) {
    commentList.addEventListener(
        'click',
        (event) => {
            if (event.target.matches('.comment-body') || event.target.matches('.comment-text')) {
                const indComment = parseInt(
                    event.target.closest('.comment-body').dataset.index,
                    10,
                );
                commentInput.value = `> ${comments[indComment].name}:   ${comments[indComment].text}\n`;
            }
        },
        { capture: true },
    );
}

export function initLikeListeners(commentList) {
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

            /*
                patchComment(
                    comments[indButton].likes,
                    comments[indButton].isLiked,
                    comments[indButton].id,
                )
                    .then(() => {
                        const classString = utils.insertLike(comments[indButton]);
                        const likes = `<span class="likes-counter">${comments[indButton].likes}</span>
                        <button type="button" class="${classString}" data-index="${indButton}"></button>`;
                        event.target.closest('.likes').innerHTML = likes;
                    })
                    .catch((error) => {
                        console.error('Error:', error.message);
                    });
                */
            // }
        }
    });
}
