// Preencha apiKey e appId (Console do Firebase > Configurações do projeto > Seus apps)
const firebaseConfig = {
  apiKey: "",
  authDomain: "open-world-468f1.firebaseapp.com",
  databaseURL: "https://open-world-468f1-default-rtdb.firebaseio.com/",
  projectId: "open-world-468f1",
  appId: ""
};
window.FIREBASE_CONFIG = firebaseConfig.apiKey ? firebaseConfig : null;
if (window.FIREBASE_CONFIG) document.head.appendChild(Object.assign(document.createElement('script'), { src: 'nuvem.js' }));
