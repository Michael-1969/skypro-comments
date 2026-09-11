'use strict';
import { comments } from './comments.js';
import * as utils from './utils.js';
import { token } from './token.js';
import { name } from './name.js';
import { renderLogin } from './renderLogin.js';
import * as listener from './listeners.js';

export const renderComments = () => {
    const container = document.querySelector('.container');
    // console.log('container : ', container);
    const commentsHTML = comments
        .map((comment, index) => {
            const classString = utils.insertLike(comment);
            return `
                <li class="comment">
                    <div class="comment-header">
                        <div>${comment.name}</div>
                        <div>${comment.date}</div>
                    </div>
                    <div data-index=${index} class="comment-body">
                        <div class="comment-text">
                        ${comment.text}
                        </div>
                    </div>
                    <div class="comment-footer">
                        <div class="likes">
                        <span class="likes-counter">${comment.likes}</span>
                        <button type="button" class="${classString}" data-index="${index}"></button>
                        </div>
                    </div>
                </li>`;
        })
        .join('');

    const addCommentsHTML = `<div class="add-form">
        <h3 class="user-title">Добавить комментарий</h3>
        <p>Вы вошли как: <span id="user-name" readonly>${name}</span></p>
        <textarea
          type="textarea"
          class="add-form-text"
          id="textarea-field"
          name="textarea-field"
          placeholder="Введите ваш коментарий"
          rows="4"
          value=""
          title="Введите текст только латинскими буквами"
        ></textarea>
        <div class="add-form-row">
          <button type="button" class="add-form-button" disabled>
            Написать
          </button>
        </div>
      </div>
            `;
    const linkToLoginText = `<p> Чтобы отправить комментарий, <span class='link-login'>войдите</span></p> `;
    container.innerHTML = `<ul id="list-comments" class="comments">${commentsHTML}</ul>`;

    const baseHTML = `<ul class="comments">${commentsHTML}</ul>${token ? addCommentsHTML : linkToLoginText}`;

    container.innerHTML = baseHTML;

    if (token) {
        // console.log('Token: ', token);
        listener.initInputListener();
        listener.initAddCommentListener();
        listener.initListenerReplyToComment();
        listener.initLikeListeners();
    } else {
        document.querySelector('.link-login').addEventListener('click', () => {
            renderLogin();
        });
    }
};
