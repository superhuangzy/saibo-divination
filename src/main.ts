import { createApp } from 'vue';
import './style.css';
import './styles/global.scss';
import App from './App.vue';
import router from './router';
import { createPinia } from 'pinia';
import { persistedState } from './plugins/persistedState';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';
import enUs from 'element-plus/dist/locale/en.mjs';
import i18n from './plugins/i18n';

const app = createApp(App);
const pinia = createPinia();

// 注册状态持久化插件
pinia.use(persistedState());

app.use(router);
app.use(pinia);
app.use(ElementPlus, {
  locale: i18n.global.locale.value === 'zh-CN' ? zhCn : enUs,
});
app.use(i18n);

app.mount('#app');
