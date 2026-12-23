import { KitPrivacy } from "../../_components/kit-privacy";
import { PRIVACY } from "../_lib/content";

/** The privacy policy of record: the URL given to both stores. */
export default function Privacy() {
  return <KitPrivacy facts={PRIVACY} />;
}
