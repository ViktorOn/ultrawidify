import type { translate } from '../utils/i18n';

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $t: typeof translate;
  }
}

export {};
