---
layout: post
discipline: Flight control
tools: [MATLAB, Simulink]
featured: 1
short_title: Aircraft pitch control
highlight: I used root locus to tune a PID controller for longitudinal motion.
updated: "2026-01-24T21:24Z"
title: Aircraft Pitch Control System Design and Analysis
date: 2026-01-01 00:00:00 +0300
description: Modeling, stability analysis, and PID control design for an aircraft's longitudinal dynamics.
img: System-view.png
fig-caption: Overview of the aircraft pitch control system
tags: [Control Systems, Aircraft, PID, MATLAB, SIMULINK]
---

## Project Overview: Aircraft Pitch Control System

This project focuses on the modeling, stability analysis, and control system design for an aircraft's longitudinal dynamics. The goal is to regulate the pitch angle ($$\theta$$) via elevator deflection ($$\delta_e$$) using a PID controller to ensure flight stability and precise maneuverability.

### System Modeling and Properties

The aircraft’s motion is governed by linearized differential equations derived from Newton’s laws, focusing on longitudinal dynamics under steady-cruise conditions:

- **Transfer Function:** Open-loop dynamics modeled as a third-order system relating pitch angle to elevator input.  
- **Stability Analysis:** Characteristic roots:  

$$
s = -0.3695 \pm 0.88598i, \quad s = 0
$$

The root at the origin indicates **marginal stability**, requiring feedback control.

![Aircraft State-Space Representation]({{ '/assets/img/aircraft-state-space.png' | prepend: site.baseurl }} "Aircraft State-Space Representation")

### Methodology and Controller Design

- **Design Objectives:** Overshoot < 10%, rise time < 2 s, settling time < 10 s, steady-state error < 2% for a 0.2 rad step input.  
- **Tuning Technique:** MATLAB’s Control System Designer with Root Locus and Bode plots. Balanced fast response (Response Time slider = 0.524) with robustness (Transient Behavior slider = 0.74).  

---

## Key Performance Results

- **System Response:** Feedback stabilizes the pitch response of the model, which has an open-loop pole at the origin.  
- **Robustness:** The reported phase margin is 74°.  
- **PID Gains:** Achieved target pitch with minimal overshoot and smooth settling.

---

## Core Mathematical Framework

### 1. System Transfer Function

The open-loop transfer function maps elevator deflection to pitch angle under zero initial conditions.

$$
P(s) = \frac{\Theta(s)}{\Delta_e(s)} = \frac{1.151 s + 0.1774}{s^3 + 0.739 s^2 + 0.9215 s}
$$

### 2. State-Space Representation

State variables: $$\alpha$$ (angle of attack), $$q$$ (pitch rate), $$\theta$$ (pitch angle).  

$$
\begin{bmatrix}
\dot{\alpha} \\ \dot{q} \\ \dot{\theta}
\end{bmatrix}
=
\begin{bmatrix}
-0.313 & 56.7 & 0 \\
-0.0139 & -0.426 & 0 \\
0 & 56.7 & 0
\end{bmatrix}
\begin{bmatrix}
\alpha \\ q \\ \theta
\end{bmatrix}
+
\begin{bmatrix}
0.232 \\ 0.0203 \\ 0
\end{bmatrix} \delta_e
$$

### 3. PID Controller Parameters

The reported gains are

$$
K_p = 5.1504, \quad K_i = 1.74, \quad K_d = 2.908
$$

### 4. Compensator Form

In parallel form, the PID controller uses the three gains listed above.

$$
C(s) = K_p + \frac{K_i}{s} + K_d s
$$

---

### 📄 Full Project Documentation

Access the full documentation [here](https://drive.google.com/file/d/1GDOFiDnho0Jw0b6J-o8oO96DrKuwphhD/view?usp=drive_link).

---
