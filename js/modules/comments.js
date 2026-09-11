'use stcict';

export let comments = [];

export const updateComments = (newComments) => {
    comments.length = Number(0);
    comments = newComments;
    // console.log('commnets: ', comments);
    return comments;
};
