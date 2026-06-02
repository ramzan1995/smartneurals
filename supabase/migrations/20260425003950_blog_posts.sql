-- Blog Posts Table Migration
-- Public read, authenticated write (admin manages via admin panel)

CREATE TABLE IF NOT EXISTS public.blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    author TEXT NOT NULL DEFAULT '',
    author_role TEXT NOT NULL DEFAULT '',
    author_bio TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT '',
    tags TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('published', 'draft')),
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    read_time TEXT NOT NULL DEFAULT '',
    excerpt TEXT NOT NULL DEFAULT '',
    content TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_blog_posts_slug ON public.blog_posts (slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON public.blog_posts (status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON public.blog_posts (category);
CREATE INDEX IF NOT EXISTS idx_blog_posts_date ON public.blog_posts (date DESC);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS blog_posts_updated_at ON public.blog_posts;
CREATE TRIGGER blog_posts_updated_at
    BEFORE UPDATE ON public.blog_posts
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();

-- Enable RLS
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- Public can read published posts
DROP POLICY IF EXISTS "public_read_published_blog_posts" ON public.blog_posts;
CREATE POLICY "public_read_published_blog_posts"
ON public.blog_posts
FOR SELECT
TO public
USING (status = 'published');

-- Authenticated users (admins) can do everything
DROP POLICY IF EXISTS "authenticated_manage_blog_posts" ON public.blog_posts;
CREATE POLICY "authenticated_manage_blog_posts"
ON public.blog_posts
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Seed initial blog posts
DO $$
BEGIN
    INSERT INTO public.blog_posts (title, slug, author, author_role, author_bio, category, tags, status, date, read_time, excerpt, content) VALUES
    (
        'UVM Virtual Sequences: Beyond the Basics',
        'uvm-virtual-sequences-beyond-the-basics',
        'Arjun Nair',
        'Senior Verification Engineer',
        'Arjun has 10+ years of experience in functional verification, specializing in UVM methodology and complex SoC testbench architecture.',
        'UVM',
        ARRAY['UVM', 'SystemVerilog', 'Advanced'],
        'published',
        '2026-04-10',
        '9 min read',
        'Virtual sequences are the backbone of complex, multi-agent testbenches. In this article, we go deep on coordination patterns, synchronization, and common pitfalls.',
        '## Introduction

Virtual sequences are the backbone of complex, multi-agent UVM testbenches. While most engineers understand the basics, the real power emerges when you start coordinating multiple agents with strict timing requirements.

## Why Virtual Sequences Matter

In a single-agent testbench, a sequence runs directly on its sequencer. But modern SoCs have dozens of interfaces: AXI, APB, I2C, SPI, interrupt lines, power management buses. Coordinating stimulus across all of them requires a centralized orchestration layer.

## Synchronization Patterns

The most common mistake is assuming fork-join semantics are sufficient. You need explicit event-based synchronization for anything timing-critical.

Use `uvm_event` objects passed through the config DB to synchronize sequences running on different sequencers. For coarser synchronization, use a shared counter or semaphore.

## Conclusion

Mastering virtual sequences is essential for any verification engineer working on complex SoC designs.'
    ),
    (
        'RISC-V ISA Compliance Testing: A Practical Guide',
        'riscv-isa-compliance-testing-practical-guide',
        'Rahul Krishnan',
        'RISC-V Verification Lead',
        'Rahul specializes in RISC-V compliance testing and has contributed to open-source RISC-V verification frameworks.',
        'RISC-V',
        ARRAY['RISC-V', 'ISA', 'Compliance'],
        'published',
        '2026-03-28',
        '8 min read',
        'The RISC-V compliance test suite is comprehensive — but using it effectively requires understanding what it covers and what it misses.',
        '## Introduction

The RISC-V compliance test suite is comprehensive but using it effectively requires understanding what it covers and what it misses.

## What the Suite Covers

The RISC-V Architectural Test Suite (RISCV-ARCH-TEST) covers the mandatory ISA behaviors defined in the unprivileged specification. It tests integer arithmetic, load/store operations, branch instructions, and CSR access.

## What It Misses

The compliance suite does not cover microarchitectural behaviors, pipeline hazards, or implementation-specific features. You need additional directed and constrained-random tests for these.

## Building a Complete Test Plan

A complete compliance strategy combines the official test suite with custom directed tests, constrained-random stimulus, and formal property checks.

## Conclusion

RISC-V compliance testing is a multi-layered effort that goes well beyond running the official test suite.'
    ),
    (
        'ISO 26262 ASIL-B Verification: What Automotive Startups Get Wrong',
        'iso-26262-asilb-verification-automotive-startups',
        'Priya Menon',
        'Automotive Safety Specialist',
        'Priya has led ASIL-B and ASIL-D verification projects for automotive SoC teams across Europe and India.',
        'Automotive',
        ARRAY['ISO 26262', 'Automotive', 'ASIL'],
        'published',
        '2026-03-15',
        '10 min read',
        'Most automotive SoC startups underestimate the scope of ASIL-B verification. Here''s what the standard actually requires and how to plan for it.',
        '## Introduction

Most automotive SoC startups underestimate the scope of ASIL-B verification. The standard requires far more than just running a test suite.

## The Most Common Mistakes

Startups often confuse functional safety with functional correctness. ASIL-B requires systematic coverage of safety goals, fault injection, and diagnostic coverage analysis.

## What ASIL-B Actually Requires

ISO 26262 Part 5 defines hardware safety requirements. For ASIL-B, you need at least 90% single-point fault metric (SPFM) and 97% latent fault metric (LFM).

## Planning Your Verification Campaign

Start with a safety analysis (FMEA/FTA), derive safety goals, map them to hardware safety requirements, and build your verification plan around those requirements.

## Conclusion

ASIL-B verification is a systematic process that requires early planning, dedicated tooling, and close collaboration between safety engineers and verification teams.'
    ),
    (
        'Gate-All-Around Transistors: The Physics Behind the 2 nm Node',
        'gate-all-around-transistors-beyond-finfet',
        'Suresh Babu',
        'Process Technology Analyst',
        'Suresh tracks semiconductor process technology developments and their impact on design and verification.',
        'Semiconductor Physics',
        ARRAY['GAA', 'FinFET', 'Process Node', 'Nanosheet'],
        'published',
        '2026-04-18',
        '7 min read',
        'Gate-all-around nanosheet transistors are replacing FinFETs at the 2 nm node. We examine the electrostatics, fabrication challenges, and what this means for verification engineers.',
        '## Introduction

Gate-all-around (GAA) nanosheet transistors represent the next major inflection point in CMOS scaling, replacing FinFETs at the 2 nm node and beyond.

## The Physics of GAA

In a FinFET, the gate wraps around three sides of the fin. In a GAA nanosheet transistor, the gate completely surrounds the channel on all four sides, providing superior electrostatic control and enabling continued scaling.

## Fabrication Challenges

GAA fabrication requires new process steps including selective etching of SiGe sacrificial layers, atomic-layer deposition of high-k dielectrics, and new contact metallization schemes.

## Impact on Verification

GAA transistors introduce new failure modes and parametric variations that verification teams must account for. Monte Carlo simulations and corner analysis become more complex.

## Conclusion

GAA transistors are the future of CMOS scaling. Verification engineers need to understand the underlying physics to build effective verification strategies.'
    ),
    (
        'Chiplet Integration and UCIe: New Verification Challenges at the Die Boundary',
        'chiplet-integration-ucie-verification-challenges',
        'Ananya Sharma',
        'Interconnect Verification Engineer',
        'Ananya specializes in die-to-die interconnect verification and advanced packaging technologies.',
        'Methodology',
        ARRAY['Chiplet', 'UCIe', 'Die-to-Die', 'Advanced Packaging'],
        'published',
        '2026-04-14',
        '8 min read',
        'The UCIe standard defines the die-to-die interconnect for chiplet-based designs. Verifying the protocol stack, latency, and error recovery across die boundaries demands new methodologies.',
        '## Introduction

The UCIe (Universal Chiplet Interconnect Express) standard is rapidly becoming the industry standard for die-to-die interconnects in chiplet-based designs.

## UCIe Protocol Stack

UCIe defines a layered protocol stack: physical layer, die-to-die adapter, and protocol layer. Each layer introduces verification requirements that span the die boundary.

## Verification Challenges

Verifying across die boundaries requires co-simulation of multiple dies, modeling of package parasitics, and testing of error recovery mechanisms that span the interconnect.

## Building a UCIe Testbench

A complete UCIe testbench includes a UCIe VIP, package models, and test scenarios that exercise all protocol states including link training, error injection, and power management.

## Conclusion

UCIe verification is a new discipline that requires expertise in both protocol verification and advanced packaging technology.'
    ),
    (
        'RISC-V Vector Extension (RVV 1.0): A Verification Strategy',
        'riscv-vector-extension-rvv-verification-strategy',
        'Rahul Krishnan',
        'RISC-V Verification Lead',
        'Rahul specializes in RISC-V compliance testing and has contributed to open-source RISC-V verification frameworks.',
        'RISC-V',
        ARRAY['RISC-V', 'RVV', 'Vector', 'SIMD'],
        'published',
        '2026-04-08',
        '9 min read',
        'The ratified RVV 1.0 specification introduces variable-length vector operations that stress-test every aspect of a processor pipeline. Here is how to build a coverage-driven verification plan for it.',
        '## Introduction

The RISC-V Vector Extension (RVV) 1.0 is one of the most complex extensions in the RISC-V ISA. Its variable-length vector model introduces verification challenges that go well beyond standard integer and floating-point testing.

## Key Verification Challenges

RVV introduces variable vector length (VLEN), multiple element widths (SEW), and a length multiplier (LMUL) that together create a vast configuration space.

## Coverage Model

A complete RVV coverage model must cover all combinations of VLEN, SEW, LMUL, and vector mask operations. This requires careful planning to avoid combinatorial explosion.

## Constrained-Random Strategy

Use constrained-random stimulus to explore the configuration space efficiently. Focus directed tests on corner cases: maximum VLEN, fractional LMUL, and masked operations.

## Conclusion

RVV 1.0 verification requires a systematic, coverage-driven approach. The complexity of the specification demands careful planning and a well-structured testbench.'
    ),
    (
        'Formal Verification of Security Properties in SoC Designs',
        'formal-verification-security-properties-soc',
        'Priya Menon',
        'Automotive Safety Specialist',
        'Priya has led ASIL-B and ASIL-D verification projects for automotive SoC teams across Europe and India.',
        'Methodology',
        ARRAY['Formal Verification', 'Security', 'SoC', 'SVA'],
        'published',
        '2026-04-02',
        '8 min read',
        'Security bugs in silicon are unfixable post-tape-out. Formal property verification using SystemVerilog Assertions can prove the absence of privilege escalation, bus snooping, and key leakage paths.',
        '## Introduction

Security vulnerabilities in silicon cannot be patched after tape-out. Formal verification provides the strongest guarantee that security properties hold across all possible inputs and states.

## Security Properties to Verify

Key security properties include: no privilege escalation, no unauthorized memory access, no key leakage through side channels, and correct isolation between security domains.

## Writing Security Assertions

SystemVerilog Assertions (SVA) can express complex security properties. Use assume-guarantee reasoning to decompose large designs into manageable verification units.

## Formal Tools and Methodology

Commercial formal tools like Cadence JasperGold and Synopsys VC Formal support security verification apps that automate the process of writing and checking security properties.

## Conclusion

Formal verification of security properties is no longer optional for SoC designs. The cost of a security bug in silicon far exceeds the investment in formal verification.'
    ),
    (
        'HBM3 Memory Subsystem Verification: Bandwidth, Latency, and Reliability',
        'hbm3-memory-subsystem-verification',
        'Arjun Nair',
        'Senior Verification Engineer',
        'Arjun has 10+ years of experience in functional verification, specializing in UVM methodology and complex SoC testbench architecture.',
        'Memory',
        ARRAY['HBM3', 'Memory', 'High Bandwidth', 'ECC'],
        'published',
        '2026-03-25',
        '9 min read',
        'HBM3 delivers over 1 TB/s of bandwidth but introduces complex PHY, controller, and ECC verification requirements. This article maps the full verification scope for AI accelerator teams.',
        '## Introduction

HBM3 (High Bandwidth Memory 3) delivers over 1 TB/s of aggregate bandwidth, making it the memory technology of choice for AI accelerators and high-performance computing.

## HBM3 Architecture

HBM3 stacks multiple DRAM dies connected through through-silicon vias (TSVs). The memory controller interfaces with the PHY through a standardized interface.

## Verification Scope

HBM3 verification covers the PHY (signal integrity, training sequences), the memory controller (scheduling, refresh, ECC), and the system-level integration.

## ECC Verification

HBM3 includes on-die ECC. Verifying ECC requires fault injection at the bit level and checking that the controller correctly detects and corrects single-bit errors.

## Conclusion

HBM3 verification is a multi-layer effort that requires expertise in both memory protocols and high-speed PHY design.'
    ),
    (
        'Power Intent with UPF 3.0: Closing the Loop on Low-Power Verification',
        'power-intent-upf-low-power-verification',
        'Suresh Babu',
        'Process Technology Analyst',
        'Suresh tracks semiconductor process technology developments and their impact on design and verification.',
        'Low Power',
        ARRAY['UPF', 'Low Power', 'Power Domains', 'Retention'],
        'published',
        '2026-03-20',
        '8 min read',
        'Unified Power Format 3.0 brings new semantics for power state tables and supply sets. We walk through how to write correct UPF, simulate power transitions, and catch corruption bugs before tape-out.',
        '## Introduction

Low-power design is no longer optional. UPF (Unified Power Format) 3.0 provides the language to describe power intent, but writing correct UPF and verifying it effectively requires deep expertise.

## UPF 3.0 New Features

UPF 3.0 introduces improved power state table semantics, new supply set constructs, and better support for multi-voltage designs.

## Common UPF Mistakes

The most common mistakes include incorrect isolation cell placement, missing retention registers, and power state table inconsistencies.

## Simulation Strategy

Power-aware simulation requires a UPF-aware simulator and a structured test plan that exercises all power state transitions, including corner cases like simultaneous domain switches.

## Conclusion

UPF 3.0 verification requires a combination of simulation, formal analysis, and physical implementation checks to achieve sign-off confidence.'
    ),
    (
        'PCIe Gen 5 Protocol Verification: Equalization, Retimers, and Link Training',
        'pcie-gen5-protocol-verification-equalization',
        'Ananya Sharma',
        'Interconnect Verification Engineer',
        'Ananya specializes in die-to-die interconnect verification and advanced packaging technologies.',
        'Protocols',
        ARRAY['PCIe', 'Gen5', 'SerDes', 'Link Training'],
        'published',
        '2026-03-10',
        '9 min read',
        'At 32 GT/s, PCIe Gen 5 pushes signal integrity to its limits. Protocol verification must cover equalization negotiation, retimer interaction, and error injection across all link states.',
        '## Introduction

PCIe Gen 5 operates at 32 GT/s, doubling the data rate of Gen 4. At these speeds, signal integrity becomes the dominant challenge, and protocol verification must account for the physical layer behavior.

## Equalization in PCIe Gen 5

PCIe Gen 5 uses a multi-phase equalization process involving transmitter presets, receiver equalization, and a link equalization state machine.

## Retimer Verification

Retimers are required in most PCIe Gen 5 systems to extend reach. Verifying retimer interaction requires modeling the retimer behavior and testing all link training scenarios.

## Error Injection

A complete PCIe Gen 5 verification plan includes error injection at the physical, data link, and transaction layers to verify error detection and recovery mechanisms.

## Conclusion

PCIe Gen 5 verification requires a combination of protocol expertise and signal integrity knowledge. The complexity of equalization and retimer interaction demands careful testbench planning.'
    ),
    (
        'Verifying AI Accelerator Dataflow: From GEMM to Systolic Arrays',
        'ai-accelerator-npu-dataflow-verification',
        'Arjun Nair',
        'Senior Verification Engineer',
        'Arjun has 10+ years of experience in functional verification, specializing in UVM methodology and complex SoC testbench architecture.',
        'AI Hardware',
        ARRAY['NPU', 'AI Accelerator', 'Systolic Array', 'GEMM'],
        'published',
        '2026-03-05',
        '10 min read',
        'Neural processing units implement GEMM operations in custom dataflow architectures. Verifying numerical correctness, tiling logic, and DMA coherence requires a purpose-built testbench strategy.',
        '## Introduction

Neural processing units (NPUs) implement matrix multiplication (GEMM) operations in custom dataflow architectures optimized for energy efficiency and throughput.

## Systolic Array Architecture

A systolic array is a network of processing elements that pass data between neighbors in a regular pattern. Verifying a systolic array requires understanding the dataflow pattern and the timing of data movement.

## Numerical Correctness

NPU verification must check numerical correctness across all supported data types (INT8, FP16, BF16) and all tiling configurations. A golden reference model is essential.

## DMA and Memory Coherence

NPUs use DMA engines to move data between DRAM and on-chip SRAM. Verifying DMA correctness and memory coherence is critical for end-to-end functional correctness.

## Conclusion

NPU verification is a specialized discipline that requires expertise in both machine learning and hardware verification. A purpose-built testbench with a golden reference model is essential.'
    ),
    (
        'RISC-V Hypervisor Extension (H): Verification of Virtualization Hardware',
        'riscv-hypervisor-extension-verification',
        'Rahul Krishnan',
        'RISC-V Verification Lead',
        'Rahul specializes in RISC-V compliance testing and has contributed to open-source RISC-V verification frameworks.',
        'RISC-V',
        ARRAY['RISC-V', 'Hypervisor', 'Virtualization', 'H-Extension'],
        'published',
        '2026-02-28',
        '9 min read',
        'The RISC-V H-extension enables hardware-assisted virtualization. Verifying two-stage address translation, VS-mode CSRs, and trap delegation requires a structured compliance and functional test plan.',
        '## Introduction

The RISC-V Hypervisor extension (H) enables hardware-assisted virtualization, allowing a hypervisor to run multiple guest operating systems with near-native performance.

## Two-Stage Address Translation

The H-extension introduces two-stage address translation: guest virtual to guest physical (VS-stage) and guest physical to host physical (G-stage). Verifying both stages and their interaction is complex.

## VS-Mode CSRs

The H-extension adds a new privilege mode (VS-mode) with its own set of CSRs. Verifying correct CSR access, trap delegation, and mode transitions requires comprehensive directed tests.

## Compliance Testing

The RISC-V compliance suite includes H-extension tests, but additional directed tests are needed to cover corner cases in trap delegation and two-stage page table walks.

## Conclusion

RISC-V H-extension verification requires deep knowledge of virtualization hardware and a structured test plan that covers all privilege modes and address translation scenarios.'
    ),
    (
        'Coverage-Driven Verification Closure: From Plan to Sign-Off',
        'coverage-driven-verification-closure-methodology',
        'Priya Menon',
        'Automotive Safety Specialist',
        'Priya has led ASIL-B and ASIL-D verification projects for automotive SoC teams across Europe and India.',
        'Methodology',
        ARRAY['Coverage', 'CDV', 'Functional Coverage', 'Sign-Off'],
        'published',
        '2026-02-20',
        '10 min read',
        'Coverage closure is the most misunderstood phase of a verification project. This article presents a structured methodology — from writing a coverage model to achieving sign-off — used on production SoC projects.',
        '## Introduction

Coverage closure is the final and most challenging phase of a verification project. Getting to 100% coverage requires a systematic methodology, not just more simulation.

## Building a Coverage Model

A good coverage model starts with the design specification. Identify the key design behaviors, corner cases, and error conditions that must be exercised.

## Coverage Analysis

Regular coverage analysis during the verification campaign identifies coverage holes early. Use regression results to guide constrained-random seed selection and directed test development.

## Closing the Last 10%

The last 10% of coverage is always the hardest. Targeted directed tests, formal verification, and coverage exclusions (with justification) are all valid tools.

## Sign-Off Criteria

Coverage sign-off requires not just 100% coverage but also a review of all exclusions and a confirmation that the coverage model is complete.

## Conclusion

Coverage-driven verification closure is a systematic process that requires planning, discipline, and the right tools. Start with a good coverage model and close coverage incrementally throughout the project.'
    ),
    (
        'TSMC N3E Process: Design Rule Changes and Their Verification Impact',
        'tsmc-n3e-design-rules-verification-impact',
        'Suresh Babu',
        'Process Technology Analyst',
        'Suresh tracks semiconductor process technology developments and their impact on design and verification.',
        'Semiconductor Physics',
        ARRAY['TSMC', 'N3E', 'Process Node', 'DRC'],
        'published',
        '2026-02-14',
        '7 min read',
        'TSMC''s N3E process introduces new design rules for cell height, metal pitch, and via stacking. We examine how these constraints propagate into RTL design decisions and verification requirements.',
        '## Introduction

TSMC''s N3E process node introduces significant changes to design rules that impact both physical design and functional verification.

## Key Design Rule Changes

N3E introduces new constraints on cell height, metal pitch, and via stacking. These changes affect standard cell libraries, memory compilers, and custom analog blocks.

## Impact on RTL Design

Design rule changes at N3E propagate into RTL design decisions. Timing closure becomes more challenging, and power optimization strategies must be revisited.

## Verification Implications

New process nodes introduce new failure modes. Verification teams must update their fault models and ensure that their test plans cover the new failure mechanisms.

## Conclusion

Understanding process technology changes is essential for verification engineers. The constraints introduced at N3E require updates to both design methodology and verification strategy.'
    ),
    (
        'The UVM Skills Gap: What Industry Needs vs. What Universities Teach',
        'uvm-training-industry-gap-analysis',
        'Ananya Sharma',
        'Interconnect Verification Engineer',
        'Ananya specializes in die-to-die interconnect verification and advanced packaging technologies.',
        'Training',
        ARRAY['UVM', 'Training', 'Skills Gap', 'Hiring'],
        'published',
        '2026-02-07',
        '6 min read',
        'A survey of 200+ verification engineers reveals a consistent gap between university curricula and industry expectations. We break down the top missing skills and how structured training closes them.',
        '## Introduction

A survey of 200+ verification engineers at leading semiconductor companies reveals a consistent gap between what universities teach and what industry needs.

## The Top Missing Skills

The most commonly cited missing skills are: UVM methodology (not just syntax), constrained-random verification, functional coverage modeling, and debug methodology.

## Why the Gap Exists

University courses focus on HDL syntax and basic simulation. Industry requires a deep understanding of verification methodology, which takes years of project experience to develop.

## How Structured Training Closes the Gap

Structured training programs that combine methodology instruction with hands-on project work can significantly accelerate the development of industry-ready verification engineers.

## Conclusion

The UVM skills gap is real and growing. Structured training programs that focus on methodology, not just syntax, are the most effective way to close it.'
    ),
    (
        'Time-Sensitive Networking (TSN) for Automotive Ethernet: Verification Essentials',
        'ethernet-tsn-automotive-verification',
        'Priya Menon',
        'Automotive Safety Specialist',
        'Priya has led ASIL-B and ASIL-D verification projects for automotive SoC teams across Europe and India.',
        'Automotive',
        ARRAY['TSN', 'Automotive Ethernet', 'IEEE 802.1', 'ADAS'],
        'published',
        '2026-01-30',
        '8 min read',
        'IEEE 802.1 TSN standards are becoming mandatory in ADAS and zonal E/E architectures. Verifying credit-based shaping, time-aware scheduling, and frame preemption requires protocol-aware testbenches.',
        '## Introduction

Time-Sensitive Networking (TSN) is a set of IEEE 802.1 standards that add deterministic behavior to standard Ethernet, making it suitable for automotive applications.

## Key TSN Standards

The most important TSN standards for automotive are: 802.1Qbv (time-aware shaping), 802.1Qbu (frame preemption), 802.1AS (timing and synchronization), and 802.1Qcc (stream reservation).

## Verification Challenges

TSN verification requires protocol-aware testbenches that can generate and check time-stamped frames, verify scheduling behavior, and test error recovery.

## Building a TSN Testbench

A complete TSN testbench includes a TSN VIP, a timing model, and test scenarios that exercise all scheduling algorithms and error conditions.

## Conclusion

TSN verification is a specialized discipline that requires expertise in both Ethernet protocols and automotive system requirements. Protocol-aware testbenches are essential.'
    ),
    (
        'OpenTitan Silicon Root of Trust: Open-Source Hardware Security Verification',
        'open-titan-silicon-root-of-trust-verification',
        'Arjun Nair',
        'Senior Verification Engineer',
        'Arjun has 10+ years of experience in functional verification, specializing in UVM methodology and complex SoC testbench architecture.',
        'Methodology',
        ARRAY['OpenTitan', 'Root of Trust', 'Security', 'Open Source'],
        'published',
        '2026-01-22',
        '8 min read',
        'OpenTitan is the world''s first open-source silicon root of trust. Its verification infrastructure — built on UVM and formal methods — offers a blueprint for secure hardware development that any team can adopt.',
        '## Introduction

OpenTitan is the world''s first open-source silicon root of trust, developed by lowRISC and a consortium of industry partners. Its open verification infrastructure offers valuable lessons for any security-conscious hardware team.

## OpenTitan Architecture

OpenTitan includes a RISC-V processor core, cryptographic accelerators, key management hardware, and a secure boot ROM. Each component has its own verification plan.

## Verification Infrastructure

OpenTitan uses a combination of UVM testbenches, formal verification, and software-driven tests. The verification infrastructure is fully open-source and available on GitHub.

## Lessons for Industry

The OpenTitan project demonstrates that open-source hardware verification is viable and can produce high-quality results. The methodology and infrastructure can be adapted for proprietary designs.

## Conclusion

OpenTitan offers a blueprint for secure hardware development that any team can learn from. The open-source verification infrastructure is particularly valuable for teams building their first security-critical design.'
    ),
    (
        'DDR5 Memory Controller Verification: PHY Calibration, RAS, and Error Injection',
        'ddr5-memory-controller-verification-phy',
        'Suresh Babu',
        'Process Technology Analyst',
        'Suresh tracks semiconductor process technology developments and their impact on design and verification.',
        'Memory',
        ARRAY['DDR5', 'Memory Controller', 'PHY', 'RAS'],
        'published',
        '2026-01-15',
        '9 min read',
        'DDR5 doubles the data rate of DDR4 and adds on-die ECC, decision feedback equalization, and new RAS features. Verifying the full controller-PHY stack demands a multi-layer testbench approach.',
        '## Introduction

DDR5 doubles the data rate of DDR4 and introduces significant new features including on-die ECC, decision feedback equalization (DFE), and enhanced RAS capabilities.

## PHY Calibration Verification

DDR5 PHY calibration is more complex than DDR4. Verifying the calibration state machine, DFE adaptation, and ZQ calibration requires a combination of simulation and emulation.

## On-Die ECC

DDR5 includes on-die ECC that corrects single-bit errors within each burst. Verifying on-die ECC requires fault injection at the DRAM die level.

## RAS Features

DDR5 introduces new RAS features including post-package repair (PPR), per-DRAM addressability (PDA), and enhanced error logging. Each feature requires dedicated verification.

## Conclusion

DDR5 verification is a multi-layer effort that requires expertise in memory protocols, PHY design, and reliability engineering. A structured testbench approach is essential for achieving sign-off confidence.'
    )
    ON CONFLICT (slug) DO NOTHING;
END $$;
