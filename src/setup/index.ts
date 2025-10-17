import { App } from "vue";
import { injectCmp } from "./injectCom";


export function setupApp(app:App) {

    injectCmp(app)
}