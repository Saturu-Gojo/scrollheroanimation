# 🚗 Car Scroll Animation

A premium scroll-driven car animation built with **React**, **Framer Motion**, and **Tailwind CSS**. As the user scrolls, a McLaren drives across the screen revealing text, leaving a road behind it — with exhaust particles and smooth spring physics.

**Live Demo:** https://scrollheroanimation.vercel.app/

---

## ✨ Features

- **Scroll-driven car movement** — car travels horizontally across the screen as you scroll, powered by Framer Motion's `useScroll` and `useTransform`
- **Spring physics** — smooth, premium feel using `useSpring` so the car eases in and out naturally
- **Text reveal** — "Welcome Itzfizz" is hidden behind a `clip-path` that opens as the car passes over it, tied directly to the car's spring value so fast scrolling never desyncs them
- **Road strip** — a dark asphalt road with white dashes anchored to the car's right edge, moving in the same direction at the same speed
- **Exhaust particles** — smoke particles emit from the back of the car when scrolling, with velocity-based intensity
- **Fully responsive** — car size, travel distance, road dimensions, and typography all scale across mobile, tablet, and desktop
- **Metrics grid** — 4 stat cards fixed at the bottom of the screen

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Framer Motion | Scroll animation, spring physics, transforms |
| Tailwind CSS | Utility-first styling and responsiveness |
| Vite | Build tool and dev server |

---

## 📦 Installation

```bash
# Clone the repo
git clone https://github.com/paraschaturvedi/car-scroll-animation.git
cd car-scroll-animation

# Install dependencies
npm install

# Start dev server
npm run dev
```

---

## 🗂️ Project Structure

```
car-scroll-animation/
├── public/
│   └── car.png               # Top-view McLaren 720S image
├── src/
│   ├── components/
│   │   └── HeroSection.jsx   # Main animation component
│   ├── App.jsx               # Root layout + navigation
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles + Tailwind imports
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## ⚙️ How It Works

### Scroll → Car Movement
```js
const { scrollYProgress } = useScroll();
const xValue  = useTransform(scrollYProgress, [0, 1], [xStart, xEnd]);
const smoothX = useSpring(xValue, { stiffness: 50, damping: 20 });
```
`scrollYProgress` goes from `0` to `1` over the full scroll height. `useTransform` maps that to pixel values on the X axis. `useSpring` adds the smooth lag that makes it feel physical.

### Text Reveal (Clip-path)
```js
const clipPath = useTransform(
  smoothX,
  [xStart, xStart * 0.2, xStart * -0.3],
  ['inset(0 100% 0 0)', 'inset(0 100% 0 0)', 'inset(0 0% 0 0)']
);
```
The clip-path is tied to `smoothX` (not raw scroll) so the text reveal is always in sync with the car's actual position — even when scrolling fast.

### Road Strip
The road is a child of the same `motion.div` as the car, so it inherits `smoothX` automatically. It's anchored to the car's right edge using the measured `imgWidth`:
```js
left: `calc(50% + ${imgWidth / 2}px)`
width: '100vw'
```

### Exhaust Particles
Particles spawn from the car's exhaust port when velocity exceeds a threshold. More scroll speed = more particles:
```js
smoothX.on('change', (latest) => {
  const velocity = Math.abs(latest - lastX.current);
  if (velocity > 1.5 && dt > 40) {
    // spawn 1–3 particles based on velocity
  }
});
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Car Width | X Travel | Road Height |
|---|---|---|---|
| Mobile `< 640px` | `160px` | `-300 → 250` | `70px` |
| Tablet `< 1024px` | `224px` | `-450 → 350` | `90px` |
| Desktop `≥ 1024px` | `420px` | `-600 → 800` | `120px` |

---

## 🎨 Customization

### Change the car image
Replace `public/car.png` with any top-view car PNG with a transparent background.

### Adjust scroll speed / travel distance
```js
// In HeroSection.jsx
const xStart = -600;  // how far left the car starts
const xEnd   =  800;  // how far right the car ends
```

### Change spring feel
```js
const smoothX = useSpring(xValue, {
  stiffness: 50,   // higher = snappier
  damping:   20,   // higher = less bounce
});
```

### Update metrics
```js
const metrics = [
  { p: "39.0%", l: "Efficiency"   },
  { p: "98.5%", l: "Optimization" },
  // add or change as needed
];
```

---

## 📄 License

MIT — free to use and modify.
