import type { ProjectInterface } from "./projects";

// Public summary and selected diagrams only. Keep the source reports and code
// outside the portfolio; this entry intentionally has no report or repository URL.
export const computerArchitectureProject: ProjectInterface = {
  id: "computer-architecture",
  companyName: "TinyRV2 Processor & Multicore System",
  type: "Personal",
  category: ["Computer Architecture", "Hardware", "Parallel Computing"],
  shortDescription:
    "Cornell ECE 4750 course project: a pipelined RISC-V subset processor, two-way cache, and four-core system exploring forwarding, memory locality, and parallel execution.",
  techStack: [
    "RTL Design",
    "Computer Organization",
    "RISC-V",
    "Python",
    "PyMTL3",
    "pytest",
  ],
  companyLogoImg: "/projects/computer-architecture/processor-datapath.png",
  coverFit: "contain",
  descriptionDetails: {
    paragraphs: [
      "Built with Rumman Jan across Cornell ECE 4750, this project grew from a pipelined TinyRV2 processor into a complete cache-based multicore system. We implemented and compared architectural alternatives at each stage: stalling versus forwarding, direct-mapped versus two-way caches, and single-core versus four-core execution. TinyRV2 implements a subset of the RISC-V instruction set.",
      "My main contributions included the baseline processor's control logic and the two-way cache datapath, along with directed tests, integration, and debugging. We worked together to connect the components and understand how instruction dependencies, memory access patterns, and communication overhead affected the system's behavior.",
    ],
    bullets: [
      "Built a five-stage processor and compared hazard stalling with execute-, memory-, and writeback-stage forwarding.",
      "Implemented a two-way cache datapath with parallel tag lookup, way selection, and refill and eviction paths.",
      "Integrated processors, private instruction caches, a shared banked data cache, and ring-network communication into a four-core system.",
      "Verified processor and cache behavior with directed, randomized, and backpressure tests using PyMTL3 and pytest.",
      "Optimized cache access, sorting, and network routing, reducing four-worker sort execution from 37,672 to 11,264 cycles across development iterations.",
    ],
    sections: [
      {
        title: "Course credit",
        paragraphs: [
          "Completed with Rumman Jan as part of Cornell University's ECE 4750: Computer Architecture. The lab assignments, provided infrastructure, and system specifications come from the ECE 4750 course staff. This page describes our implementation, testing, and optimizations within that course framework; course-provided diagrams are credited in their captions.",
        ],
      },
      {
        title: "Pipelined processor: keeping instructions moving",
        paragraphs: [
          "We began with a five-stage processor organized into fetch, decode, execute, memory, and writeback. I primarily implemented the baseline control logic, coordinating instruction advancement and stalls so dependent instructions waited for the values they needed. Integrating our variable-latency integer multiplier also meant coordinating request and response handshakes with the rest of the pipeline.",
          "Our alternative design added forwarding paths from execute, memory, and writeback into decode. Two bypass multiplexers selected the newest available source values before the normal operand-selection logic. Execute-stage matches took priority over memory and writeback, while loads and unfinished multiplications still stalled their consumers until a usable result was available. The same paths supplied arithmetic operands, store data, branch comparisons, and jump-target calculations.",
          "We ran the same 227 processor cases on the functional model and both RTL designs, alongside 23 component tests, for 704 passing test executions. Across five benchmarks, forwarding reduced execution cycles on four workloads. Binary search improved from 4,537 to 2,116 cycles, a 2.14× cycle-count speedup, while an already scheduled vector-add benchmark took 589 cycles on both designs. That contrast showed us when forwarding helps and when instruction scheduling has already removed the stalls it would address.",
        ],
      },
      {
        title: "Cache hierarchy: making locality work",
        paragraphs: [
          "Next, we built a direct-mapped blocking cache and a two-way set-associative alternative, each with 256 bytes of data storage and 16-byte lines. Both used write-back and write-allocate policies. Keeping capacity fixed let us explore how associativity changed which memory blocks could stay resident together.",
          "I implemented the alternative cache datapath: separate tag and data arrays for both ways, parallel tag comparisons, way-selection multiplexers, word selection, and the data paths for refills and evictions. Rumman implemented the alternative controller, including per-way valid and dirty state and least-recently-used replacement. We integrated the two and debugged the request and response timing together.",
          "We tested hits, misses, partial writes, refills, clean and dirty evictions, replacement state, and banked-cache behavior. Directed tests checked that writing one word preserved its neighbors and that either way could write back dirty data correctly. Randomized accesses and delayed interfaces exercised the same operations under backpressure. The final cache verification run passed all 199 tests.",
          "On a two-stream conflict pattern, the two-way cache reduced misses from 200 to 50 and average access latency from 27.05 to 9.79 cycles per request with a 20-cycle memory latency. On a mixed read/write conflict pattern, misses fell from 100 to two. But three interleaved streams could compete for the same two ways and perform worse than the direct-mapped design. We learned to evaluate the actual address pattern instead of assuming more associativity always meant better performance.",
        ],
      },
      {
        title: "Four-core integration and ring communication",
        paragraphs: [
          "We then brought the processor and cache work together in single-core and four-core systems. The multicore design connected four processors and their private instruction caches to a shared four-bank data cache. Separate request and response rings carried memory traffic, routing each request to its address-selected bank and returning the result to the originating processor.",
          "Network integration made progress and backpressure just as important as correct data. A delayed cache-network test exposed circular waiting when transit queues filled. We added admission control to limit in-flight traffic and preserve space for progress, then regression-tested the failure scenario. The later routing design used shortest paths in either direction, reducing the maximum route from three hops to two.",
          "Our tests grew with the system: route-unit cases covered every router/destination pair, router and ring tests introduced contention and slow sinks, and integration tests checked adapters, caches, networks, and complete systems. We also extended processor instruction support for compiled programs. This layered approach helped us separate a routing or handshake bug from a processor or memory-system failure.",
        ],
      },
      {
        title: "Optimizing hardware and software together",
        paragraphs: [
          "Our parallel sorting workload combined median-of-three quicksort with insertion sort for small partitions. Four workers sorted balanced chunks, then two independent pair merges ran concurrently before a final merge. Reusing one scratch allocation and merging directly back into the original array removed extra allocation and copy-back work. Worker-aware execution avoided unnecessary parallel task and merge overhead when only one worker was active.",
          "On the hardware side, a direct read-hit response path returned cache data during tag checking and allowed the next request to enter when the response completed. Misses remained blocking, and stalled responses were held until accepted. Combined with the sorting changes and shortest-path routing, our four-worker sort improved from 37,672 to 11,264 cycles across successive versions, about a 70% reduction from our initial four-worker design.",
          "That improvement came from refining the whole design, rather than simply adding cores. Synchronization, memory contention, and the final serial merge still limited parallel scaling. We compared simulated execution cycles throughout the project and considered the extra muxes, cache logic, network buffers, and routing paths alongside their possible area and timing costs.",
        ],
      },
      {
        title: "What I took away",
        paragraphs: [
          "This project connected the blocks we studied in class into a system I could implement, test, and reason about end to end. A forwarding path only helps when a result is ready; a second cache way only helps when the access pattern benefits; and more cores only help when enough useful work can run in parallel. Working across control logic, datapaths, memory, and software taught me to look for the current bottleneck, make a targeted change, and check both correctness and performance before moving on.",
        ],
      },
    ],
  },
  pagesInfoArr: [
    {
      title: "Pipelined processor datapath",
      description:
        "Our alternative TinyRV2 datapath, showing the five pipeline stages, variable-latency multiplier, and forwarding paths from execute, memory, and writeback into decode.",
      imgArr: ["/projects/computer-architecture/processor-datapath.png"],
      fullSizeLink: true,
    },
    {
      title: "Two-way cache datapath",
      description:
        "The datapath I implemented for the set-associative cache: parallel tag and data arrays, hit comparisons, way selection, and shared refill and eviction paths. The controller supplies valid/dirty tracking and LRU decisions.",
      imgArr: ["/projects/computer-architecture/cache-datapath.png"],
      fullSizeLink: true,
    },
    {
      title: "Multicore system organization",
      description:
        "The course-provided system organization we used for integration: four processors, private instruction caches, a shared banked data cache, and memory-network interfaces. Diagram credit: Cornell ECE 4750 Lab 4 handout, Figure 10.",
      imgArr: ["/projects/computer-architecture/multicore-system.png"],
      fullSizeLink: true,
    },
  ],
};
