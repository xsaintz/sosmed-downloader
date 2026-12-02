# Saveflow Helper

Chromium extension used only when Saveflow's normal server extraction cannot see media that appears after page interaction.

## Load locally

1. Open `chrome://extensions` or `edge://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select this `browser-extension` folder.
4. Open Saveflow, submit a link, then choose **Detect from browser tab** when offered.

The extension observes media requests only for a tab opened explicitly from Saveflow. Detected URLs stay in the browser session and are cleared when either associated tab closes.

## Copy login cookies

For private or login-only posts: open the site where you are logged in (TikTok, Instagram, X…), click the Saveflow Helper icon, then **Copy cookies for &lt;site&gt;**. It copies that site's cookies (HttpOnly login cookies included) as a Netscape `cookies.txt` export. Paste it into Saveflow → **Login cookies (optional)**.

Cookies are read only when you click the button and go only to your clipboard. Anyone holding them can use your account, so paste them only into Saveflow.
