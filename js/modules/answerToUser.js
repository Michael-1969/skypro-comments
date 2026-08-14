'use strict';
// import { comments } from './model-site.js';
import { list_comments } from './baseData.js';
import { getAuthors } from './baseData.js';
import { getMessages } from './baseData.js';
// import * as func from './baseFunctions.js';
import * as data from './baseData.js';

export const answerToUser = () => {
    list_comments.addEventListener(
        'click',
        (event) => {
            if (event.target.matches('.comment-body') || event.target.matches('.comment-text')) {
                const indComment = event.target.closest('.comment').dataset.index;

                data.textarea.value = `${getAuthors()[indComment].textContent.trim()} > `.concat(
                    `${getMessages()[indComment].textContent.trim()}`
                );
                console.log(getAuthors()[indComment].textContent.trim());
                console.log(getMessages()[indComment].textContent.trim());

                event.stopPropagation();
            }
        },
        { capture: true }
    );
};
