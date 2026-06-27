// FIREBASE IMPORT

import { initializeApp }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth
}
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// FIREBASE CONFIG

const firebaseConfig = {

    apiKey: "AIzaSyC4zhgB4WYOVoyPgWUVHfTsbIbJ_21N580",

    authDomain: "studynova-d6c41.firebaseapp.com",

    projectId: "studynova-d6c41",

    storageBucket: "studynova-d6c41.firebasestorage.app",

    messagingSenderId: "897359998873",

    appId: "1:897359998873:web:95126554afdea3a9ab6d08"

};

// INITIALIZE

const app =
    initializeApp(firebaseConfig);

const auth =
    getAuth(app);

export { auth };