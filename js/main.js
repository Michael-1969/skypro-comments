'use strict';
import { renderComments } from './modules/renderComments.js';
// import { updateComments } from './modules/comments.js';
import { fetchComments, loader } from './modules/api.js';
import * as listener from './modules/listeners.js';

document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.querySelector('.add-form-name');
    const commentInput = document.querySelector('.add-form-text');
    const commentList = document.querySelector('.comments');

    fetchComments()
        .then(() => {
            renderComments(commentList);
            listener.initInputListener(commentInput, nameInput);
            listener.initAddCommentListener(commentList, commentInput, nameInput);
            listener.initListenerReplyToComment(commentList, commentInput);
            listener.initLikeListeners(commentList);
        })
        .catch((error) => {
            console.error('Error uploading comments:', error);
        })
        .finally(() => {
            console.log('Request completed!');
            loader.style.display = 'none';
        });
});
