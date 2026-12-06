# NUVORA Android starter (v0.1.0)

This is the first runnable Android foundation for NUVORA. It includes:
- Home screen and nursing course outline
- Lesson placeholders
- Local study notes saved on the device
- A small practice quiz
- Dark/light appearance setting

## Important
This is a starter build, not the complete NUVORA product. The AI tutor, real course content, account system, cloud sync, video/audio services, advanced offline downloads, and production security still need implementation and testing. Do not put private API keys in the mobile app.

## Build an APK (requires a computer or a cloud build workflow)
1. Install Node.js and Git on a computer.
2. In this project folder run: `npm install`
3. Install EAS CLI if needed: `npm install -g eas-cli`
4. Sign in: `eas login`
5. Build: `eas build --platform android --profile preview`
6. Follow EAS prompts. It will produce an installable APK link when the cloud build succeeds.

The project can also be opened with Expo Go for an early preview after `npm install` and `npx expo start`.

## Next development milestones
1. Replace lesson placeholders with verified, detailed course material.
2. Add a secure backend and server-side AI tutor.
3. Add student accounts and cloud backup/synchronisation.
4. Add downloadable offline lesson packs and media handling.
5. Add accessibility, privacy, security, and device testing.
6. Prepare production release and iOS/web builds.
