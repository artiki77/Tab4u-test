const firebaseConfig = {
  apiKey: "AIzaSyD-ekVg8CBzqT2x55Rz3dgubninrgdhiEc",
  authDomain: "shishi-jam-10ed0.firebaseapp.com",
  projectId: "shishi-jam-10ed0",
  appId: "1:145023205178:web:2cb0b2575b823e7e019a03"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const signedIn = firebase.auth().signInAnonymously().then(r => r.user.uid);
const el = (tag, text, onclick) => {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (onclick) e.onclick = onclick;
  return e;
};
