# Mohammed Afnan ("Afu") — Full Stack & DevOps Engineer 3D Interactive Portfolio

Production-ready, highly interactive personal portfolio featuring an interactive **360° Turntable Mode** and **2.5D depth-displaced 3D portrait hero section** built with **React**, **Three.js**, **GLSL Shaders**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open **[http://localhost:8080](http://localhost:8080)** in your browser.

### 3. Production Build
```bash
npm run build
npm run preview
```

### 4. Run Test Suite
```bash
npm test
```

---

## 🌟 Key Architecture & Features

### 1. Dual-Engine 3D Portrait Hero (`Hero3DSection.tsx`)
- **360° Turntable Rotation Engine**:
  - Continuous 360-degree cinematic auto-rotation with live toggle (Play/Pause).
  - Smooth mouse and touch drag scrub across the full 360° spherical range.
  - Interactive degree slider with real-time stage telemetry (`0° FRONT`, `90° RIGHT PROFILE`, `180° REAR SILHOUETTE`, `270° LEFT PROFILE`).
  - Dynamic studio specular highlight that recalculates with rotation azimuth.
- **2.5D Depth-Displaced Mesh Mode**:
  - Neural segmentation (`u2netp`) transparent cutout (`afu-cutout.png`) and custom depth map (`afu-depth.png`).
  - Real-time cursor responsiveness with lerp damping, multi-layer parallax, and gyroscope support.
  - Studio rim lighting (warm champagne gold and electric violet) and soft floating animation.

### 2. Magnetic Custom Animated Cursor (`CustomCursor.tsx`)
- Precise center point dot synchronized with mouse coordinates.
- Trailing outer ring with physics spring damping (`stiffness: 400`, `damping: 28`).
- Uses `mix-blend-mode: difference` for high-contrast visibility against all dark and glowing elements.
- Expands and displays contextual action labels (`"View"`, `"Resume"`, `"Contact"`, `"Rotate 360°"`) when hovering interactive elements.
- Automatically disabled on touch and mobile devices.

### 3. Comprehensive Engineering Stack & Credentials
- **Role**: Full Stack Developer • DevOps Engineer • AI Specialist.
- **Academic Credentials**: **7.85 CGPA** (B.E. Computer Science and Design, ATME College of Engineering, VTU).
- **DevOps & Cloud Infrastructure**:
  - Containerization: Docker, Docker Compose, Multi-stage builds.
  - CI/CD Automation: GitHub Actions workflows, automated testing & deployment.
  - Orchestration & Cloud: Kubernetes basics, AWS (EC2, S3, IAM), Vercel Edge.
  - System Administration: Linux (Ubuntu/Debian), Bash scripting, Nginx reverse proxy, GitOps.
- **Full Stack & AI**:
  - MERN Stack (React, Node.js, Express, MongoDB), TypeScript, Tailwind CSS, Three.js.
  - AI & Computer Vision: Python, PyTorch, OpenCV, Mediapipe, FastAPI, Dockerized model microservices.
- **Integrated Sections**:
  - Interactive Hero with 360° Turntable & 2.5D depth modes.
  - Infinite Marquee Ticker.
  - About Me with verified metrics (7.85 CGPA, 400+ DSA, 2 internships).
  - Selected Projects (Voice-Assisted Platform, Cardio MRI Segmentation, Cloud Booking, RPA Web Summarizer, CV Facial Processing).
  - Skills Matrix with DevOps & Cloud Infrastructure highlighted.
  - Experience Timeline & 11+ Verified Certifications.
  - Direct Contact & Inquiry Form.
