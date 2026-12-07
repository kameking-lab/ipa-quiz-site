import { App } from "@capacitor/app";
import { Capacitor, registerPlugin } from "@capacitor/core";
import { jstDateString } from "@/lib/streak/core";
import { paceAttempts } from "@/lib/study-plan/client";
import { listPacePlans } from "@/lib/study-plan/pace-storage";
import { studyWidgetPath, studyWidgetSnapshot, type StudyWidgetSnapshot } from "../shared/study-widget";

interface StudyWidgetBridge {
  update(input: { snapshot: StudyWidgetSnapshot | null }): Promise<void>;
}
const bridge = registerPlugin<StudyWidgetBridge>("StudyWidget");

export function supportsStudyWidget() {
  return Capacitor.getPlatform() === "ios" && Capacitor.isPluginAvailable("StudyWidget");
}

export async function observeStudyWidgetLink(open: (path: string) => void, coldStart = false) {
  if (!supportsStudyWidget()) return () => {};
  let handled: string | undefined;
  const receive = (url: string) => {
    const path = studyWidgetPath(url);
    if (path !== null) { handled = url; open(path); }
  };
  const listener = await App.addListener("appUrlOpen", event => receive(event.url));
  // Only the bundled bootstrap reads getLaunchUrl, which Capacitor retains for
  // the entire process. The online document listens for new warm launches.
  if (coldStart) {
    try {
      const launch = await App.getLaunchUrl();
      if (launch && launch.url !== handled) receive(launch.url);
    } catch (error) {
      await listener.remove();
      throw error;
    }
  }
  return () => { void listener.remove(); };
}

export function clearStudyWidget() {
  if (supportsStudyWidget()) return bridge.update({ snapshot: null });
  return Promise.resolve();
}

export function startStudyWidget(report: (error: unknown) => void, open?: (path: string) => void) {
  if (!supportsStudyWidget()) return () => {};
  let stopped = false;
  let suspended = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let last: string | undefined;
  let queue = Promise.resolve();
  const disposers: Array<() => void> = [];
  const keep = (dispose: () => void) => { if (stopped) dispose(); else disposers.push(dispose); };
  const send = (snapshot: StudyWidgetSnapshot | null) => {
    const encoded = JSON.stringify(snapshot);
    queue = queue.then(async () => {
      if (encoded === last) return;
      await bridge.update({ snapshot });
      last = encoded;
    }).catch(report);
  };
  const refresh = () => {
    if (stopped || suspended) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const now = new Date();
      const plans = listPacePlans();
      send(studyWidgetSnapshot(plans, plans.length ? paceAttempts() : [], jstDateString(now), now.getTime()));
    }, 200);
  };
  const clear = () => {
    suspended = true;
    clearTimeout(timer);
    send(null);
  };
  const events = ["study-plan:changed", "study-plan:synced", "study-activity:synced", "pet-v1:owner-changed", "storage"];
  const clearEvents = ["mobile:signing-out", "mobile:account-deleted"];
  for (const event of events) window.addEventListener(event, refresh);
  for (const event of clearEvents) window.addEventListener(event, clear);
  void App.addListener("appStateChange", state => { if (state.isActive) refresh(); })
    .then(listener => keep(() => { void listener.remove(); })).catch(report);
  if (open) void observeStudyWidgetLink(open).then(keep).catch(report);
  refresh();
  return () => {
    stopped = true;
    clearTimeout(timer);
    for (const dispose of disposers) dispose();
    for (const event of events) window.removeEventListener(event, refresh);
    for (const event of clearEvents) window.removeEventListener(event, clear);
  };
}
