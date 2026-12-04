import type { ProjectInterface } from "./projects";

// Add public repository URLs as githubLink when available. Private copies are
// useful for development, but portfolio visitors cannot open them.
// Dates below identify the report month; exact project start dates are unknown.
export const microcontrollerProjects: ProjectInterface[] = [
  {
    id: "pid-helicopter",
    companyName: "PID-Controlled 1D Helicopter",
    type: "Personal",
    category: ["Embedded Systems", "Hardware"],
    shortDescription:
      "Closed-loop motor control on the RP2350, combining IMU sensor fusion, live PID tuning, and VGA telemetry to stabilize a hinged helicopter arm.",
    reportLink: "/projects/pid-helicopter/report.pdf",
    techStack: [
      "C",
      "RP2350",
      "MPU6050",
      "I2C",
      "PWM",
      "PID Control",
      "Sensor Fusion",
      "VGA",
    ],
    dateLabel: "November 2026",
    companyLogoImg: "/projects/pid-helicopter/hardware.jpg",
    coverFit: "contain",
    descriptionDetails: {
      paragraphs: [
        "Built with Ivan Zheng and Rumman Jan for Cornell ECE 4760, this one-degree-of-freedom helicopter uses motor thrust to position a hinged arm. A Raspberry Pi Pico 2 reads an MPU6050 IMU, estimates the arm angle, and adjusts PWM output through an optically isolated motor driver to track a requested position despite changing gravitational torque and disturbances.",
        "I focused on the mechanical assembly and integration, contributed to the code, and worked with my teammates on testing and debugging. I also analyzed the recorded control response and documented the development process, sensor fusion, testing methods, and results. The controller, display, and final integration were a collaborative effort.",
      ],
      bullets: [
        "Combined accelerometer and gyroscope measurements in a complementary angle estimator.",
        "Ran feedback control in a nominal 1 kHz PWM-wrap interrupt, with serial input and VGA drawing in separate protothreads.",
        "Adjusted PID gains and target angle live, without rebuilding or restarting firmware.",
        "Tested a repeatable four-target sequence using one fixed set of PID gains.",
        "Measured approximate video-based response times of 0.44–0.78 s to the displayed ±1° target band.",
      ],
      sections: [
        {
          title: "Hardware and motor control",
          paragraphs: [
            "We assembled the arm and populated the course-provided motor-control PCB with an optoisolator, MOSFET, flyback diode, resistors, and capacitors. The Pico's PWM signal controlled motor thrust through this isolated drive circuit. The firmware limited output to 5,000 counts with a wrap value of 6,000, corresponding to approximately 83.3% maximum duty cycle.",
            "The motor supplies thrust in one direction: raising the arm requires more thrust, while lowering it relies on reducing thrust and allowing gravity to act. This actuator constraint helped explain the slower recovery and undershoot during downward transitions.",
          ],
        },
        {
          title: "Sensor fusion and feedback",
          paragraphs: [
            "The MPU6050 supplied X/Z acceleration and Y-axis angular velocity over I2C. We checked the angle convention against stationary reference positions, defining vertically downward as 0° and horizontal as 90°. A first-order low-pass filter smoothed acceleration before an atan2 angle calculation; a complementary filter combined that gravity reference with integrated gyro motion, using approximately 0.999 gyro and 0.001 accelerometer weights.",
            "A discrete PID controller converted angle error into motor output. Integral limiting bounded accumulated error, and stopping the motor cleared the controller history. We compared several gain combinations and used Kp = 120, Ki = 130, and Kd = 20 for the recorded sequence. Four VGA plots exposed sensor readings, estimated angle versus target, and a smoothed copy of the motor command. That last filter affected the display only; the motor received the clamped PID command directly.",
          ],
        },
        {
          title: "Testing, debugging, and results",
          paragraphs: [
            "The automatic sequence moved from downward to 90°, then 120°, 60°, and back to 90°, with target changes five seconds apart. The report records approximate response times of 0.45, 0.48, 0.78, and 0.44 s, respectively, to enter and remain within the displayed ±1° band during the observed interval. These came from one video sequence, timed from the first visible change in the filtered motor-command trace rather than the exact software target change.",
            "With the motor off, the angle estimate agreed with a phone level to approximately ±1° at the checked positions. The team observed an approximately stable target range of 15°–150° in software coordinates. These observations do not establish dynamic sensor accuracy or a measured interrupt execution time; the 1 kHz rate is nominal.",
            "An intermittent freeze persisted even when the arm was held stationary. Separating the motor power wire from the IMU wiring improved operation, suggesting interference with I2C rather than wire snagging, although we did not directly capture an electrical fault. Securing the wire too tightly then restricted arm travel, so routing had to preserve both separation and mechanical slack. Remaining improvements include gyro-bias calibration and timestamped logging for more precise control-response measurements.",
          ],
        },
      ],
    },
    videos: [
      {
        title: "Watch tuning footage",
        description:
          "Development recordings showing gain adjustments, arm motion, and VGA feedback during tuning. These clips document intermediate behavior rather than a final demonstration.",
        url: "https://drive.google.com/file/d/1X2M066KjYdEz_WWWm1_uuLzK7u0tkftP/view?usp=sharing",
      },
    ],
    pagesInfoArr: [
      {
        title: "Helicopter hardware",
        description:
          "The hinged arm, ducted motor, MPU6050, Pico 2, and assembled motor-control PCB. Photo from our lab report.",
        imgArr: ["/projects/pid-helicopter/hardware.jpg"],
      },
      {
        title: "Recorded control response",
        description:
          "Report captures of the 0° → 90°, 90° → 120°, 120° → 60°, and 60° → 90° transitions, in that order. The downward transition shows undershoot before recovery.",
        imgArr: [
          "/projects/pid-helicopter/response-horizontal.jpg",
          "/projects/pid-helicopter/response-upward.jpg",
          "/projects/pid-helicopter/response-downward.jpg",
          "/projects/pid-helicopter/response-return.jpg",
        ],
      },
    ],
  },
  {
    id: "galton-board",
    companyName: "Real-Time Digital Galton Board",
    type: "Personal",
    category: ["Embedded Systems", "Parallel Computing"],
    shortDescription:
      "Interactive RP2350 particle simulation with dual-core physics, VGA graphics, and DMA audio; optimized from ~550 to a reported 22,200 balls at a 60 fps target.",
    reportLink: "/projects/galton-board/report.pdf",
    techStack: [
      "C",
      "RP2350",
      "SPI",
      "DMA",
      "PIO",
      "VGA",
      "Fixed-Point Arithmetic",
      "Multicore Programming",
    ],
    dateLabel: "October 2026",
    companyLogoImg: "/projects/galton-board/cover.jpg",
    descriptionDetails: {
      paragraphs: [
        "Built with Ivan Zheng and Rumman Jan for Cornell ECE 4760, this digital Galton board simulates balls falling through 16 staggered rows of pegs on a Raspberry Pi Pico 2. A 640 × 480 VGA display shows the motion, a 17-bin landing histogram, and live statistics. A rotary encoder adjusts ball count, gravity, and bounciness, while an external DAC produces collision audio.",
        "We shared the optimization work as a team and developed the system incrementally, starting with one ball and one peg before building the complete interactive simulation. The final challenge was to increase particle capacity within the approximately 16.67 ms frame-work budget associated with a 60 fps target, balancing computation, rendering, memory, and hardware concurrency.",
      ],
      bullets: [
        "Expanded a single-ball prototype into a 16-row, 136-peg simulation with 17 landing bins.",
        "Replaced an all-peg search with geometry-based lookup of at most one nearby peg per ball.",
        "Split physics work across both cores and overlapped drawing with core 1's updates.",
        "Reduced each ball's storage by 25% and each framebuffer's storage by 75%.",
        "Combined software optimizations and overclocking to reach a reported 22,200-ball milestone, approximately 40× the original capacity.",
      ],
      sections: [
        {
          title: "Interactive physics, graphics, and audio",
          paragraphs: [
            "Each ball carries position and velocity, accelerates under gravity, reflects from pegs and screen boundaries, and respawns after crossing the bottom. Its landing position increments a histogram bin; bar heights are normalized to the largest count. Balls are independent and do not collide with each other. Encoder GPIO interrupts detect rotation, while a debounced push button cycles between parameters. Changing a parameter resets the histogram so it reflects the new settings.",
            "PIO state machines generate VGA timing and pixel output, with DMA feeding the display data. For sound, we generated a decaying 400 Hz tone and used DMA-paced SPI transfers to an MCP4822 DAC at a nominal 22,050 samples/s. Collision requests are combined after physics updates, and a new sound is skipped while playback is busy, keeping audio from requiring per-sample CPU work.",
          ],
        },
        {
          title: "Reducing work per particle",
          paragraphs: [
            "The initial implementation checked each ball against all 136 pegs. Using the regular board geometry, we calculated the nearest row and column directly, then tested at most one candidate peg. The next steps divided physics between the two cores and replaced square-root-based collision-normal calculations with a max-plus-half-min distance approximation. Squared-distance overlap detection remained in place; the approximation changed collision resolution and introduced a numerical tradeoff.",
            "We replaced filled circles with 2 × 2 pixel balls, drew peg and histogram outlines, and cached the static background. In the final implementation, memcpy restored that background before physics began; DMA handled display and audio transfers. Core 0 updated 30% of the balls and started drawing them while core 1 updated the remaining 70%. Core 0 waited before drawing core 1's range, and only core 0 wrote to the drawing framebuffer.",
          ],
        },
        {
          title: "Memory, clock speed, and performance",
          paragraphs: [
            "Compact storage kept 32-bit fixed-point positions but stored velocities in 16 bits, reducing each ball from 16 to 12 bytes. Later changes operated directly on compact velocities to remove repeated expansion and conversion. Converting the display from four-bit color to one-bit monochrome reduced each framebuffer from 153,600 to 38,400 bytes and freed 230,400 bytes across both buffers, while preserving 640 × 480 resolution.",
            "Successive optimizations increased capacity from approximately 550 balls to 1,500 with local lookup, 3,000 with dual-core physics, and 5,600 with the distance approximation. Rendering and memory improvements, workload balancing, and overclocking ultimately brought the reported maximum to 22,200. The later clock setting was 380 MHz with a 1.35 V regulator setting; VGA dividers and audio pacing were adjusted as the clock changed. These are cumulative development milestones with changing settings, rather than isolated benchmarks for each optimization.",
          ],
        },
        {
          title: "Validation and engineering tradeoffs",
          paragraphs: [
            "We checked collisions first with one ball, then observed the full board, encoder controls, histogram, and audio. Firmware timed frame work and used an LED and missed-frame counter to flag work beyond 16,666 microseconds. The near-final report photograph shows 21,300 active balls; 22,200 is the team's reported maximum. Final frame-time samples, deadline-miss counts, and a sustained-run duration were not retained, so the maximum is a milestone at a 60 fps target rather than a verified sustained frame-rate claim.",
            "The histogram developed a roughly bell-shaped central peak, but we did not establish a quantitative Gaussian fit. Approximate collision normals, velocity quantization, and discrete timesteps can alter trajectories; collisions are also not independent left-or-right trials. The project made the tradeoffs visible: lower numerical and visual detail bought capacity, memory savings enabled larger workloads, and balancing both cores reduced idle time. The full report includes the implementation, optimization progression, and measurement limitations.",
          ],
        },
      ],
    },
    videos: [
      {
        title: "Watch final demo",
        description:
          "The completed Galton board in motion, showing particle collisions, the accumulating histogram, and interactive parameter controls.",
        url: "https://drive.google.com/file/d/1-ETlY7ynDYBoKVcRT-E3ttN4XKcMVnYC/view?usp=sharing",
      },
    ],
    pagesInfoArr: [
      {
        title: "Near-final simulation",
        description:
          "Report photograph showing 21,300 active particles, the 16-row board, and landing histogram. The separately reported maximum was 22,200 balls.",
        imgArr: ["/projects/galton-board/cover.jpg"],
      },
      {
        title: "Hardware and user controls",
        description:
          "Pico 2, VGA interface, rotary encoder, and DAC audio circuit assembled on the breadboard. Photo from our report.",
        imgArr: ["/projects/galton-board/hardware.jpg"],
      },
    ],
  },
];
