import { SupportPage } from "../../_components/support-page";
import {
  DEVICES,
  STORE,
  SUPPORT,
  SUPPORT_FAQS,
  SUPPORT_TOPICS,
} from "../_lib/content";

export default function Support() {
  return (
    <SupportPage
      support={SUPPORT}
      faqs={SUPPORT_FAQS}
      topics={SUPPORT_TOPICS}
      devices={DEVICES}
      version={STORE.version}
      versionHint="Shown under the Rummy 500 wordmark on the title screen, and in Settings."
      subjectTag="Rummy 500"
    />
  );
}
