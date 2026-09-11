'use strict';

export let token = '';

export const updateToken = (newToken) => {
    token = newToken;
    // console.log('Token api = ', token);
    return token;
};
