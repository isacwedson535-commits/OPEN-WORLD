// Preencha apiKey e appId (Console do Firebase > Configurações do projeto > Seus apps)
const firebaseConfig = {
  apiKey: "AIzaSyB7KCHk0uVwhzGBj1uDZ04ac3YQPF3Bw4M",
  authDomain: "open-world-468f1.firebaseapp.com",
  databaseURL: "https://open-world-468f1-default-rtdb.firebaseio.com/",
  projectId: "open-world-468f1",
  appId: "1:771949123154:web:73d19ab0e01f2bd4c1718b"
};
window.FIREBASE_CONFIG = firebaseConfig.apiKey ? firebaseConfig : null;
if (window.FIREBASE_CONFIG) document.head.appendChild(Object.assign(document.createElement('script'), { src: 'nuvem.js' }));
