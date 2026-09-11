'use strict';

export let name = '';

export const updateName = (newName) => {
    name = newName;
    // console.log('Name api = ', name);
    return name;
};
