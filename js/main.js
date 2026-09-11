'use strict';
import { renderComments } from './modules/renderComments.js';
import { fetchComments } from './modules/api.js';

document.addEventListener('DOMContentLoaded', () => {
    fetchComments()
        .then(() => {
            renderComments();
        })
        .catch((error) => {
            console.error('Error uploading comments:', error);
        })
        .finally(() => {
            console.log('Request completed!');
        });
});
