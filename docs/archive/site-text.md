# Site text archive

Verbatim copy of the text in the portfolio at commit 8a4468e. Wording, spelling and punctuation are unchanged; problems are listed in [text-issues.md](text-issues.md). Line numbers refer to that commit.

Project detail pages (/projects/[slug]) render each project's title, status, why, how and results from the data/projects.ts section below.

## app/layout.tsx

### metadata (L24)

- title: Portfolio · Mechanical Engineering & Data Science
- description: Portfolio of a mechanical engineering and data science student specializing in robotics and aerospace systems.

## app/projects/[slug]/page.tsx

Text and links in the page markup:

- L61: [href] /#projects
- L67: ← Back
- L89: [label] Why
- L89: [heading] Why
- L93: [label] How
- L93: [heading] How
- L97: [label] Results
- L97: [heading] Results

## components/Navbar.tsx

Text and links in the page markup:

- L51: [href] l.href
- L63: [href] #contact
- L71: Contact Me
- L76: ↗
- L81: [aria-label] Toggle menu
- L121: [href] l.href

### links (L6)

-
  - href: #about
  - label: About
-
  - href: #experience
  - label: Experience
-
  - href: #conferences
  - label: Conferences
-
  - href: #projects
  - label: Projects
-
  - href: #academics
  - label: Academics
-
  - href: #skills
  - label: Skills

## components/sections/Hero.tsx

Text and links in the page markup:

- L178: Elias Nicolas
- L195: Mechanical Engineering · Data Science · Physics

### SKILL_TAGS (L6)

- ROS2
- Python
- C++
- FEA
- SolidWorks
- PyTorch
- OpenCV
- KiCAD
- TensorFlow
- Pandas
- Onshape
- LaTeX

### HOBBY_TAGS (L12)

- Basketball
- Philosophy
- Calisthenics
- Health
- History

## components/sections/About.tsx

Text and links in the page markup:

- L33: About Me
- L40: “Do every act of your life as though it were the very last act of your life.”— Marcus Aurelius
- L82: I'm currently a student enrolled in the dual degree engineering program at the University of Redlands with a passion for building. I will be receiving a B.A. in Physics and Data Science (double major) from Redlands along with a M.S. in Mechanical Engineering from Washington University in St. Louis after everything is all said and done. I am consistently improving my CAD and FEA workflow as I continue my education, and am well versed in Python for data analytics. Recently, I have been experimenting with AI coding tools like Claude Code and Cursor to expand upon my projects software so I can focus on the physical side of things.
- L85: I am actively seeking internship and research opportunities for the 2027 year where I can apply my technical skills and leadership experience to real-world challenges at a place looking for someone young to make an impact.
- L88: Outside of academics and engineering, I love to stay active by running and exercising as I want to live a balanced life. Recently I have taken up gardening as a hobby in my free time to source better ingredients for my meals.
- L105: [images] ['/about_me/portfolio.jpg', '/about_me/portfolio_b.png', '/about_me/portfolio_c.png']

### stats (L6)

-
  - value: 3.8
  - label: GPA
-
  - value: 5+
  - label: Projects
-
  - value: 2
  - label: Yrs. Exp.
-
  - value: $5k+ Raised
  - label: Club Funds

## components/sections/Experience.tsx

Text and links in the page markup:

- L123: Experience
- L125: Curation of Campus Involvement and Professional Experience
- L173: ·

### experiences (L10)

-
  - company: University of Redlands
  - role: Machine Learning Research Assistant
  - period: Oct 2026 – Present
  - location: Redlands, CA
  - type: Research
  - bullets:
    - Developed a RAG workflow to detect missing evidence in NASA technical documents and flag unresolved parts
    - Designed targeted retrieval to recover information across unsupported documents within a fixed compute budget
-
  - company: Maroon and Grey Student Ambassadors
  - role: Student Ambassador
  - period: Aug 2026 – Present
  - location: Redlands, CA
  - type: Leadership
  - bullets:
    - (empty list)
-
  - company: Howmet Aerospace
  - role: Mechanical Engineering Intern
  - period: June 2026 – Present
  - location: Fontana, CA
  - type: Internship
  - bullets:
    - Designed a hydraulic tool for the plant's press end cap repairs to reduce the floor workers needed from 3 to 2
    - Procured a replacement part of my design for the plant's 60 in. Ring Roller through a third-party machine shop
    - Reverse-engineered 10 undocumented business assets in Inventor to be used by facilities for future repairs
    - Laid out a building relocation for the maintenance team in AutoCAD to maximize a 7000 sq. ft storage space
-
  - company: University of Redlands Makerspace
  - role: Makerspace Assistant
  - period: Jan 2026 – Present
  - location: Redlands, CA
  - type: Part-time
  - bullets:
    - Optimizes 3D mesh geometry for successful CNC milling and 3D printing fabrication for various requests
    - Maintains lab equipment and troubleshoots hardware for 3D Printers, Laser Cutters, and CNC Mills
-
  - company: NASA LSPACE
  - role: Mechanical Engineer
  - period: Jan 2026 – April 2026
  - location: Remote
  - type: Career Accelerator
  - bullets:
    - Worked in an interdisciplinary team to  deliver a chassis designed in Siemens NX for our lunar mission concept
    - Ensured the deliverable was less than $150M allocated by tracking the total materials cost in Microsoft Excel
-
  - company: Redlands Robotics and Drone Club
  - role: Club President
  - period: Sep 2025 – Present
  - location: Redlands, CA
  - type: Club Leadership
  - bullets:
    - Led the CAD design of a smart GCP (Ground Control Point) to be utilized by faculty when drone mapping areas
    - Raised $5k+ in funding to be utilized for projects including: FPV drones, AI smart cars, and high-powered rockets
-
  - company: Extern
  - role: AI and Automation Extern
  - period: May 2025 – Jul 2025
  - location: Remote
  - type: Externship
  - bullets:
    - Configured AI workflows to automate data extraction and document classification using Python and NLP tools
    - Assessed top open source AI models for document processing and recommended key optimization strategies
-
  - company: SEDS (Students for the Exploration and Development of Space) Redlands Chapter
  - role: Club President
  - period: Aug 2024 – Present
  - location: Redlands, CA
  - type: Club Leadership
  - bullets:
    - (empty list)
-
  - company: University of Redlands
  - role: Volunteer Center Intern
  - period: Aug 2024 – Dec 2025
  - location: Redlands, CA
  - type: Internship
  - bullets:
    - Utilized Microsoft Excel to complete data entry for various volunteer events to track student engagement
    - Spearheaded community outreach campaigns with 100+ volunteers recruited for various organizations

## components/sections/Conferences.tsx

Text and links in the page markup:

- L59: Conferences
- L61: Academic Presence

### conferences (L12)

-
  - name: San Francisco Spring 2026 Bulldog Trek
  - short: Spring 2026 Bulldog Trek
  - role: Attendee
  - date: Feb. 2026
  - location: San Francisco, CA
  - description: Visited Stripe, Nixon Peabody, The Rickshaw Shop, Guide Dogs for the Blind, and Marin Community Action. Connected with some cool people and got some great career insight for my future in robotics.
  - glyph: ◇
-
  - name: Spacevision 2025
  - short: (empty)
  - role: Attendee
  - date: Nov. 2025
  - location: Seattle, WA
  - description: Got to meet some of the most influential people in the aerospace sector, connected with peers doing amazing work at other chapters, and got to see a panel regarding the use of robotics in space (my favorite panel of the conference).
  - glyph: ◇
-
  - name: Esri Developer and Technology Summit 2026
  - short: Esri DevSummit 2026
  - role: Attendee
  - date: Mar. 2026
  - location: Palm Springs, CA
  - description: Met some talented software engineers and data analysts doing some amazing things in the GIS sector. It was really intriguing to see how Esri products are being utilized from Virtual Reality to Drone Applications as it really broadened my view of GIS as a whole
  - glyph: ◇

## components/sections/Projects.tsx

Text and links in the page markup:

- L27: [images] p.images
- L64: [href] `/projects/${p.slug}`
- L68: Case Study
- L73: →
- L79: [href] p.github
- L90: GitHub
- L115: Projects
- L117: Selected Work
- L125: [href] #contact
- L131: All projects
- L131: →

## components/sections/Academics.tsx

Text and links in the page markup:

- L56: Academics
- L58: Academics
- L86: GPA
- L94: Cumulative · 4.0 Scale
- L120: Coursework
- L155: Extracurriculars
- L191: Awards

### academic (L11)

- gpa: 3.8 / 4.0
- courses:
  - Calculus I, II, III
  - Linear Algebra
  - Differential Equations
  - Physics I, II, III
  - Electronic Circuits
  - Data Structures & Algorithms
  - Machine Learning
  - Java Programming
- extracurriculars:
  - Maroon and Grey Student Ambassador
  - Redlands Robotics and Drone Club
  - SEDS (Students for the Exploration and Development of Space) Redlands Chapter
  - Hispanic Student Leader
  - Spring 2026 Bulldog Trek Participant
- awards:
  - Town & Gown Scholar
  - Jack L. Osborn Memorial Scholarship
  - Wiens Family Scholarship
  - SBCPOA Scholarship
  - HSF Scholar
  - Dean's List

## components/sections/Skills.tsx

Text and links in the page markup:

- L59: Expertise
- L61: Technical Skills

### groups (L11)

-
  - category: Mechanical Engineering
  - glyph: ⚙
  - skills:
    - SolidWorks
    - Onshape
    - Siemens NX
    - Inventor
    - AutoCAD
    - FEA
    - 3D Printing
    - CNC Milling
    - Laser Cutting
-
  - category: Programming
  - glyph: </>
  - skills:
    - Python
    - C++
    - JavaScript
    - ROS2
-
  - category: Data Science & ML
  - glyph: </>
  - skills:
    - PyTorch
    - TensorFlow
    - Scikit-learn
    - Pandas
    - NumPy
    - Matplotlib
    - Plotly
    - Jupyter Lab
-
  - category: Tools & Platforms
  - glyph: ◻
  - skills:
    - Microsoft Excel
    - Git / GitHub
    - Linux
    - LaTeX
    - VS Code
    - Claude Code
    - Obsidian

## components/sections/Contact.tsx

Text and links in the page markup:

- L30: Contact
- L32: Let's Work Together.
- L40: Open to internship opportunities, research collaborations, and projects.
- L54: [href] mailto:elias.f.nicolas@gmail.com
- L72: elias.f.nicolas@gmail.com
- L78: ↗
- L94: [href] s.href
- L132: [href] /about_me/Updated%20Portfolio%20Resume%20-%20EN.pdf
- L133: [download] Resume_Elias_Nicolas.pdf
- L139: Download Resume
- L144: ↓
- L151: © 2026 Elias Nicolas · All rights reserved.

### socials (L11)

-
  - label: GitHub
  - href: https://github.com/3N1C0
  - abbr: GH
-
  - label: LinkedIn
  - href: http://www.linkedin.com/in/elias-nicolas-2a98652a2
  - abbr: LI

## components/Carousel.tsx

Text and links in the page markup:

- L87: [ Image Here ] (code fallback, not currently shown)
- L108: [aria-label] Previous image
- L126: [aria-label] Next image
- L148: [aria-label] `Go to image ${i + 1}`

## data/projects.ts

### projects (L19)

#### L1 Certification Rocket

- title: L1 Certification Rocket
- caption: (empty)
- description: (empty)
- tags:
  - OpenRocket
  - Onshape
  - AirShaper
  - CFD
  - 3D Printing
  - Laser Cutting
- gradient: rgba(255,255,227,0.05)
- images:
  - /projects/rocket/rocket_cfd.jpg
  - /projects/rocket/rocket_assembly.jpg
  - /projects/rocket/rocket_cad.jpg
- status: In Progress
- url: #
- slug: l1-certification-rocket
- why: I wanted to design and build a high-powered rocket that meets the requirements for NAR L1 certification, while creating a fully documented design that future SEDS Redlands Chapter members can build on. I also wanted most of the components to be manufactured in-house at the Redlands Makerspace at a low cost.
- how: Rocketry leaves no margin for error, so I validated the engineering before ordering any parts. I finalized the design in OpenRocket to reach a stability of 1.5 cal, then took the 2D design into Onshape to build a full CAD assembly and ran AirShaper CFD simulations to confirm an aerodynamic ogive nosecone. The nosecone and tube coupler were 3D printed in ABS, while the centering rings and fins were laser-cut from 3 mm plywood at the University of Redlands Makerspace. SEDS members helped with assembly, including epoxying the fins to the centering ring to withstand flight loads.
- results: The rocket is fully assembled and awaiting its November launch date, where I hope to earn my NAR L1 certification. The complete design documentation will be passed down to future SEDS Redlands Chapter members.

#### Heart Disease Prediction System

- title: Heart Disease Prediction System
- caption: (empty)
- description: (empty)
- tags:
  - Python
  - Scikit-learn
  - Pandas
  - Random Forest
  - Streamlit
- gradient: rgba(170,186,153,0.07)
- images:
  - /projects/heart/heart_dashboard.jpg
  - /projects/heart/heart_roc.png
  - /projects/heart/heart_tree.jpg
- status: Complete
- url: #
- slug: heart-disease-predictor
- why: Deciding who should be sent for an angiogram and who can safely go home is a high-stakes call that clinics must make from limited information. I wanted to build a decision-support tool for this scenario: a model that accurately separates patients with and without heart disease, paired with an interactive dashboard that lets clinicians and patients explore the prediction themselves.
- how: Trained the model on 2,000 synthetic patient records patterned on the UCI Machine Learning Repository Heart Disease dataset, so no real patient information was used. I benchmarked a random forest against a logistic regression baseline and selected the random forest for its higher ROC AUC. Chest pain type, age, ST depression, maximum heart rate, and sex drive the predictions, which I examined by visualizing a decision tree from the model. I then built a Streamlit dashboard with pages for trying a patient, understanding the model, adjusting the decision threshold, reviewing performance, and reading my analysis notes.
- results: The random forest achieved an AUC of 0.94, outperforming the logistic regression baseline. The "Try a patient" feature lets users enter their own information and see a prediction. The dashboard is a demonstration only, as it uses synthetic data and is not intended for real medical decisions, but it shows how machine learning can automate parts of the patient screening process.

#### Autonomous Hexapod with Lidar Navigation

- title: Autonomous Hexapod with Lidar Navigation
- caption: (empty)
- description: (empty)
- tags:
  - Python
  - OpenCV
  - Linux
  - ROS2
  - Lidar
  - Onshape
  - 3D Printing
- gradient: rgba(170,186,153,0.09)
- images:
  - /projects/hexapod/hexapod_cad.jpg
  - /projects/hexapod/hexapod_print.png
- status: In Progress
- url: #
- slug: autonomous-hexapod
- why: Legged locomotion offers terrain adaptability that wheeled robots cannot match. This project explores how a six legged platform can navigate unstructured environments autonomously using low-cost Lidar sensing.
- how: Designed the chassis in Onshape and 3D printed all structural components. Implemented inverse kinematics for controlled movement in Python. I am now working on the software stack to comine Lidar mapping and a livestream camera feed to run on a Raspberry Pi 3.
- results: The robot will successfully traverse uneven surfaces and avoid obstacles in real time. Work is ongoing so stay updated.

#### Voice Controlled 4 DOF Robotic Arm

- title: Voice Controlled 4 DOF Robotic Arm
- caption: (empty)
- description: (empty)
- tags:
  - Python
  - C++
  - Arduino IDE
  - Onshape
  - 3D Printing
- gradient: rgba(170,186,153,0.05)
- images:
  - /projects/arm/arm_model.png
  - /projects/arm/FEA.jpg
- status: Complete
- url: https://github.com/3N1C0/Robotic_Arm
- slug: voice-controlled-robotic-arm
- github: https://github.com/3N1C0/Robotic_Arm
- why: Voice interfaces lower the barrier to operating robotic hardware without a direct controller. This project investigates how natural language commands can map to precise servo movements in a 4 DOF arm, all while keeping the entire build under $100, which was the biggest constraint when procuring parts.
- how: Modeled the full arm assembly in Onshape and printed the components in ABS, then reworked the design after SimScale FEA simulations to minimize high-stress points in the servo enclosures. Wired the system from a schematic made in Cirkit Designer, soldering the servo driver connections to avoid loose wires. On the software side, I wrote inverse kinematics control firmware in C++ on an Arduino and built a Python speech-recognition layer that parses spoken commands and sends serial instructions to the microcontroller. Once the core code worked, I used Claude Code and Cursor to build a "J.A.R.V.I.S." website for sending voice commands, adding another layer to the pipeline.
- results: Achieved reliable control through voice alone with sub-second command latency, and developed a "J.A.R.V.I.S." style interface that can execute multiple commands. The project was presented at the University of Redlands Engineering open house to faculty and students. Next, I plan to build a larger arm with cycloidal gearboxes at each joint for smoother control and higher load capacity.

#### 7-Inch Carbon Fiber FPV Drone

- title: 7-Inch Carbon Fiber FPV Drone
- caption: (empty)
- description: (empty)
- tags:
  - Beta Flight
  - UAV Research
  - Soldering
- gradient: rgba(255,255,227,0.04)
- images:
  - /projects/drone/Drone_Disassembled.png
- status: In Progress
- url: #
- slug: carbon-fiber-fpv-drone
- why: Traditional FPV frames trade rigidity for weight which is why me and my team wanted to explore a carbon fiber frame that could withstand high-speed maneuvers and crashes while still being light enough for competitive flying.
- how: Currently in the testing phase, we have built a 7-inch quadcopter with a carbon fiber frame and are now tuning the PID controller for stable flight.
- results: This project is in progress, expected to be complete in Fall 2026 through the University of Redlands Robotics and Drone Club.

#### Japan Natural Disaster Analysis Dashboard

- title: Japan Natural Disaster Analysis Dashboard
- caption: (empty)
- description: (empty)
- tags:
  - Python
  - Pandas
  - Scikit-learn
  - Jupyter
  - Streamlit
- gradient: rgba(170,186,153,0.06)
- images:
  - /projects/japan/japan.png
- status: Complete
- url: https://github.com/3N1C0/Japan_Risk_Analysis
- slug: japan-disaster-dashboard
- github: https://github.com/3N1C0/Japan_Risk_Analysis
- why: Japan experiences a disproportionate share of global seismic and meteorological events. Understanding historical patterns in that data can inform infrastructure planning and emergency response strategies.
- how: Collected and cleaned multi-decade disaster records using Pandas, ran clustering and trend analysis with Scikit-learn, and built an interactive Streamlit dashboard that lets users filter by disaster type, region, and time period.
- results: The dashboard surfaces clear regional risk patterns and seasonal trends. It was presented as a data science capstone and highlighted the value of open government datasets for disaster preparedness research.

#### ROS2 Based Smart Car

- title: ROS2 Based Smart Car
- caption: (empty)
- description: (empty)
- tags:
  - ROS2
  - OpenCV
  - Linux
  - Lidar
- gradient: rgba(180,200,240,0.06)
- images:
  - /projects/car/car_cv.png
  - /projects/car/car_demo.jpg
  - /projects/car/car_group.jpg
- status: Complete
- url: #
- slug: ros2-smart-car
- why: Ground vehicles are an accessible platform for learning autonomous navigation. This project focused on integrating perception and planning in ROS2 on constrained hardware.
- how: Mounted a Lidar sensor and camera on a aluminum chassis, wrote ROS2 nodes for obstacle detection with OpenCV, and implemented a simple path planning layer for autonomous corridor navigation on Linux.
- results: The vehicle navigates hallway environments without collision and served as a foundation for more advanced sensor-fusion experiments on the Hexapod project.

#### Axial Flux Motor

- title: Axial Flux Motor
- caption: (empty)
- description: (empty)
- tags:
  - Soldering
  - Onshape
  - 3D Printing
- gradient: rgba(180,200,240,0.06)
- images:
  - /projects/flux/flux_a.png
  - /projects/flux/flux_b.png
  - /projects/flux/flux_c.png
- status: Complete
- url: #
- slug: ros2-smart-car-2
- why: Combat robotics demands motors that are compact, lightweight, and reliable under repeated impact, making a custom axial flux design a better fit than off-the-shelf options for spinning a weapon blade at high RPM. I also wanted many of the parts to be 3D printed to cut down on external procurement costs.
- how: Designed an 8-pole, 6-slot brushless axial flux motor in Onshape with fully modular components, engineering the assembly so the interior could be quickly accessed and serviced without compromising structural integrity. The housing holds six miniature copper spools around a central shaft supported by bearings on both ends, with M3 nuts and screws securing the hexagonal enclosure. The rotor has 8 cutouts for neodymium magnets that drive rotation. Because the architecture is 3D printed, I can keep spare parts in stock in case the motor is damaged during testing.
- results: The final motor delivers high RPM with a lightweight, cogging-free architecture, giving the combat robot a fast-spinning blade while keeping maintenance quick and mobility intact. I am currently experimenting with different attachments to see which best fits my vision for the combat robot.

