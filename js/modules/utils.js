'use strict';

const todayDate = (date) => {
    const now = new Date(date);

    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear()).slice(-2);
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    return `${day}.${month}.${year} ${hours}:${minutes}`;
};
/*
const initialStateForm = () => {
    data.input.value = '';
    data.textarea.value = '';

    if (data.input.value === '') {
        data.btn.setAttribute('disabled', 'disabled');
    }
};
*/
// const insertLike = (comment) => {
//     return `like-button ${comment.isLiked ? '-active-like' : ''}`;
// };

const waitingDownload = (comment) => {
    return `like-button -loading-like ${comment.isLiked ? '-active-like' : ''}`;
};

const insertLike = (comment) => {
    return `like-button ${comment.isLiked ? '-active-like' : ''}`;
};

const correctSymbols = (inputValue) => {
    return inputValue.trim().replaceAll('<', '&lt;').replaceAll('>', '&gt;');
};

export { todayDate, insertLike, waitingDownload, correctSymbols };
