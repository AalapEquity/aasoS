// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDemoKey123456789DEMO",
    authDomain: "furukh-saha-demo.firebaseapp.com",
    projectId: "furukh-saha-demo",
    storageBucket: "furukh-saha-demo.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get Firebase services
const auth = firebase.auth();
const database = firebase.database();
const storage = firebase.storage();

console.log('Firebase initialized successfully');