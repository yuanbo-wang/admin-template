import autofit from "autofit.js";
import { onMounted, onBeforeUnmount } from "vue";

export interface AutofitOptions {
  dh?: number;
  dw?: number;
  el?: string;
  limit?: number;
  ignore?: string[];
  resize?: boolean;
}

export function useAutofit(options: AutofitOptions = {}) {
  const defaultOptions: AutofitOptions = {
    dh: 1080,
    dw: 1920,
    el: "#app",
    limit: 0.1,
    ignore: ['div[class*="context-menu"]', 'div[class*=".v-binder-follower-container"]'],
    resize: true,
    ...options
  };

  const initAutofit = (): void => {
    autofit.init(defaultOptions);
  };

  const destroyAutofit = (): void => {
    autofit.off();
  };

  onMounted((): void => {
    initAutofit();
  });

  onBeforeUnmount((): void => {
    destroyAutofit();
  });

  return {
    initAutofit,
    destroyAutofit
  };
}