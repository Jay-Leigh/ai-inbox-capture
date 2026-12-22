# AI Inbox Android share test

A standalone GitHub Pages prototype for testing Instagram’s Android share payload. Open the site in Chrome on Android, wait for **Share receiver ready**, and install **AI Inbox** from the page or the Chrome menu. Open a public Instagram Reel, choose external sharing, and select **AI Inbox**. The expected result is **Link received. Preview only.** followed by the normalized link. Also try a carousel when available.

If the share target does not appear or Instagram sends no URL, use Instagram's Copy link action and paste it into the app to test the fallback. The app uses a service worker to receive the Android share and consumes its preview on the device. There is no submission backend, research automation, sign-in, analytics, or custom domain.
