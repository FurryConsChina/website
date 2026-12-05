export function sendTrack({ eventName, eventValue }: { eventName: string; eventValue: { [key: string]: unknown } }) {
  if (process.env.NODE_ENV !== "production") {
    return console.info("Send Track", eventName, eventValue);
  }
  window.gtag?.("event", eventName, eventValue);
  window.umami?.track(eventName, eventValue);
  if (process.env.NEXT_PUBLIC_ENABLE_TRACK === "true") {
    const tinytraffic: TinyTrafficTracker = (window.tinytraffic ??= (...args) => {
      (tinytraffic.q ??= []).push(args);
    });
    tinytraffic(eventName, { props: eventValue });
  }
}
