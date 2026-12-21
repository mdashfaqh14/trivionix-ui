import { buildMeta } from "./build-meta";
export default class MetaReporter {
  onExit() {
    buildMeta();
  }
}
