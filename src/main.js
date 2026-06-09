import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPluginPersist from "pinia-plugin-persist";

import App from "./App.vue";
import router from "./router/index.js";

import "element-plus/theme-chalk/dark/css-vars.css";
import "element-plus/dist/index.css";
import "virtual:svg-icons-register";
import "./styles/base.scss";

const app = createApp(App);
const pinia = createPinia();

pinia.use(piniaPluginPersist);

app.use(router).use(pinia).mount("#app");
