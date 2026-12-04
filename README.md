<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/banner.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/light/banner.svg">
  <img src="assets/dark/banner.svg" width="100%" alt="Vishnu Ravichandran, Full-Stack Software Engineer in Chennai, India. Strong fundamentals. Simple designs. Reliable software.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/typing.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/light/typing.svg">
  <img src="assets/dark/typing.svg" width="100%" alt="Typing animation rotating between roles: full-stack software engineer, frontend engineer with React and Next.js, backend engineer with Node.js and NestJS, mobile and IoT engineer with React Native and BLE, 2D game developer with PixiJS, GSAP and Spine.">
</picture>

I'm a full-stack software engineer based in Chennai, India. I work across the whole path a feature takes: React and Next.js interfaces, NestJS services, React Native apps that talk to hardware over Bluetooth Low Energy, and interactive 2D games built with PixiJS.

I care about strong fundamentals, modular architecture and software that stays simple to run.

## How the work connects

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/network.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/light/network.svg">
  <img src="assets/dark/network.svg" width="100%" alt="Network diagram: game development, frontend and mobile IoT all connect to a central backend, which connects to authentication and infrastructure. Pulses travel along each connection.">
</picture>

### Backend: following a request

A request passes through the API to the cache first, and only reaches the database on a miss.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/backend.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/light/backend.svg">
  <img src="assets/dark/backend.svg" width="100%" alt="Animated request path. The first request goes from the Next.js frontend to the NestJS API, misses the Redis cache, is answered by PostgreSQL and stored in the cache. The second request is served straight from Redis.">
</picture>

### Mobile and IoT: talking to hardware

The mobile app is the GATT client. It writes commands to characteristics on each device and subscribes to notifications for state coming back.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/ble.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/light/ble.svg">
  <img src="assets/dark/ble.svg" width="100%" alt="Animated Bluetooth Low Energy illustration. A React Native mobile app sends write packets to three physical devices and receives notify packets back from them.">
</picture>

### Games: the render loop

Every frame walks the scene graph, updates what changed and draws it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/game.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/light/game.svg">
  <img src="assets/dark/game.svg" width="100%" alt="Small game scene: a square character jumps over an obstacle and collects a gem while the background scrolls. Next to it, a scene graph with stage, background, world, sprite, particles and HUD is traversed every frame.">
</picture>

## Toolkit

| Area | Tools |
| :-- | :-- |
| Frontend | React, Next.js, TypeScript |
| Backend | Node.js, NestJS, modular application architecture, real-time communication |
| Mobile and IoT | React Native, Bluetooth Low Energy, GATT |
| Games and interactive | PixiJS, GSAP, Spine |
| Data | PostgreSQL, MongoDB, Prisma, Redis |
| Identity and access | Keycloak, OAuth 2.0, OIDC, PKCE, RBAC |
| Infrastructure | Docker, Nginx, Cloudflare Workers, R2 and Pages |
| Media pipeline <sub>proof of concept</sub> | FFmpeg, HLS, BullMQ |

## Selected projects

| Project | What it is | Stage |
| :-- | :-- | :-- |
| Cognitive gaming platform | A platform for cognitive games. | Production |
| Interactive 2D gaming applications | 2D games rendered with PixiJS and animated with GSAP and Spine. | Production |
| Offline enterprise device control application | An enterprise application for controlling devices without relying on a network connection. | Production |
| IoT mobile application | A React Native app that communicates with physical devices over Bluetooth Low Energy and GATT. | Production |
| HRMS SaaS platform | A software-as-a-service platform for human resource management. | Production |
| Video streaming | Video processing and HLS delivery with FFmpeg and BullMQ job queues. | Proof of concept |

Source code and internal details for these projects are private.

## Articles

<!-- ARTICLES:START -->
No published articles yet. This list updates automatically once a feed is connected.
<!-- ARTICLES:END -->

## Currently exploring

- Video streaming pipelines: FFmpeg processing, HLS packaging and BullMQ job orchestration, continuing from the proof of concept above.

## Contribution activity

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Vishnu1828/Vishnu1828/output/snake-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Vishnu1828/Vishnu1828/output/snake-light.svg">
  <img src="https://raw.githubusercontent.com/Vishnu1828/Vishnu1828/output/snake-dark.svg" width="100%" alt="Animation of a snake moving across the GitHub contribution graph of Vishnu1828.">
</picture>

## Contact

- Email: [vishnuravichandran78@gmail.com](mailto:vishnuravichandran78@gmail.com)
- LinkedIn: [linkedin.com/in/vishnu-r-570b6418b](https://www.linkedin.com/in/vishnu-r-570b6418b)
- GitHub: [github.com/Vishnu1828](https://github.com/Vishnu1828)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/footer.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/light/footer.svg">
  <img src="assets/dark/footer.svg" width="100%" alt="Vishnu Ravichandran, Chennai, India">
</picture>
