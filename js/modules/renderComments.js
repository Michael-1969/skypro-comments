'use strict';
import { comments } from './comments.js';
import * as utils from './utils.js';

export const renderComments = (commentList) => {
    commentList.innerHTML = '';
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
    commentList.innerHTML = commentsHTML;
};
