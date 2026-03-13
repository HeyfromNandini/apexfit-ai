import * as THREE from 'https://cdn.jsdelivr.net/npm/three@r128/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@r128/examples/jsm/loaders/GLTFLoader.js';

export class Trainer3D {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.model = null;
    this.mixer = null;
    this.clock = new THREE.Clock();
    this.currentAnimation = null;
    this.animations = {};

    this.setupScene();
    this.createTrainer();
    this.animate();
  }

  setupScene() {
    this.scene.background = new THREE.Color(0x1a1a2e);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 10, 5);
    this.scene.add(light);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    this.scene.add(ambientLight);

    this.camera.position.z = 3;

    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.container.appendChild(this.renderer.domElement);

    window.addEventListener('resize', () => this.onWindowResize());
  }

  createTrainer() {
    const group = new THREE.Group();
    const material = new THREE.MeshPhongMaterial({ color: 0x00d4ff });

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 32), material);
    head.position.y = 1.7;
    group.add(head);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 0.25), material);
    torso.position.y = 1.0;
    group.add(torso);

    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.7, 0.15), material);
    leftArm.position.set(-0.35, 0.9, 0);
    group.add(leftArm);

    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.7, 0.15), material);
    rightArm.position.set(0.35, 0.9, 0);
    group.add(rightArm);

    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.75, 0.15), material);
    leftLeg.position.set(-0.15, 0.1, 0);
    group.add(leftLeg);

    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.75, 0.15), material);
    rightLeg.position.set(0.15, 0.1, 0);
    group.add(rightLeg);

    this.model = group;
    this.scene.add(this.model);

    this.setupAnimations();
  }

  setupAnimations() {
    this.animations = {
      jumping_jacks: () => this.jumpingJacksAnimation(),
      squats: () => this.squatsAnimation(),
      pushups: () => this.pushupsAnimation(),
      lunges: () => this.lungesAnimation(),
      mountain_climbers: () => this.mountainClimbersAnimation(),
      burpees: () => this.burpeesAnimation(),
      plank: () => this.plankAnimation(),
      crunches: () => this.crunchesAnimation(),
      high_knees: () => this.highKneesAnimation(),
      dumbbell_rows: () => this.dumbbellRowsAnimation(),
      shoulder_press: () => this.shoulderPressAnimation(),
      bicep_curls: () => this.bicepCurlsAnimation(),
      tricep_dips: () => this.tricepDipsAnimation(),
      leg_press: () => this.legPressAnimation(),
      yoga_flow: () => this.yogaFlowAnimation(),
      running: () => this.runningAnimation(),
      deadlifts: () => this.deadliftsAnimation(),
      box_jumps: () => this.boxJumpsAnimation(),
      default: () => this.defaultAnimation()
    };
  }

  playAnimation(animationKey) {
    if (this.currentAnimation) {
      this.currentAnimation.stop();
    }

    const animationFn = this.animations[animationKey] || this.animations.default;
    this.currentAnimation = animationFn();
  }

  jumpingJacksAnimation() {
    const duration = 2;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;

        const leftArm = this.model.children[2];
        const rightArm = this.model.children[3];
        const leftLeg = this.model.children[4];
        const rightLeg = this.model.children[5];

        if (progress < 0.5) {
          const p = progress * 2;
          leftArm.position.x = -0.35 - p * 0.4;
          leftArm.rotation.z = p * Math.PI * 0.5;
          rightArm.position.x = 0.35 + p * 0.4;
          rightArm.rotation.z = -p * Math.PI * 0.5;
          leftLeg.position.x = -0.15 - p * 0.2;
          rightLeg.position.x = 0.15 + p * 0.2;
        } else {
          const p = (progress - 0.5) * 2;
          leftArm.position.x = -0.75 + p * 0.4;
          leftArm.rotation.z = (1 - p) * Math.PI * 0.5;
          rightArm.position.x = 0.75 - p * 0.4;
          rightArm.rotation.z = -(1 - p) * Math.PI * 0.5;
          leftLeg.position.x = -0.35 + p * 0.2;
          rightLeg.position.x = 0.35 - p * 0.2;
        }
      }
    };
  }

  squatsAnimation() {
    const duration = 1.5;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const torso = this.model.children[1];

        if (progress < 0.5) {
          const p = progress * 2;
          torso.position.y = 1.0 - p * 0.5;
        } else {
          const p = (progress - 0.5) * 2;
          torso.position.y = 0.5 + p * 0.5;
        }
      }
    };
  }

  pushupsAnimation() {
    const duration = 1.5;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const torso = this.model.children[1];

        if (progress < 0.5) {
          const p = progress * 2;
          torso.position.y = 1.0 - p * 0.3;
          torso.rotation.z = p * 0.2;
        } else {
          const p = (progress - 0.5) * 2;
          torso.position.y = 0.7 + p * 0.3;
          torso.rotation.z = (1 - p) * 0.2;
        }
      }
    };
  }

  lungesAnimation() {
    const duration = 2;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const leftLeg = this.model.children[4];
        const rightLeg = this.model.children[5];

        if (progress < 0.5) {
          const p = progress * 2;
          leftLeg.position.x = -0.15 - p * 0.3;
          leftLeg.position.y = 0.1 - p * 0.3;
          rightLeg.position.x = 0.15 + p * 0.1;
        } else {
          const p = (progress - 0.5) * 2;
          leftLeg.position.x = -0.45 + p * 0.3;
          leftLeg.position.y = -0.2 + p * 0.3;
          rightLeg.position.x = 0.25 - p * 0.1;
        }
      }
    };
  }

  mountainClimbersAnimation() {
    const duration = 0.8;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const leftLeg = this.model.children[4];
        const rightLeg = this.model.children[5];

        const waveProgress = progress * Math.PI * 2;
        leftLeg.position.y = Math.sin(waveProgress) * 0.2 + 0.1;
        rightLeg.position.y = Math.sin(waveProgress + Math.PI) * 0.2 + 0.1;
      }
    };
  }

  burpeesAnimation() {
    const duration = 2;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const torso = this.model.children[1];

        if (progress < 0.33) {
          const p = progress / 0.33;
          torso.position.y = 1.0 - p * 0.5;
        } else if (progress < 0.66) {
          const p = (progress - 0.33) / 0.33;
          torso.position.y = 0.5 - p * 0.3;
        } else {
          const p = (progress - 0.66) / 0.34;
          torso.position.y = 0.2 + p * 0.8;
        }
      }
    };
  }

  plankAnimation() {
    const torso = this.model.children[1];
    torso.rotation.z = 0.3;
    torso.position.y = 0.7;

    return {
      stop: () => {},
      update: () => {}
    };
  }

  crunchesAnimation() {
    const duration = 1.2;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const torso = this.model.children[1];

        if (progress < 0.5) {
          const p = progress * 2;
          torso.rotation.x = p * 0.3;
        } else {
          const p = (progress - 0.5) * 2;
          torso.rotation.x = (1 - p) * 0.3;
        }
      }
    };
  }

  highKneesAnimation() {
    const duration = 0.6;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const leftLeg = this.model.children[4];
        const rightLeg = this.model.children[5];

        leftLeg.position.y = Math.sin(progress * Math.PI * 2) * 0.4 + 0.1;
        rightLeg.position.y = Math.sin((progress + 0.5) * Math.PI * 2) * 0.4 + 0.1;
      }
    };
  }

  dumbbellRowsAnimation() {
    const duration = 1.5;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const leftArm = this.model.children[2];

        if (progress < 0.5) {
          const p = progress * 2;
          leftArm.position.x = -0.35 + p * 0.2;
        } else {
          const p = (progress - 0.5) * 2;
          leftArm.position.x = -0.15 - p * 0.2;
        }
      }
    };
  }

  shoulderPressAnimation() {
    const duration = 1.5;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const leftArm = this.model.children[2];
        const rightArm = this.model.children[3];

        if (progress < 0.5) {
          const p = progress * 2;
          leftArm.position.y = 0.9 + p * 0.5;
          rightArm.position.y = 0.9 + p * 0.5;
        } else {
          const p = (progress - 0.5) * 2;
          leftArm.position.y = 1.4 - p * 0.5;
          rightArm.position.y = 1.4 - p * 0.5;
        }
      }
    };
  }

  bicepCurlsAnimation() {
    const duration = 1.5;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const leftArm = this.model.children[2];

        leftArm.rotation.x = Math.sin(progress * Math.PI * 2) * 1.5;
      }
    };
  }

  tricepDipsAnimation() {
    const duration = 1.5;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const torso = this.model.children[1];

        if (progress < 0.5) {
          const p = progress * 2;
          torso.position.y = 1.0 - p * 0.3;
        } else {
          const p = (progress - 0.5) * 2;
          torso.position.y = 0.7 + p * 0.3;
        }
      }
    };
  }

  legPressAnimation() {
    const duration = 1.5;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const leftLeg = this.model.children[4];
        const rightLeg = this.model.children[5];

        if (progress < 0.5) {
          const p = progress * 2;
          leftLeg.position.y = 0.1 - p * 0.2;
          rightLeg.position.y = 0.1 - p * 0.2;
        } else {
          const p = (progress - 0.5) * 2;
          leftLeg.position.y = -0.1 + p * 0.2;
          rightLeg.position.y = -0.1 + p * 0.2;
        }
      }
    };
  }

  yogaFlowAnimation() {
    const duration = 3;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const torso = this.model.children[1];

        torso.rotation.z = Math.sin(progress * Math.PI * 2) * 0.2;
        torso.rotation.x = Math.cos(progress * Math.PI * 2) * 0.1;
      }
    };
  }

  runningAnimation() {
    const duration = 0.5;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const leftLeg = this.model.children[4];
        const rightLeg = this.model.children[5];
        const leftArm = this.model.children[2];
        const rightArm = this.model.children[3];

        leftLeg.rotation.x = Math.sin(progress * Math.PI * 2) * 1;
        rightLeg.rotation.x = Math.sin((progress + 0.5) * Math.PI * 2) * 1;
        leftArm.rotation.x = Math.sin((progress + 0.5) * Math.PI * 2) * 0.8;
        rightArm.rotation.x = Math.sin(progress * Math.PI * 2) * 0.8;
      }
    };
  }

  deadliftsAnimation() {
    const duration = 2;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const torso = this.model.children[1];

        if (progress < 0.5) {
          const p = progress * 2;
          torso.position.y = 1.0 - p * 0.4;
          torso.rotation.z = p * 0.3;
        } else {
          const p = (progress - 0.5) * 2;
          torso.position.y = 0.6 + p * 0.4;
          torso.rotation.z = (1 - p) * 0.3;
        }
      }
    };
  }

  boxJumpsAnimation() {
    const duration = 1;
    const startTime = Date.now();

    return {
      stop: () => {},
      update: () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = (elapsed % duration) / duration;
        const torso = this.model.children[1];

        if (progress < 0.5) {
          const p = progress * 2;
          torso.position.y = 1.0 - p * 0.3;
        } else {
          const p = progress - 0.5;
          torso.position.y = 0.7 + Math.sin(p * Math.PI) * 0.5;
        }
      }
    };
  }

  defaultAnimation() {
    return {
      stop: () => {},
      update: () => {}
    };
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.currentAnimation && this.currentAnimation.update) {
      this.currentAnimation.update();
    }

    this.renderer.render(this.scene, this.camera);
  }

  onWindowResize() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  destroy() {
    if (this.renderer) {
      this.renderer.dispose();
      this.container.removeChild(this.renderer.domElement);
    }
  }
}