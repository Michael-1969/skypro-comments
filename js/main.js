'use strict';

import { renderAllCommnets } from "./modules/renderAllComments.js";
import { initFormComments} from "./modules/initFormComments.js";
import {answerToUser} from "./modules/answerToUser.js";

document.addEventListener("DOMContentLoaded", () => {
      
    console.log("Загрузился!");
    renderAllCommnets();
    initFormComments();
    answerToUser();
     
});