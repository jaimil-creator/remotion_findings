# Remotion Project-6 Animation Guide

This guide documents the high-end animation techniques used in **Scene 1 (Problem)** and **Scene 2 (Appears)** of Project 6. Use these descriptions, terminology, and AI prompts to easily recreate or request similar animations in future projects.

---

## Scene 1: Chaotic State to Central Collapse

### 1. Ambient Floating / Drift
*   **Description:** Elements slowly drift in random directions with slight rotations, making them look like they are floating in zero-gravity or water.
*   **GSAP Pattern:**
    ```javascript
    tl.to("#card", { x: 50, y: -30, rotation: 3, duration: 5.0, ease: "power1.out" }, 0);
    ```
*   **AI Prompt:** 
    > *"Add a slow ambient floating drift to the elements with subtle independent X/Y movement and a tiny rotation (between -3° and 3°) over 5–6 seconds to give them a weightless, fluid feel."*

### 2. Digital Glitch / Jitter
*   **Description:** Rapid, step-like movements coupled with skewing and opacity drops to simulate a cyber glitch, error, or computer screen interference.
*   **GSAP Pattern:**
    ```javascript
    const jitterTimes = [2.1, 2.15, 2.2];
    jitterTimes.forEach(t => {
      tl.to(".card", { x: "+=4", y: "-=4", opacity: 0.85, skewX: 2, duration: 0.05, ease: "none" }, t);
      tl.to(".card", { x: "-=4", y: "+=4", opacity: 1, skewX: 0, duration: 0.05, ease: "none" }, t + 0.05);
    });
    ```
*   **AI Prompt:** 
    > *"Implement a fast, random digital glitch jitter effect. For a few frames (0.05s each), rapidly shift the element's X/Y offset, add a small skew skewX(2deg), and drop opacity to 0.85, then immediately snap it back to normal."*

### 3. Core Implosion / Inward Snap (Gravitational Pull)
*   **Description:** Multiple elements flying toward a single central coordinate while scaling down to zero and fading out, mimicking a black hole or gravitational pull. 
*   **Why it looks premium:** It uses a **Back-In easing function** (`ease: "back.in(1.2)"`), which makes the elements pull back slightly first (stretching) before snapping violently into the center point.
*   **GSAP Pattern:**
    ```javascript
    tl.to("#card", { left: cx, top: cy, scale: 0, opacity: 0, rotation: 30, duration: 0.8, ease: "back.in(1.2)" });
    ```
*   **AI Prompt:** 
    > *"Create a central implosion/gravitational collapse effect. Move all cards toward the central coordinate (960, 540) while scaling them to 0 and fading them out. Use a Back-In ease so they stretch/pull back slightly before snapping into the center."*

### 4. Glow Pulse / Shockwave Burst
*   **Description:** A central light source that scales up and flares outward rapidly, then vanishes immediately after the implosion.
*   **GSAP Pattern:**
    ```javascript
    tl.to("#glowing-point", { scale: 1.5, opacity: 1, duration: 0.4, ease: "power2.out" });
    tl.to("#glowing-point", { scale: 0, opacity: 0, duration: 0.4, ease: "power2.in" });
    ```
*   **AI Prompt:** 
    > *"Animate a glow pulse/shockwave at the center. Once the elements collapse, scale a radial gradient glowing point from 0 to 1.5 with high opacity, then quickly collapse it back to 0."*

---

## Scene 2: Core Reveal & Counter-Rotational Orbit

### 1. Elastic Core Reveal
*   **Description:** A central element scales up from 0 with a springy, bouncy overshoot.
*   **Why it looks premium:** It uses a **Back-Out easing function** (`ease: "back.out(1.7)"`) which makes the circle go slightly larger than 100% size and bounce back to rest.
*   **GSAP Pattern:**
    ```javascript
    tl.fromTo("#central-core", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: "back.out(1.7)" });
    ```
*   **AI Prompt:** 
    > *"Reveal the central core using an elastic scale-up animation with a springy overshoot (Back-Out ease) to make it bounce into place."*

### 2. Radial Ejection / Staggered Eruption
*   **Description:** Orbiting cards shooting out from the exact center to their respective radial boundary points.
*   **Why it looks premium:** Using a **Stagger delay** (each card starting its launch 0.15s after the previous one) and matching it with a springy `back.out` ease.
*   **GSAP Pattern:**
    ```javascript
    // JS positioning on a circle
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    gsap.set(card, { x, y });

    // GSAP Timeline
    tl.from(".orbit-card", { scale: 0, opacity: 0, x: 0, y: 0, duration: 1.2, stagger: 0.15, ease: "back.out(1.2)" });
    ```
*   **AI Prompt:** 
    > *"Calculate 5 points in a circle of radius 320px using Math.cos and Math.sin. Animate the elements shooting out from the center core (0, 0) to these radial positions. Stagger the starts of the elements by 0.15 seconds and use an elastic overshoot ease."*

### 3. Counter-Rotational Orbit (Horizon Lock)
*   **Description:** The orbit container rotates clockwise, but the cards rotate counter-clockwise at the exact same angle. This keeps the text and icons **right-side up** (readable) while they orbit.
*   **GSAP Pattern:**
    ```javascript
    tl.to("#orbit-wrapper", { rotation: 45, duration: 6.0, ease: "power1.out" }, 0);
    tl.to(".orbit-card", { rotation: -45, duration: 6.0, ease: "power1.out" }, 0);
    ```
*   **AI Prompt:** 
    > *"Implement a counter-rotational orbit. Rotate the main orbit container by 45 degrees, and simultaneously rotate the child cards by -45 degrees so they remain perfectly upright and readable while traveling along the orbital path."*

### 4. Cinematic Zoom Out (Z-axis Push)
*   **Description:** The entire canvas slowly scales up and fades out at the end of the scene, creating the illusion of a camera flying forward through the viewport.
*   **GSAP Pattern:**
    ```javascript
    tl.to(".scene-container", { scale: 1.15, opacity: 0, duration: 1.0, ease: "power2.in" });
    ```
*   **AI Prompt:** 
    > *"Create a camera push-through zoom transition. Scale up the entire viewport container to 115% while fading the opacity to 0 using a slow ease-in curve."*

### 5. Shared Parallax Grid
*   **Description:** Moving the background grid (`backgroundPosition`) at a slow speed in the opposite direction of the camera/elements, adding 3D depth.
*   **GSAP Pattern:**
    ```javascript
    tl.to(".bg-grid", { backgroundPosition: "40px -40px", duration: 6.0, ease: "none" }, 0);
    ```
*   **AI Prompt:** 
    > *"Create a slow background grid parallax drift by translating the background-position of a CSS linear-gradient grid layer in the opposite direction of the primary elements."*
