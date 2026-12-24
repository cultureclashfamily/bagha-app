/** @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
// Bagha's Home Screen and Lock Screen widgets. Pictures are Bagha's moods; the app shares the
// learner's streak through the App Group below.
module.exports = (config) => ({
  type: 'widget',
  name: 'BaghaWidget',
  bundleIdentifier: '.widget',
  deploymentTarget: '17.0',
  colors: {
    $widgetBackground: '#2A2F36',
    $accent: '#F28C28',
  },
  images: {
    moodHappy: './img/happy.jpg',
    moodCheer: './img/cheer.jpg',
    moodSad: './img/sad.jpg',
    moodCrying: './img/crying.jpg',
    moodSleepy: './img/sleepy.jpg',
  },
  entitlements: {
    'com.apple.security.application-groups': config.ios.entitlements['com.apple.security.application-groups'],
  },
});
