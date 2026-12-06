"use client";

import {
  motion,
  AnimatePresence,
  Variants,
} from "framer-motion";
import { useState } from "react";
import { MousePointer2, ChevronLeft, ChevronRight } from "lucide-react";

// The corrected variant structure for TypeScript
const breatheVariant: Variants = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

interface Project {
  title: string;
  caption: string;
  images: string[];
  description: string;
  longDescription: string;
  tech: string[];
  fitWhole?: boolean; // show the whole card image (portrait media) over a blurred fill instead of cropping
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [imageIndex, setImageIndex] = useState(0);

  const projects: Project[] = [
    {
      title: "Glyphworks",
      caption: "Live ASCII scenes in the browser",
      images: [
        "/images/glyphworks.gif",
        ...["black-hole", "the-starry-night", "lake-house", "bonfire", "flyover", "redwood-rain", "orrery", "ringed-planet", "code-a", "neural-net"].map((s) => `/images/glyphworks-${s}.jpg`),
      ],
      description: "Eleven live scenes drawn entirely in text characters, rendered one character at a time.",
      longDescription: "A single-file, dependency-free renderer that draws animated scenes (a rotating Earth, a black hole, a neural net, a ringed planet, The Starry Night and more) as a grid of letters and symbols picked by brightness. Each scene tells a short story and runs live in any browser.",
      tech: ["JavaScript", "Canvas", "HTML", "ASCII Rendering", "Generative Art", "GitHub Pages"],
    },
    {
      title: "FORGE: Multi-Agent Trading Council",
      caption: "AI agents that research, debate and vote on trades",
      images: ["/images/forge-townhall.gif", "/images/forge-townhall.png"],
      description: "A council of AI agents that brief, argue and vote on prediction-market and options trades.",
      longDescription: "Specialist agents (finance lead, quant, operator, copy-trader, options desk, sports desk) each research and propose trades, then vote blind; 2 of 3 YES votes send a trade to an executor with risk caps and paper trading by default. A live town hall seats every agent around a pixel-art table under a real-time markets and commodities wall, answering open questions with a local Ollama model. Every session is logged to a dashboard and an Obsidian vault.",
      tech: ["Python", "Claude Agents", "Ollama", "Kalshi API", "Polymarket", "Multi-Agent Systems", "Obsidian"],
    },
    {
      title: "Digital Fly Brain",
      caption: "Connectome-driven Drosophila that learns",
      images: ["/images/flybrain.gif", "/images/flybrain-dashboard.png"],
      description: "The full MaleCNS fly connectome running as a GPU spiking network, driving a simulated fly body trained with PPO.",
      longDescription: "The MaleCNS v1.0 connectome (165,122 neurons, 25.56M connections) runs as a GPU leaky integrate-and-fire network wired into a NeuroMechFly body in MuJoCo. A PPO policy learns from the fly's own 1,314 descending-neuron rates, so the real wiring can't be bypassed. On the central-VNC circuit, locomotion training went from 0% to 100% success in about 9 minutes. A live Next.js dashboard shows every neuron at its soma position flashing as it spikes, plus actions, motor output and training metrics.",
      tech: ["Python", "PyTorch CUDA", "Spiking Neural Nets", "MuJoCo", "PPO", "Connectomics", "FastAPI", "Next.js", "WebGL"],
    },
    {
      title: "Neuro-symbolic Understanding of Laundry Care Labels",
      caption: "Real-time computer vision pipeline with Schema-Based Reasoning",
      images: ["/images/results.png", "/images/EndtoEnd.png", "/images/laundryclasses.png"],
      description: "Computer Vision model for detecting, classifying, and tracking laundry care tags.",
      longDescription: "This computer vision project implements an end-to-end object detection pipeline optimized for real-time inference, study compares YOLO-based and Vision Transformer architectures.",
      tech: ["Python", "PyTorch", "YOLOv11","YOLOv12", "ViT","Vision-Language", "LaTex", "Jupyter"],
    },
    {
      title: "Event DQN: Atari Pong",
      caption: "Deep reinforcement learning system",
      images: ["/images/NoisyPongDQN.gif", "/images/denoisedPongDQN.gif"],
      description: "Event‑driven Deep Q‑Network trained to play Atari Pong directly from asynchronous event‑camera observations.",
      longDescription: "A PyTorch implementation of a Deep Q‑Network tailored for event‑based vision. Synthetic event stream from Pong frames, applies stochastic event denoising, and stores event‑frame transitions in a replay buffer. Temporal reasoning modules exploit the high‑frequency nature of events, while standard DQN components (target‑network synchronization, ε‑greedy exploration, periodic updates) enable the agent to achieve performance comparable to frame‑based baselines while processing far fewer visual samples.",
      tech: ["Python", "PyTorch", "Open-AI Gymnasium", "Deep Q Learning", "Reinforcement Learning","PPO","PCA", "Matplotlib"],
    },
    {
      title: "Dobsodian 'Go-To' Telescope",
      caption: "UAV-mounted telescope platform",
      images: ["/images/Telescope.gif", "/images/telescopemountdimensions.png","/images/starfinder.png"],
      description: "RaspberryPi-5 driven telescope system for precise Alt/AZ motion.",
      longDescription: "A lightweight, portable, 3D-Printed Telescope platform using hall-effect encoders driven closed loop positioning. Starfinder ground controll software converts observer GPS, altitude, and UTC time into target Alt/Az coordinates;",
      tech: ["Raspberry-Pi5","Python", "C", "Hall Effect Encoders","Gearboxes","Optics", "Skyfield", "Batteries"],
      fitWhole: true,
    },
    {
      title: "SO-Arm 101 Robotic Arm",
      caption: "Servo-driven articulated manipulator",
      images: ["/images/soarm101_1.jpg", "/images/soarm101_isaaclab_reach.jpg", "/images/soarm101_isaaclab_512envs.jpg", "/images/soarm101parts.jpg"],
      description: "Autonomous robotic arm platform for Machine Learning, motion control, and kinematic simulation.",
      longDescription: "Eight D.O.F autonmous robotic arm using serial-bus controlled servos.Vision Lanauge Action Based Architechture. Issac Sim kinematic validation.",
      tech: ["VLA", "IsaacSim", "LBM", "ROS2", "Kinematics", "Real-to-Sim/Sim-to-real"],
    },
    {
      title: "Lunar Lander DQN",
      caption: "Deep reinforcement learning system",
      images: ["/images/lander.gif","/images/dqnResults.png"],
      description:"Deep-Q-Network driven Lunar Lander trained via reinforcement learning.",
      longDescription:"Full Deep Q‑Network pipeline featuring experience replay, target‑network synchronization, epsilon‑greedy exploration, and Gymnasium integration. Trained on a suite of Atari 2600 games using raw RGB frames. Includes training visualisations, score plots, and checkpoint saving/loading.",
      tech: ["Python","PyTorch","Open‑AI Gymnasium","Deep Q‑Learning","Reinforcement Learning","Experience Replay","Target/Policy Network","Matplotlib"]
    },
    {
      title: "CAN-Bus Tester",
      caption: "Automotive diagnostics tool",
      images: ["/images/typeCTesterConnected.jpg", "/images/typeCBoardside.jpg"],
      description: "CAN-Bus diagnostic and testing tool for automotive electronic modules.",
      longDescription: "Hardware/software system for sniffing and validating CAN-Bus traffic for ECU diagnostics.",
      tech: ["CAN-Bus","Microcontrollers", "Embedded", "ECUs", "C++", "Altium"],
    },
    {
      title: "Fuel Pump Bypass PCB",
      caption: "Automotive Repair Modification",
      images: ["/images/fpbypass.png", "/images/FuelPumpBypass.png"],
      description: "CAN-Bus diagnostic and testing tool for automotive electronic modules.",
      longDescription: "Hardware/software system for sniffing and validating CAN-Bus traffic for ECU diagnostics.",
      tech: ["CAN-Bus","Microcontrollers", "Embedded", "ECUs", "C++", "Altium"],
    },
  ];

  const nextImage = () => {
    if (!activeProject) return;
    setImageIndex((prev) => (prev === activeProject.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    if (!activeProject) return;
    setImageIndex((prev) => (prev === 0 ? activeProject.images.length - 1 : prev - 1));
  };

  return (
    <>
      <motion.section
        id="projects"
        className="relative min-h-screen overflow-hidden px-6 md:px-20 py-24"
      >
        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.h2 
            className="text-5xl font-bold text-white mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Projects
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => {
                  setActiveProject(project);
                  setImageIndex(0);
                }}
                className="group relative cursor-pointer flex flex-col h-full"
              >
                <div className="absolute -top-4 -right-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-white text-black text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-xl">
                    <MousePointer2 size={10} className="animate-bounce" />
                    CLICK ME
                  </div>
                </div>

                <div className="bg-neutral-900/50 border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full shadow-2xl hover:border-white/40 hover:shadow-[0_0_24px_rgba(255,255,255,0.14)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-950">
                    {project.fitWhole && (
                      <img src={project.images[0]} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl" />
                    )}
                    <motion.img
                      src={project.images[0]}
                      alt={project.title}
                      className={`absolute inset-0 h-full w-full ${project.fitWhole ? "object-contain" : "object-cover"} transition duration-500 group-hover:scale-105 group-hover:brightness-110`}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex h-full flex-col gap-2.5 rounded-b-2xl border-t border-white/45 bg-black/60 p-4 text-white shadow-[inset_0_0_16px_rgba(255,255,255,0.08),0_0_14px_rgba(255,255,255,0.38)] backdrop-blur-xl transition-all duration-300 group-hover:border-white/80 group-hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.14),0_0_20px_rgba(255,255,255,0.65)] sm:p-5">
                      <h3 className="text-left text-sm font-bold leading-snug text-white drop-shadow-[0_1px_8px_rgba(255,255,255,0.25)] sm:text-base">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 6).map((t) => (
                          <span key={t} className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[8px] font-semibold uppercase tracking-wide text-white/90 shadow-[0_0_12px_rgba(255,255,255,0.06)]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-950 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-white/10 shadow-2xl"
            >
              <div className="relative aspect-square md:aspect-auto bg-black flex items-center justify-center border-b md:border-b-0 md:border-r border-white/10 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={imageIndex}
                    src={activeProject.images[imageIndex]}
                    className="w-full h-full object-contain p-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  />
                </AnimatePresence>

                {activeProject.images.length > 1 && (
                  <>
                    <motion.button 
                      variants={breatheVariant}
                      animate="animate"
                      onClick={prevImage} 
                      className="absolute left-6 z-30 rounded-full bg-black/50 p-1 text-white backdrop-blur-sm shadow-[0_0_24px_rgba(255,255,255,0.55)] drop-shadow-[0_0_10px_rgba(255,255,255,0.95)] hover:shadow-[0_0_36px_rgba(255,255,255,0.85)] transition-shadow"
                    >
                      <ChevronLeft size={64} strokeWidth={2.5} />
                    </motion.button>

                    <motion.button 
                      variants={breatheVariant}
                      animate="animate"
                      onClick={nextImage} 
                      className="absolute right-6 z-30 rounded-full bg-black/50 p-1 text-white backdrop-blur-sm shadow-[0_0_24px_rgba(255,255,255,0.55)] drop-shadow-[0_0_10px_rgba(255,255,255,0.95)] hover:shadow-[0_0_36px_rgba(255,255,255,0.85)] transition-shadow"
                    >
                      <ChevronRight size={64} strokeWidth={2.5} />
                    </motion.button>

                    {/* RESTORED DOT INDICATORS */}
                    <div className="absolute bottom-8 flex gap-4 z-30">
                      {activeProject.images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setImageIndex(i)}
                          className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                            i === imageIndex 
                              ? "bg-white scale-125 shadow-[0_0_15px_rgba(255,255,255,1)]" 
                              : "bg-white/20 hover:bg-white/40"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="p-8 md:p-12 flex flex-col overflow-y-auto">
                <div className="mb-8">
                  <h3 className="text-4xl font-bold text-white mb-2">{activeProject.title}</h3>
                  <p className="text-blue-400 font-bold uppercase tracking-[0.25em] text-[10px]">{activeProject.caption}</p>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">{activeProject.longDescription}</p>
                
                <div className="flex flex-wrap gap-2 mb-10">
                  {activeProject.tech.map((t) => (
                    <span key={t} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold tracking-wide text-white/90">
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveProject(null)}
                  className="mt-auto w-full py-4 bg-white text-black font-black uppercase tracking-widest rounded-xl hover:bg-neutral-200 transition-all"
                >
                  Close Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
