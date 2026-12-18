import { createApp } from 'vue';
import App from './App';
import mdiVue from 'mdi-vue/v3';
import * as mdijs from '@mdi/js';
import { translate } from '@ui/utils/i18n';

import '@src/main.css';

// NOTE — this is in-player interface for ultrawidify
// it is injected into the page in UI.init()

const app = createApp(App);
app.use(mdiVue, {icons: mdijs});
app.config.globalProperties.$t = translate;
app.mount('#app');
