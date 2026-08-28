'use strict';
import * as utils from './utils.js';
import { updateComments } from './comments.js';

const host = 'https://wedev-api.sky.pro/api/v1/Michael-1969';
const overlay = document.getElementById('overlay');
const form = document.querySelector('.add-form');

export const fetchComments = () => {
    overlay.style.display = 'flex';
    return fetch(`${host}/comments`, {
        method: 'GET',
    })
        .then((res) => {
            if (!res.ok) {
                throw new Error(`Error when uploading comments: ${res.status}`);
            }
            return res.json();
        })
        .then((resData) => {
            console.log('Comments from server:', resData.comments);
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
            // comments.length = 0;
            // comments.push(...appComments);

            console.log('Updated array of comments:', appComments);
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

export const postComment = (text, name) => {
    console.log('API sending:', { text, name });
    overlay.style.display = 'flex';
    form.style.display = 'none';

    return fetch(`${host}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json;' },
        body: JSON.stringify({
            text: text,
            name: name,
        }),
    })
        .then((res) => {
            if (!res.ok) {
                throw new Error(`Server error when sending a comment: ${res.status}`);
            }
            return res.json();
        })
        .then(() => {
            return fetchComments();
        })
        .catch((error) => {
            console.error('Sending error:', error);
            throw error;
        })
        .finally(() => {
            overlay.style.display = 'none';
            form.style.display = 'flex';
        });
};
/*
export const patchComment = (likes, isLiked, id) => {
    console.log('API sending:', { likes, isLiked, id });

    return fetch(`${host}/comments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json-patch+json' },
        body: JSON.stringify({
            likes,
            isLiked,
        }),
    })
        .then((res) => {
            if (!res.ok) {
                throw new Error(`HTTP error! Status: ${res.status}`);
            }
            return res.json();
        })
        .then(() => {
            return fetchComments();
        })
        .catch((error) => {
            console.error('Error:', error);
        });
};
*/
