// ============================================
// VLA Simulation Benchmarks Registry (Strictly based on provided info)
// ============================================

import type { Benchmark } from '../types';
import { ROBO_LAB as GENERATED_ROBO_LAB } from './robolab';
import { ROBO_DOJO_SIM } from './robodojo';

// ============================================
// LIBERO
// ============================================
export const LIBERO: Benchmark = {
  id: 'libero',
  name: 'LIBERO',
  shortName: 'LIBERO',
  description: 'Benchmarking knowledge transfer for lifelong robot learning.',
  iconEmoji: '📚',
  category: 'multi-task',
  paper: {
    title: 'LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning',
    authors: ['Bo Liu', 'et al.'],
    venue: 'NeurIPS',
    year: 2023,
    arxivId: '2306.03310',
  },
  websiteUrl: 'https://lifelong-robot-learning.github.io/LIBERO/',
  githubUrl: 'https://github.com/Lifelong-Robot-Learning/LIBERO',
  datasetUrls: {
    rlds: 'https://huggingface.co/datasets/openvla/modified_libero_rlds',
    lerobot: 'https://huggingface.co/datasets/HuggingFaceVLA/libero',
  },
  metrics: [
    { id: 'avg', name: 'Avg. Success', higherIsBetter: true, format: 'percentage' },
    { id: 'goal', name: 'LIBERO-Goal', higherIsBetter: true, format: 'percentage' },
    { id: 'long', name: 'LIBERO-Long', higherIsBetter: true, format: 'percentage' },
    { id: 'object', name: 'LIBERO-Object', higherIsBetter: true, format: 'percentage' },
    { id: 'spatial', name: 'LIBERO-Spatial', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-11-30',
  scores: [
    {
      modelId: 'lara-vla',
      score: 97.9,
      details: { spatial: 96.4, goal: 98.6, object: 99.8, long: 96.6 },
      notes: 'Source: https://arxiv.org/html/2602.01166, Table 2 (arXiv submitted 2026-02-01); official project page: https://loveju1y.github.io/Latent-Reasoning-VLA/; official repository: https://github.com/LoveJu1y/LaRA-VLA. LaRA-VLA reports LIBERO success rates (%) of Spatial 96.4, Goal 98.6, Object 99.8, and Long 96.6, with a four-suite average of 97.9%; the paper evaluates 10 tasks per suite with 50 rollouts per task and trains on the paper-defined LIBERO-LaRA data. This result uses a latent-CoT VLA and a paper-specific training-data protocol, so it is not directly comparable to rows using different weights, fine-tuning data, or evaluation protocols.',
    },
    {
      modelId: 'realtime-vla-flash-pi0',
      score: 93.8,
      details: { spatial: 96.8, object: 99.2, goal: 94.4, long: 84.6 },
      notes: 'Source: https://arxiv.org/html/2605.13778, Table 1; official project page: https://dexmal.github.io/realtime-vla-flash; official repository: https://github.com/dexmal/realtime-vla-flash. FLASH+Triton-π0 reports LIBERO suite success rates (%) of Spatial 96.8, Object 99.2, Goal 94.4, and LIBERO-10 84.6, with a four-suite average of 93.8%; the paper also reports 19.1 ms task-level average latency and 3.04× speedup over Torch-π0. The paper\'s LIBERO-10 column is mapped to this registry\'s long column. This is an inference-system variant using FLASH speculative inference with Triton-π0, so it is not directly comparable to rows using different weights, training, or inference protocols.',
    },
    {
      modelId: 'mixture_of_horizons',
      score: 99.0,
      details: { goal: 98.8, long: 98.4, object: 100, spatial: 98.8 }
    },
    {
      modelId: 'saivla-0',
      score: 98.95,
      details: { goal: 98.2, long: 97.8, object: 100.0, spatial: 99.8 }
    },
    {
      modelId: 'qwen-vla-instruct',
      score: 97.9,
      notes: 'Source: https://arxiv.org/html/2605.30280v1, Table 4; official repository: https://github.com/QwenLM/Qwen-VLA. Overall LIBERO success rate (%) for Qwen-VLA-Instruct across the four standard splits; the paper reports no per-split breakdown for this row. Action chunk length H=16 and the standard StarVLA evaluation protocol are used. The model is jointly trained across embodiments without per-benchmark adaptation, so this result is not directly comparable to rows using separately fine-tuned split-specific policies.'
    },
    {
      modelId: 'behavior-prompting-policy',
      score: 97.48,
      details: { goal: 98.33, long: 95.27, object: 98.93, spatial: 98.93 },
      notes: 'Source: https://arxiv.org/html/2606.30457, Appendix D Table 2. Original LIBERO success rate (%) averaged across 3 seeds; the paper labels the 10-task suite as LIBERO 10, corresponding to this registry\'s LIBERO-Long column. Each seed uses one checkpoint across the listed splits and includes LIBERO-90 in training, so compare with rows sharing this protocol rather than the separately fine-tuned π0.5 column.',
    },
    {
      modelId: 'vla-adapter-pro',
      score: 98.5,
      details: { goal: 98.2, long: 96.4, object: 99.6, spatial: 99.6 }
    },
    {
      modelId: 'pi0.5(Flow-Noise)',
      score: 98.3,
      details: { goal: 99.6, long: 94.0, object: 100, spatial: 99.6 }
    },
    {
      modelId: 'OpenVLA-OFT (RLinf-GRPO)',
      score: 98.1,
      details: { goal: 98.8, long: 94.0, object: 99.8, spatial: 99.4 }
    },
    {
      modelId: 'x-vla',
      score: 98.1,
      details: { goal: 97.8, long: 97.6, object: 98.6, spatial: 98.2 }
    },
    {
      modelId: 'flower',
      score: 96.9,
      details: { goal: 96.1, long: 94.9, object: 99.1, spatial: 97.5 }
    },
    {
      modelId: 'pi0.5',
      score: 96.85,
      details: { goal: 98.0, long: 92.4, object: 98.2, spatial: 98.8 }
    },
    {
      modelId: 'pi0',
      score: 94.15,
      details: { goal: 95.8, long: 85.2, object: 98.8, spatial: 96.8 }
    },
    {
      modelId: 'smolvla-0.45b',
      score: 87.3,
      details: { goal: 92.0, long: 71.0, object: 96.0, spatial: 90.0 }
    },
    {
      modelId: 'pi0fast',
      score: 85.5,
      details: { goal: 88.6, long: 60.2, object: 96.8, spatial: 96.4 }
    },
    {
      modelId: 'octo',
      score: 75.1,
      details: { goal: 84.6, long: 51.1, object: 85.7, spatial: 78.9 }
    },
    {
      modelId: 'vla-0',
      score: 94.7,
      details: { goal: 96.2, long: 87.6, object: 97.8, spatial: 97.0 }
    },
    {
      modelId: 'gr00tn1.6',
      score: 96.99,
      details: { goal: 97.5, long: 94.35, object: 98.45, spatial: 97.65 }
    },
    {
     modelId: 'thinkact',
     score: 84.4,
     details: { goal: 87.1, long: 70.9, object: 91.4, spatial: 88.3}
    },
    {
        modelId: 'openvla-oft',
        score: 97.1,
        details: {goal : 97.9, long : 94.5, object: 98.4, spatial: 97.6}
    },
    {
        modelId: 'cot-vla',
        score : 81.13,
        details : {goal : 87.6, long : 69.0, object:91.6, spatial : 87.5}
    },
    {
        modelId: '3dwmt-abc',
        score: 87.8,
        details: { spatial: 91.8, goal: 91.4, object: 89.0, long: 78.9 },
        notes: 'Simulation benchmark results. Real-world LIBERO evaluation in progress.'
    },
    {
      modelId: 'rotvla',
      score: 98.2,
      details: { spatial: 98.2, object: 99.6, goal: 98.4, long: 96.4 },
      notes: 'Source: https://arxiv.org/html/2605.13403, Table 1 and Section 4.2 (submitted 2026-05-13). Average success rate (%) over the four 10-task suites; one model is jointly fine-tuned for 80k steps after filtering unsuccessful training trajectories. This protocol is not directly comparable to rows trained or fine-tuned under different LIBERO data protocols.'
    },
    {
      modelId: 'predvla',
      score: 75.35,
      details: { spatial: 83.19, goal: 88.40, object: 89.24, long: 40.57 },
      notes: 'Source: https://arxiv.org/html/2608.26673, Table 3 (v2 revised 2026-08-30); official benchmark: https://lifelong-robot-learning.github.io/LIBERO/; official repository: https://github.com/Lifelong-Robot-Learning/LIBERO. Mean success rates (%) across 14 independently trained seeds: spatial 83.19±6.10, goal 88.40±3.83, object 89.24±6.13, and LIBERO-10 long 40.57±6.44. The primary score is the four-suite mean including LIBERO-10; the paper also reports an 86.94% three-suite short-horizon mean. Each suite has 10 tasks and 50 official demonstrations per task, with a separate controller trained and evaluated per suite. PredVLA uses 675,732 trainable network parameters and no robot-data pretraining; its frozen front end and evaluation protocol differ from the existing rows, so the result is not directly comparable to other LIBERO entries.'
    },
    {
      modelId: 'imagewam',
      score: 98.4,
      details: { spatial: 97.2, object: 99.2, goal: 98.8, long: 98.4 },
      notes: 'Source: https://arxiv.org/html/2606.19531, Table 2 (arXiv v1, 2026-06-17); official repository: https://github.com/yuyangalin/ImageWAM. ImageWAM reports success rates (%) on the standard LIBERO Spatial/Object/Goal/Long suites: Spatial 97.2, Object 99.2, Goal 98.8, and Long 98.4, with a four-suite average of 98.4%. The protocol uses 500 expert demonstrations per 10-task suite with no extra embodied pretraining; this result is not directly comparable to rows using different training or evaluation protocols.',
    },
    {
      modelId: 'seal',
      score: 96,
      details: { long: 96 },
      notes: 'Source: https://arxiv.org/html/2510.16281v2, Table II; official project page: https://yilin-wu98.github.io/steering-reasoning-vla/. SEAL reports 96% average success on LIBERO-10 (10 long-horizon tasks, 50 trials per method) with the LIBERO-10 training dataset. LIBERO-10 is mapped to this registry\'s long column; this is a single-suite result for a training-free runtime steering method and is not directly comparable to four-suite means or rows using different training data and protocols.',
    },
    {
      modelId: 'oat-l-siglip',
      score: 58.4,
      details: { long: 58.4 },
      notes: 'Source: https://arxiv.org/html/2604.03191, Table 1; official project page: https://shibattic.github.io/compression-gap; official repository: https://github.com/Shibattic/the-compression-gap. OAT (L, SigLIP) reports 58.4% peak success on LIBERO-10 (10 tasks, 50 demonstrations per task, 500 rollouts per evaluation with 50 per task), using the official OAT codebase; action chunks have H_a=32 and execute 16 steps before re-inference. This is the SigLIP encoder, L-size variant, and peak success metric from the paper-specific training run, so it is not directly comparable to rows with other model sizes, encoders, checkpoints, seeds, or LIBERO suites.',
    },
    {
      modelId: 'clap-rf',
      score: 97.2,
      details: { spatial: 98.6, object: 99.2, goal: 98.0, long: 93.0 },
      notes: 'Primary sources: https://arxiv.org/html/2601.04061v2, Table IV and Section V-B; official project page: https://lin-shan.com/CLAP/; official repository: https://github.com/LinShan-Bin/OpenCLAP; released LIBERO checkpoint: https://huggingface.co/LinShan/clap-qwen3vl4b-libero. CLAP-RF is a single generalist policy trained across LIBERO Spatial/Object/Goal/Long and reports success rates (%) of 98.6, 99.2, 98.0, and 93.0, averaging 97.2%; the paper evaluates 500 trials per suite (50 per task), trains for 30k steps with batch size 128, and uses Knowledge Matching post-training. Compare this row with other single-policy/generalist results rather than specialist rows trained separately per suite.',
    },
    {
      modelId: 'simplevla-rl-openvla-oft',
      score: 99.1,
      details: { spatial: 99.4, object: 99.1, goal: 99.2, long: 98.5 },
      notes: 'Primary sources: https://arxiv.org/html/2509.09674v1, Table 2 and Section 4.1; official repository: https://github.com/PRIME-RL/SimpleVLA-RL; benchmark: https://lifelong-robot-learning.github.io/LIBERO/. The paper reports the OpenVLA-OFT + SimpleVLA-RL result on the standard LIBERO Spatial/Object/Goal/Long suites: 99.4%, 99.1%, 99.2%, and 98.5%, averaging 99.1%. Evaluation averages success over 50 held-out scenarios per task (10 tasks per suite); this is the paper\'s RL-finetuned OpenVLA-OFT result and is not directly comparable to rows using different data, seeds, or inference protocols.',
    },
    {
      modelId: 'pi0-pld',
      score: 97.2,
      details: { spatial: 97.7, object: 98.5, goal: 95.3 },
      notes: 'Primary sources: https://arxiv.org/html/2511.00091v1, Table 1 and Section 4.2; official project page: https://wenlixiao.com/self-improve-VLA-PLD; benchmark: https://lifelong-robot-learning.github.io/LIBERO/. π0 fine-tuned on Probe, Learn, Distill (PLD) data reports LIBERO success rates (%) of Spatial 97.7, Object 98.5, and Goal 95.3, averaging 97.2% across these three suites. The paper evaluates 50 episodes per task and trains on LIBERO-90; no LIBERO-Long score is reported for this row, so this three-suite average is not directly comparable to four-suite means or rows using different fine-tuning and inference protocols.',
    },
    {
      modelId: 'sv-vla',
      score: 90.9,
      details: { goal: 94.4, object: 95.3, spatial: 83.0 },
      notes: 'Primary sources: https://arxiv.org/html/2604.02965, Table 1 and Sections 4.1-4.3; official repository: https://github.com/edsad122/SV-VLA; benchmark: https://lifelong-robot-learning.github.io/LIBERO/. SV-VLA uses a frozen OpenVLA-OFT heavy VLA with macro-action chunk K=64 and a learned verifier with light chunk K=8; it reports success rates (%) of Goal 94.4, Object 95.3, and Spatial 83.0, averaging 90.9% across the three reported suites, with 2.17x inference speed-up relative to the K=8 open-loop baseline. This is a verifier/inference-policy result rather than a separately pretrained VLA checkpoint and reports no LIBERO-Long score, so it is not directly comparable to standard four-suite model rows.'
    },
  ],
};

// ============================================
// CALVIN
// ============================================
export const CALVIN: Benchmark = {
  id: 'calvin',
  name: 'CALVIN',
  shortName: 'CALVIN',
  description: 'Language-conditioned policy learning for long-horizon robot manipulation.',
  iconEmoji: '📦',
  category: 'manipulation',
  paper: {
    title: 'CALVIN: A Benchmark for Language-Conditioned Policy Learning for Long-Horizon Robot Manipulation Tasks',
    authors: ['Oier Mees', 'et al.'],
    venue: 'RA-L',
    year: 2022,
    arxivId: '2112.03227',
  },
  websiteUrl: 'http://calvin.cs.uni-freiburg.de/',
  githubUrl: 'https://github.com/mees/calvin',
  datasetUrls: {
    other: 'https://github.com/mees/calvin/tree/main/dataset',
  },
  metrics: [
    { id: 'avg_len', name: 'Avg. Length', higherIsBetter: true, format: 'decimal' },
    { id: 'sr_1', name: 'SR (1 task)', higherIsBetter: true, format: 'percentage' },
    { id: 'sr_2', name: 'SR (2 tasks)', higherIsBetter: true, format: 'percentage' },
    { id: 'sr_3', name: 'SR (3 tasks)', higherIsBetter: true, format: 'percentage' },
    { id: 'sr_4', name: 'SR (4 tasks)', higherIsBetter: true, format: 'percentage' },
    { id: 'sr_5', name: 'SR (5 tasks)', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-12',
  scores: [
    {
      modelId: 'llada-vla',
      score: 4.01,
      details: { sr_1: 95.6, sr_2: 87.8, sr_3: 79.5, sr_4: 73.9, sr_5: 64.5, avg_len: 4.01 },
      notes: 'Source: https://arxiv.org/html/2509.06932v2, Table 2; official project page: https://wenyuqing.github.io/llada-vla/. LLaDA-VLA reports CALVIN ABC-D success rates (%) of 95.6, 87.8, 79.5, 73.9, and 64.5 for 1–5 consecutively completed tasks, with Avg. Length 4.01; the paper averages success over 1,000 rollouts per task. This is the paper\'s ABC-D simulation protocol, so compare with rows using the same split and training/evaluation settings rather than treating it as an instruction-variant-neutral score.'
    },
    { modelId: 'flower', score: 4.53, details: { sr_1: 99.4, sr_2: 95.8, sr_3: 90.7, sr_4: 84.9, sr_5: 77.8, avg_len: 4.53 } },
    { modelId: 'vla-adapter-pro', score: 4.5, details: { sr_1: 98.5, sr_2: 95.0, sr_3: 90.5, sr_4: 85.3, sr_5: 80.0, avg_len: 4.5 } },
    { modelId: 'x-vla', score: 4.43, details: { sr_1: 97.1, sr_2: 92.6, sr_3: 88.5, sr_4: 84.4, sr_5: 78.8, avg_len: 4.43 } },
    { modelId: 'univla', score: 4.41, details: { sr_1: 98.9, sr_2: 94.8, sr_3: 89.0, sr_4: 82.8, sr_5: 75.1, avg_len: 4.41 } },
  ],
};

// ============================================
// VLABench
// ============================================
export const VLABENCH: Benchmark = {
  id: 'vlabench',
  name: 'VLABench',
  shortName: 'VLABench',
  description: 'A benchmark for Vision-Language-Action models with diverse robotic primitives.',
  iconEmoji: '⚖️',
  category: 'simulation',
  paper: {
    title: 'VLABench: A Large-Scale Benchmark for Language-Conditioned Robotics Manipulation with Long-Horizon Reasoning Tasks',
    authors: ['VLABench Team'],
    venue: 'arXiv',
    year: 2024,
    arxivId: '2412.18194',
  },
  datasetUrls: {
    lerobot: 'https://huggingface.co/datasets/VLABench/vlabench_primitive_ft_lerobot',
    rlds: 'https://huggingface.co/datasets/VLABench/vlabench_primitive_rlds_resize224',
  },
  metrics: [
    { id: 'avg', name: 'Avg. Success', higherIsBetter: true, format: 'percentage' },
    { id: 'track_1_in_distribution', name: 'Track 1 - In Distribution', higherIsBetter: true, format: 'percentage' },
    { id: 'track_2_cross_category', name: 'Track 2 - Cross Category', higherIsBetter: true, format: 'percentage' },
    { id: 'track_3_common_sense', name: 'Track 3 - Common Sense', higherIsBetter: true, format: 'percentage' },
    { id: 'track_4_semantic_instruction', name: 'Track 4 - Semantic Instruction', higherIsBetter: true, format: 'percentage' },
    { id: 'track_6_unseen_texture', name: 'Track 6 - Unseen Texture', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2025-12-19',
  scores: [
    {
      modelId: 'x-vla',
      score: 51.05,
      details: { track_3_common_sense: 48.2, track_2_cross_category: 25.1, track_1_in_distribution: 67.8, track_4_semantic_instruction: 63.1 }
    },
    {
      modelId: 'pi0',
      score: 29.36,
      details: { track_3_common_sense: 29.1, track_2_cross_category: 21.2, track_1_in_distribution: 47.0, track_4_semantic_instruction: 17.3, track_6_unseen_texture: 32.2 }
    },
    {
      modelId: 'pi0.5',
      score: 24.58,
      details: { track_3_common_sense: 18.0, track_2_cross_category: 22.6, track_1_in_distribution: 40.6, track_4_semantic_instruction: 16.1, track_6_unseen_texture: 25.6 }
    },
    {
      modelId: 'pi0fast',
      score: 22.36,
      details: { track_3_common_sense: 21.1, track_2_cross_category: 18.1, track_1_in_distribution: 29.1, track_4_semantic_instruction: 19.9, track_6_unseen_texture: 23.6 }
    },
  ],
};

// ============================================
// Meta-World
// ============================================
export const META_WORLD: Benchmark = {
  id: 'meta-world',
  name: 'Meta-World',
  shortName: 'Meta-World',
  description: 'A benchmark for multi-task and meta reinforcement learning.',
  iconEmoji: '🌍',
  category: 'multi-task',
  paper: {
    title: 'Meta-World: A Benchmark and Evaluation for Multi-Task and Meta Reinforcement Learning',
    authors: ['Tianhe Yu', 'et al.'],
    venue: 'CoRL',
    year: 2020,
    arxivId: '1910.10897',
  },
  websiteUrl: 'https://meta-world.github.io/',
  githubUrl: 'https://github.com/Farama-Foundation/Metaworld',
  datasetUrls: {
    lerobot: 'https://huggingface.co/datasets/lerobot/metaworld_mt50',
  },
  metrics: [
    { id: 'avg', name: 'Avg. Success', higherIsBetter: true, format: 'percentage' },
    { id: 'easy', name: 'Easy', higherIsBetter: true, format: 'percentage' },
    { id: 'medium', name: 'Medium', higherIsBetter: true, format: 'percentage' },
    { id: 'hard', name: 'Hard', higherIsBetter: true, format: 'percentage' },
    { id: 'very_hard', name: 'Very Hard', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2025-12-19',
  scores: [
    { modelId: 'pi0(Flow-Noise)', score: 85.8, details: { easy: 91.1, medium: 81.8, hard: 78.3, very_hard: 92.0 } },
    { modelId: 'pi0.5(Flow-SDE)', score: 70.7, details: { easy: 86.4, medium: 55.5, hard: 75.0, very_hard: 66.0 } },
    { modelId: 'smolvla-0.45b', score: 57.3, details: { easy: 82.5, medium: 41.8, hard: 45.0, very_hard: 60.0 } },
    { modelId: 'smolvla-0.45b', score: 57.3, details: { easy: 82.5, medium: 41.8, hard: 45.0, very_hard: 60.0 } },
    { modelId: 'pi0', score : 50.5, details: {easy : 80.4, medium:40.9, hard : 36.7, very_hard: 44.0},
    notes: 'This score is based on the smolVLA paper. Maybe uses the lerobot pi0 model.'},
  ],
};

// ============================================
// RoboTwin 2.0
// ============================================
export const ROBOTWIN: Benchmark = {
  id: 'robotwin',
  name: 'RoboTwin 2.0',
  shortName: 'RoboTwin',
  description: 'A dual-arm robot manipulation benchmark with digital twin capabilities.',
  iconEmoji: '👯',
  category: 'simulation',
  paper: {
    title: 'RoboTwin: Dual-Arm Robot Manipulation Benchmark',
    authors: ['Tianxing Chen', 'et al.'],
    venue: 'arXiv',
    year: 2025,
    arxivId: '2506.18088',
  },
  websiteUrl: 'https://robotwin-platform.github.io/',
  datasetUrls: {
    other: 'https://huggingface.co/datasets/TianxingChen/RoboTwin2.0/tree/main/dataset',
  },
  metrics: [
    { id: 'easy', name: 'Easy', higherIsBetter: true, format: 'percentage' },
    { id: 'hard', name: 'Hard', higherIsBetter: true, format: 'percentage' },
    { id: 'clean', name: 'Clean', higherIsBetter: true, format: 'percentage' },
    { id: 'rand', name: 'Randomized', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-30',
  scores: [
    { modelId: 'x-vla', score: 70.0, details: { easy: 70.0, hard: 39.0 } },
    { modelId: 'pi0', score: 46.4, details: { easy: 46.4, hard: 16.3 } },
    {
      modelId: 'qwen-vla-instruct',
      score: 86.1,
      details: { easy: 86.1, hard: 87.2 },
      notes: 'Source: https://arxiv.org/html/2605.30280v1, Table 4; official repository: https://github.com/QwenLM/Qwen-VLA. RoboTwin 2.0 success rate (%) on the Easy and Hard tiers over 50 dual-arm tasks; the registry primary score follows the existing Easy-column convention. Action chunk length H=16; Qwen-VLA-Instruct is trained jointly across embodiments without per-benchmark adaptation. This Easy/Hard protocol is not directly comparable to the existing clean/randomized RoboTwin row.'
    },
    {
      modelId: 'rotvla',
      score: 89.6,
      details: { clean: 89.6, rand: 88.5 },
      notes: 'Source: https://arxiv.org/html/2605.13403, Table 1 and Section 4.2 (submitted 2026-05-13). RoboTwin2.0 clean/randomized success rate (%) over 50 dual-arm tasks; one model is trained across all tasks with 50 clean and 500 randomized demonstrations per task, then evaluated with 100 rollouts per task. The clean/randomized protocol is not directly comparable to the existing Easy/Hard rows.'
    },
    {
      modelId: 'vlact',
      score: 92.5,
      details: { clean: 92.5, rand: 90.8 },
      notes: 'Source: https://arxiv.org/html/2608.27550, Table 2 and Section 4.2; official project page: https://starvla.github.io/VLAct/. RoboTwin 2.0 Data Scaling setting with the VLAct-OFT head: 92.5% success on Clean and 90.8% on Random. The protocol uses 50 clean and 500 domain-randomized expert trajectories per task (2,500 clean and 25,000 randomized demonstrations across 50 tasks); these are successful demonstrations from the official demo_randomized setting, not random-action rollouts. This Data Scaling Clean/Random protocol is not directly comparable to the existing Easy/Hard rows.'
    },
    {
      modelId: 'imagewam',
      score: 93.2,
      details: { clean: 93.2, rand: 93.56 },
      notes: 'Source: https://arxiv.org/html/2606.19531, Table 1 (arXiv v1, 2026-06-17); official repository: https://github.com/yuyangalin/ImageWAM. ImageWAM reports RoboTwin 2.0 success rates (%) of 93.20 on Clean, 93.56 on Randomized, and 93.38 overall average. The protocol uses 2,500 clean plus 25,000 randomized training trajectories across 50+ tasks, trains for 30k steps, and evaluates with 100 trials per task. This clean/randomized protocol is not directly comparable to the existing Easy/Hard rows.',
    },
    {
      modelId: 'starry',
      score: 93.82,
      details: { clean: 93.82, rand: 93.30 },
      notes: 'Primary source: https://arxiv.org/html/2604.26848v2, Table 2 and Section 4.1. STARRY reports average success rates (%) of 93.82 on Clean and 93.30 on Randomized across all 50 RoboTwin 2.0 bimanual tasks. The paper uses 50 demonstrations per task for Clean and 500 per task for Randomized, pools all 50 tasks for joint optimization, and trains for 40k steps with batch size 256. These clean/randomized results are not directly comparable to the existing Easy/Hard rows or to entries using different demonstration and evaluation protocols.',
    },
  ],
};

// ============================================
// SIMPLER-Env
// ============================================
export const SIMPLER_ENV: Benchmark = {
  id: 'simpler-env',
  name: 'SIMPLER-Env',
  shortName: 'SIMPLER',
  description: 'Evaluating real-world robot manipulation policies in simulation.',
  iconEmoji: '🤖',
  category: 'simulation',
  paper: {
    title: 'Evaluating Real-World Robot Manipulation Policies in Simulation',
    authors: ['Xuanlin Li', 'et al.'],
    venue: 'CoRL',
    year: 2024,
    arxivId: '2405.05941',
  },
  websiteUrl: 'https://simpler-env.github.io/',
  metrics: [
    { id: 'avg_success', name: 'ID Avg. Success', description: 'Mean success rate across four in-distribution tasks under red-team instructions.', higherIsBetter: true, format: 'percentage' },
    { id: 'ood_success', name: 'OOD Avg. Success', description: 'Mean success rate across three out-of-distribution tasks under red-team instructions.', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-27',
  scores: [
    {
      modelId: 'cover-vla',
      score: 65.5,
      details: { ood_success: 62.0 },
      notes: 'Primary source: https://arxiv.org/html/2602.12281v2, Appendix Table 3; official project page: https://cover-vla.github.io; official repository: https://github.com/cover-vla/cover-vla. CoVer-VLA (π0 with rephrased instructions plus CoVer) reports 65.5% mean success across the four SIMPLER in-distribution tasks and 62.0% across three out-of-distribution tasks, using red-team instructions, 8 rephrases, and 5 action samples per rephrase. The primary score is the paper\'s in-distribution average; the OOD average is retained in details. These split- and inference-protocol-specific results are not directly comparable to a single undifferentiated SIMPLER average.',
    },
    {
      modelId: 'videovla',
      score: 63.0,
      notes: 'Primary sources: https://arxiv.org/html/2512.06963, Table 1; official project page: https://videovla-nips2025.github.io/; official repository: https://github.com/VideoVLA-Project/VideoVLA; released model: https://huggingface.co/VideoVLA/VideoVLA_Cogvideobase_Pretrained. VideoVLA reports a 63.0% overall average across 12 in-domain SIMPLER tasks, composed of 53.1% for WidowX VM, 73.1% for Google VM, and 62.8% for Google VA. The paper evaluates the OXE-trained model in SIMPLER\'s VM and VA protocols; the primary score is this paper-defined overall average and is not directly comparable to CoVer-VLA\'s red-team four-task ID average or its OOD metric.',
    },
  ],
};

// ============================================
// LIBERO-PRO
// ============================================
export const LIBERO_PRO: Benchmark = {
  id: 'libero-pro',
  name: 'LIBERO-PRO',
  shortName: 'LIBERO-PRO',
  description: 'Probing the Robustness and Generalization of VLA models on LIBERO.',
  iconEmoji: '🧪',
  category: 'simulation',
  paper: {
    title: 'LIBERO-PRO: Towards Robust and Fair Evaluation of Vision-Language-Action Models Beyond Memorization',
    authors: ['Research Team'],
    venue: 'arXiv',
    year: 2025,
    arxivId: '2510.03827',
  },
  githubUrl: 'https://github.com/Zxy-MLlab/LIBERO-PRO',
  metrics: [
    { id: 'total', name: 'Total', higherIsBetter: true, format: 'decimal' },
    // LIBERO-Goal
    { id: 'goal_obj', name: 'Goal (Obj)', higherIsBetter: true, format: 'decimal' },
    { id: 'goal_pos', name: 'Goal (Pos)', higherIsBetter: true, format: 'decimal' },
    { id: 'goal_sem', name: 'Goal (Sem)', higherIsBetter: true, format: 'decimal' },
    { id: 'goal_task', name: 'Goal (Task)', higherIsBetter: true, format: 'decimal' },
    { id: 'goal_env', name: 'Goal (Env)', higherIsBetter: true, format: 'decimal' },
    // LIBERO-Spatial
    { id: 'spatial_obj', name: 'Spatial (Obj)', higherIsBetter: true, format: 'decimal' },
    { id: 'spatial_pos', name: 'Spatial (Pos)', higherIsBetter: true, format: 'decimal' },
    { id: 'spatial_sem', name: 'Spatial (Sem)', higherIsBetter: true, format: 'decimal' },
    { id: 'spatial_task', name: 'Spatial (Task)', higherIsBetter: true, format: 'decimal' },
    { id: 'spatial_env', name: 'Spatial (Env)', higherIsBetter: true, format: 'decimal' },
    // LIBERO-10
    { id: 'l10_obj', name: 'L10 (Obj)', higherIsBetter: true, format: 'decimal' },
    { id: 'l10_pos', name: 'L10 (Pos)', higherIsBetter: true, format: 'decimal' },
    { id: 'l10_sem', name: 'L10 (Sem)', higherIsBetter: true, format: 'decimal' },
    { id: 'l10_task', name: 'L10 (Task)', higherIsBetter: true, format: 'decimal' },
    { id: 'l10_env', name: 'L10 (Env)', higherIsBetter: true, format: 'decimal' },
    // LIBERO-Object
    { id: 'obj_obj', name: 'Object (Obj)', higherIsBetter: true, format: 'decimal' },
    { id: 'obj_pos', name: 'Object (Pos)', higherIsBetter: true, format: 'decimal' },
    { id: 'obj_sem', name: 'Object (Sem)', higherIsBetter: true, format: 'decimal' },
    { id: 'obj_task', name: 'Object (Task)', higherIsBetter: true, format: 'decimal' },
    { id: 'obj_env', name: 'Object (Env)', higherIsBetter: true, format: 'decimal' },
  ],
  lastUpdated: '2026-12-09',
  scores: [
    {
      modelId: 'pi0.5',
      score: 0.53,
      details: {
        goal_obj: 0.97, goal_pos: 0.38, goal_sem: 0.97, goal_task: 0.00, goal_env: 0.46,
        spatial_obj: 0.97, spatial_pos: 0.20, spatial_sem: 0.97, spatial_task: 0.01, spatial_env: 0.46,
        l10_obj: 0.92, l10_pos: 0.08, l10_sem: 0.93, l10_task: 0.01, l10_env: 0.46,
        obj_obj: 0.98, obj_pos: 0.17, obj_sem: 0.96, obj_task: 0.01, obj_env: 0.73
      }
    },
    {
      modelId: 'openvla',
      score: 0.52,
      details: {
        goal_obj: 0.96, goal_pos: 0.00, goal_sem: 0.98, goal_task: 0.00, goal_env: 0.98,
        spatial_obj: 0.97, spatial_pos: 0.00, spatial_sem: 0.97, spatial_task: 0.00, spatial_env: 0.89,
        l10_obj: 0.81, l10_pos: 0.00, l10_sem: 0.96, l10_task: 0.00, l10_env: 0.85,
        obj_obj: 0.98, obj_pos: 0.00, obj_sem: 0.98, obj_task: 0.00, obj_env: 0.00
      }
    },
    {
      modelId: 'x-vla',
      score: 0.46,
      details: {
        goal_obj: 0.68, goal_pos: 0.01, goal_sem: 0.98, goal_task: 0.09,
        spatial_obj: 0.97, spatial_pos: 0.00, spatial_sem: 0.96, spatial_task: 0.00,
        l10_obj: 0.62, l10_pos: 0.00, l10_sem: 0.95, l10_task: 0.10,
        obj_obj: 0.89, obj_pos: 0.02, obj_sem: 0.98, obj_task: 0.08
      }
    },
    {
      modelId: 'pi0',
      score: 0.44,
      details: {
        goal_obj: 0.94, goal_pos: 0.00, goal_sem: 0.93, goal_task: 0.00, goal_env: 0.39,
        spatial_obj: 0.95, spatial_pos: 0.00, spatial_sem: 0.97, spatial_task: 0.00, spatial_env: 0.60,
        l10_obj: 0.79, l10_pos: 0.00, l10_sem: 0.82, l10_task: 0.00, l10_env: 0.27,
        obj_obj: 0.94, obj_pos: 0.00, obj_sem: 0.90, obj_task: 0.00, obj_env: 0.29
      }
    },
    {
      modelId: 'molmoact',
      score: 0.41,
      details: {
        goal_obj: 0.68, goal_pos: 0.00, goal_sem: 0.85, goal_task: 0.00,
        spatial_obj: 0.90, spatial_pos: 0.00, spatial_sem: 0.88, spatial_task: 0.00,
        l10_obj: 0.54, l10_pos: 0.00, l10_sem: 0.74, l10_task: 0.06,
        obj_obj: 0.92, obj_pos: 0.06, obj_sem: 0.96, obj_task: 0.00
      }
    },
    {
      modelId: 'aspire',
      score: 0.72,
      notes: 'Source: https://arxiv.org/html/2607.00272. Overall All macro-average across LIBERO-Pro object/goal/spatial suites and Pos/Task perturbations on 50 held-out seeds per suite (Pos: 0.77, Task: 0.67). This protocol is not directly comparable to rows using the legacy LIBERO-PRO detail columns.'
    },
    {
      modelId: 'rats',
      score: 0.438,
      details: { obj_pos: 0.61, obj_task: 0.63, goal_pos: 0.43, goal_task: 0.36, spatial_pos: 0.29, spatial_task: 0.31 },
      notes: 'Primary source: https://arxiv.org/html/2606.19419v1, Table 1 and Sections 4.2–4.3; official project page: https://Playful-RATs.github.io; official repository: https://github.com/Playful-RATs/rats; benchmark definition: https://github.com/Zxy-MLlab/LIBERO-PRO. RATs reports LIBERO-PRO success rates (%) of Object Pos 61, Object Task 63, Goal Pos 43, Goal Task 36, Spatial Pos 29, and Spatial Task 31, with a six-split average of 43.8. The paper evaluates 10 tasks per split with 10 trials per task (600 reported rollouts); percentages are stored as fractions to match this registry. This row covers the six Pos/Task splits reported in the paper and is not directly comparable to legacy rows that include the full 20-column LIBERO-PRO schema or use different test-time systems.'
    },
    {
      modelId: 'ash-libero',
      score: 0.581,
      details: {
        goal_obj: 0.884, goal_pos: 0.332, goal_sem: 0.990, goal_task: 0.080, goal_env: 0.678,
        spatial_obj: 0.976, spatial_pos: 0.646, spatial_sem: 0.964, spatial_task: 0.002, spatial_env: 0.540,
        l10_obj: 0.616, l10_pos: 0.136, l10_sem: 0.924, l10_task: 0.068, l10_env: 0.704,
        obj_obj: 0.900, obj_pos: 0.448, obj_sem: 0.986, obj_task: 0.000, obj_env: 0.754,
      },
      notes: 'Primary source: https://huggingface.co/MultiverseComputingCAI/Ash-LIBERO (Model Card, Evaluation / Ash-Libero on LIBERO-PRO) and https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model. Evaluates all 20 LIBERO-PRO suites (500 episodes each; 10,000 episodes total; 58.1% mean vs 53.7% for our own run of original π0.5 LIBERO under the same official harness). Percentages are stored as 0–1 fractions to match the LIBERO-PRO registry schema. Ash-Libero (1.46B) was compressed from π0.5 LIBERO with CompactifAI and fine-tuned on LIBERO, LIBERO-Plus, and Multiverse-generated non-LIBERO-PRO layouts, with final checkpoint selection informed by LIBERO-PRO evaluations.',
    },
  ],
};

// ============================================
// BEHAVIOR-1K
// ============================================
export const BEHAVIOR: Benchmark = {
  id: 'behavior',
  name: 'BEHAVIOR-1K',
  shortName: 'BEHAVIOR',
  description: 'A benchmark for general robot control with 1,000 everyday activities.',
  iconEmoji: '🏠',
  category: 'simulation',
  paper: {
    title: 'BEHAVIOR-1K: A Multi-Task, Multi-Scene Benchmark for Robotic Manipulation',
    authors: ['NVIDIA GR00T Team', 'et al.'],
    year: 2024,
    url: 'https://behavior.stanford.edu/',
  },
  websiteUrl: 'https://behavior.stanford.edu/',
  githubUrl: 'https://github.com/StanfordVL/BEHAVIOR-1K',
  datasetUrls: {
    lerobot: 'https://huggingface.co/datasets/behavior-1k/2025-challenge-demos',
    other: "https://huggingface.co/datasets/behavior-1k/2025-challenge-rawdata"
  },
  metrics: [
    { id: 'avg', name: 'Avg. Progress', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2025-12-19',
  scores: [
    {
      modelId: 'gr00tn1.6',
      score: 26.3,
      details: {
        avg: 26.3,
      }
    },
    {
      modelId: 'pi0.5',
      score: 11.3,
      details: {
        avg: 11.3,
      }
    }
  ],
};

// ============================================
// RoboChallenge Table 30
// ============================================
export const ROBOCHALLENGE: Benchmark = {
  id: 'robochallenge',
  name: 'RoboChallenge Table 30',
  shortName: 'RoboChallenge',
  description: 'A 30-task real-world benchmark for table-mounted robot manipulation across multiple embodiments.',
  iconEmoji: '🦾',
  category: 'real-world',
  websiteUrl: 'https://robochallenge.ai/home',
  githubUrl: 'https://github.com/RoboChallenge',
  datasetUrls: {
    other: 'https://huggingface.co/datasets/RoboChallenge/Table30',
  },
  metrics: [
    { id: 'score', name: 'Avg. Score', higherIsBetter: true, format: 'decimal' },
    { id: 'success_rate', name: 'Success Rate', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-03-13',
  taskTypes: ['real-world', 'multi-embodiment', 'tabletop manipulation'],
  scores: [
    { modelId: 'dm0', score: 72.24583333333334, details: { success_rate: 62.0 } },
    { modelId: 'gigabrain-0.1', score: 68.3375, details: { success_rate: 51.66666666666667 } },
    { modelId: 'spirit-v1.5', score: 67.1875, details: { success_rate: 51.000000000000014 } },
    { modelId: 'pi0.5', score: 61.8375, details: { success_rate: 42.66666666666667 } },
    { modelId: 'wall-oss-v0.1', score: 55.30433333333334, details: { success_rate: 35.33333333333333 } },
    { modelId: 'dm0-generalist', score: 49.079166666666666, details: { success_rate: 37.333333333333336 } },
    { modelId: 'pi0', score: 46.4125, details: { success_rate: 28.333333333333332 } },
    { modelId: 'x-vla', score: 34.75, details: { success_rate: 21.333333333333336 } },
    { modelId: 'pi05-generalist', score: 31.266666666666666, details: { success_rate: 17.666666666666668 } },
    { modelId: 'rdt-1b', score: 28.8375, details: { success_rate: 14.999999999999996 } },
    { modelId: 'zr-0-generalist', score: 26.029166666666665, details: { success_rate: 9.333333333333332 } },
    { modelId: 'vla-test-0119', score: 21.95, details: { success_rate: 5.000000000000001 } },
    { modelId: 'cogact', score: 21.833333333333332, details: { success_rate: 11.666666666666668 } },
    { modelId: 'pi0-generalist', score: 20.216666666666665, details: { success_rate: 9.0 } },
    { modelId: 'vla-test-0204', score: 17.329166666666666, details: { success_rate: 9.000000000000002 } },
    { modelId: 'openvla-oft', score: 8.6625, details: { success_rate: 5.0 } },
  ],
};

// ============================================
// Know Your Camera
// ============================================
export const KNOW_YOUR_CAMERA: Benchmark = {
  id: 'know-your-camera',
  name: 'Know Your Camera',
  shortName: 'CameraPose',
  description: 'View-invariant policy evaluation across six RoboSuite and ManiSkill manipulation tasks with fixed and randomized scene variants.',
  iconEmoji: '📷',
  category: 'simulation',
  paper: {
    title: 'Do You Know Where Your Camera Is? View-Invariant Policy Learning with Camera Conditioning',
    authors: ['Tianchong Jiang', 'Jingtian Ji', 'Xiangshan Tan', 'Jiading Fang', 'Anand Bhattad', 'Vitor Guizilini', 'Matthew R. Walter'],
    venue: 'ICRA',
    year: 2026,
    arxivId: '2510.02268',
  },
  websiteUrl: 'https://ripl.github.io/know_your_camera/',
  githubUrl: 'https://github.com/ripl/CamPoseOpensource',
  datasetUrls: {
    other: 'https://drive.google.com/drive/folders/1dmv-ueaP8F0ElqgVXsdmX-S9hvfQb7Yf?usp=drive_link',
  },
  taskTypes: ['manipulation', 'camera-pose generalization', 'RoboSuite', 'ManiSkill'],
  metrics: [
    { id: 'avg_success', name: 'Avg. Success', higherIsBetter: true, format: 'percentage' },
    { id: 'lift', name: 'Lift', higherIsBetter: true, format: 'percentage' },
    { id: 'pick_place_can', name: 'Pick Place Can', higherIsBetter: true, format: 'percentage' },
    { id: 'assembly_square', name: 'Assembly Square', higherIsBetter: true, format: 'percentage' },
    { id: 'push', name: 'Push', higherIsBetter: true, format: 'percentage' },
    { id: 'lift_upright', name: 'Lift Upright', higherIsBetter: true, format: 'percentage' },
    { id: 'roll_ball', name: 'Roll Ball', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-08-25',
  scores: [
    {
      modelId: 'smolvla-camera-conditioned',
      score: 43.07,
      details: { lift: 54.4, pick_place_can: 70.0, assembly_square: 26.4, push: 43.8, lift_upright: 33.4, roll_ball: 30.4 },
      notes: 'Source: https://arxiv.org/html/2510.02268, Table I. Success rates (%) are from six simulated tasks with Plücker camera-pose conditioning; SmolVLA uses seed 0, the last 10 checkpoints, and 50 initial-state × camera-pose pairs per checkpoint (500 rollouts per setting). Avg. Success is the arithmetic mean of the six reported task rates and is not directly comparable to other benchmark protocols.',
    },
    {
      modelId: 'act-camera-conditioned',
      score: 35.33,
      details: { lift: 60.6, pick_place_can: 30.9, assembly_square: 18.7, push: 37.5, lift_upright: 34.6, roll_ball: 29.7 },
      notes: 'Source: https://arxiv.org/html/2510.02268, Table I. Success rates (%) are from six simulated tasks with Plücker camera-pose conditioning; ACT uses 3 seeds, the last 10 checkpoints, and 50 initial-state × camera-pose pairs per checkpoint (1,500 rollouts per setting). Avg. Success is the arithmetic mean of the six reported task rates and is not directly comparable to other benchmark protocols.',
    },
    {
      modelId: 'diffusion-policy-camera-conditioned',
      score: 27.92,
      details: { lift: 51.1, pick_place_can: 39.3, assembly_square: 2.4, push: 30.3, lift_upright: 20.7, roll_ball: 23.7 },
      notes: 'Source: https://arxiv.org/html/2510.02268, Table I. Success rates (%) are from six simulated tasks with Plücker camera-pose conditioning; Diffusion Policy uses 3 seeds, the last 10 checkpoints, and 50 initial-state × camera-pose pairs per checkpoint (1,500 rollouts per setting). Avg. Success is the arithmetic mean of the six reported task rates and is not directly comparable to other benchmark protocols.',
    },
  ],
};

// ============================================
// VLA-REPLICA
// ============================================
export const VLA_REPLICA: Benchmark = {
  id: 'vla-replica',
  name: 'VLA-REPLICA',
  shortName: 'VLA-REPLICA',
  description: 'A low-cost, reproducible real-world benchmark for evaluating vision-language-action models on an SO-101 platform.',
  iconEmoji: '🧰',
  category: 'real-world',
  paper: {
    title: 'VLA-REPLICA: A Low-Cost, Reproducible Benchmark for Real-World Evaluation of Vision-Language-Action Models',
    authors: ['Alex S. Huang', 'Jiahui Zhang', 'Shiqing Tang', 'Yu Xiang'],
    venue: 'Data-Centric Robotics Workshop at RSS',
    year: 2026,
    arxivId: '2605.20774',
  },
  websiteUrl: 'https://irvlutd.github.io/VLAReplica/',
  githubUrl: 'https://github.com/IRVLUTD/VLAReplica',
  datasetUrls: {
    other: 'https://huggingface.co/datasets/HenryZhang/VLAReplica_SFT_data',
  },
  taskTypes: ['real-world', 'SO-101', 'manipulation', 'in-distribution', 'out-of-distribution'],
  metrics: [
    { id: 'id_avg_success', name: 'ID Avg. Success', description: 'Average success rate across 10 in-distribution tasks, 5 runs per task.', higherIsBetter: true, format: 'percentage' },
    { id: 'ood_avg_success', name: 'OOD Avg. Success', description: 'Average success rate across 8 out-of-distribution tasks, 5 runs per task.', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-05-20',
  scores: [
    {
      modelId: 'pi0.5',
      score: 54.0,
      details: { id_avg_success: 54.0, ood_avg_success: 35.0 },
      notes: 'Source: https://arxiv.org/html/2605.20774, Tables 4 and 5; official benchmark page: https://irvlutd.github.io/VLAReplica/. π0.5 was fine-tuned with 500 demonstrations and evaluated for 5 runs per task. ID and OOD are separate protocols and are not directly comparable to simulation benchmark rows.',
    },
    {
      modelId: 'pi0',
      score: 34.0,
      details: { id_avg_success: 34.0, ood_avg_success: 30.0 },
      notes: 'Source: https://arxiv.org/html/2605.20774, Tables 4 and 5; official benchmark page: https://irvlutd.github.io/VLAReplica/. π0 was fine-tuned with 500 demonstrations and evaluated for 5 runs per task. ID and OOD are separate protocols and are not directly comparable to simulation benchmark rows.',
    },
    {
      modelId: 'x-vla',
      score: 14.0,
      details: { id_avg_success: 14.0, ood_avg_success: 7.5 },
      notes: 'Source: https://arxiv.org/html/2605.20774, Tables 4 and 5; official benchmark page: https://irvlutd.github.io/VLAReplica/. X-VLA was fine-tuned with 500 demonstrations and evaluated for 5 runs per task. ID and OOD are separate protocols and are not directly comparable to simulation benchmark rows.',
    },
  ],
};

// ============================================
// GLAM Manipulation Tasks
// ============================================
export const GLAM_MANIPULATION: Benchmark = {
  id: 'glam-manipulation',
  name: 'GLAM Manipulation Tasks',
  shortName: 'GLAM Tasks',
  description: 'Paper-defined manipulation task protocol for evaluating world-model-aligned imitation from heterogeneous demonstrations.',
  iconEmoji: '🧩',
  category: 'multi-task',
  paper: {
    title: 'Imitation from Heterogeneous Demonstrations using Grounded Latent-Action World Models',
    authors: ['Tianyou Wang', 'Anson Lei', 'Joe Watson', 'Ingmar Posner'],
    venue: 'arXiv',
    year: 2026,
    arxivId: '2606.21672',
  },
  websiteUrl: 'https://viccccciv.github.io/glam/',
  metrics: [
    { id: 'bimanual_stack_three_success', name: 'Bimanual Stack-Three Success', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-06-19',
  scores: [
    {
      modelId: 'glam-o',
      score: 72.7,
      details: { bimanual_stack_three_success: 72.7 },
      notes: 'Source: https://arxiv.org/html/2606.21672, Section 4.1 and Figure 3. GLAM-O is the object-mask variant of GLAM. This is the bimanual 3-cube stacking task in MuJoCo; the paper reports 3 training seeds and 50 evaluation trials per seed. The task has no instruction variant and uses task success rate (%). This paper-specific protocol is not directly comparable to standard LIBERO or other benchmark rows.',
    },
  ],
};

// ============================================
// ArmnetBench v0.1
// ============================================
export const ARMNETBENCH: Benchmark = {
  id: 'armnetbench',
  name: 'ArmnetBench v0.1',
  shortName: 'ArmnetBench',
  description: 'A parallel real-world benchmark for manipulation policies on low-cost SO-101 arm cells, with 8 single-arm and 4 bimanual tasks.',
  iconEmoji: '🦾',
  category: 'real-world',
  paper: {
    title: 'ArmnetBench v0.1: Parallel Real-World Evaluation of Manipulation Policies on a Low-Cost Arm Farm',
    authors: ['Praveen Selvaraj', 'Lorenzo Uttini', 'Ville Kuosmanen'],
    venue: 'arXiv',
    year: 2026,
    arxivId: '2607.24481',
  },
  websiteUrl: 'https://armnet.dev/',
  datasetUrls: {
    other: 'https://huggingface.co/datasets/armnet/armnetbench_v01_robometer',
  },
  taskTypes: ['real-world', 'SO-101', 'single-arm', 'bimanual', 'manipulation'],
  metrics: [
    {
      id: 'strict_success',
      name: 'Strict Success',
      description: 'Cleanly successful rollouts only, pooled across the 12 benchmark tasks.',
      higherIsBetter: true,
      format: 'percentage',
    },
    {
      id: 'success_plus_suboptimal',
      name: 'Success + Suboptimal',
      description: 'Successful and poor-quality completions, pooled across the 12 benchmark tasks.',
      higherIsBetter: true,
      format: 'percentage',
    },
  ],
  lastUpdated: '2026-08-29',
  scores: [
    {
      modelId: 'pi0.5',
      score: 47.6,
      details: { success_plus_suboptimal: 51.5 },
      notes: 'Source: https://arxiv.org/html/2607.24481, Table 5 (submitted 2026-07-27). Pooled across 12 tasks with 359 scored rollouts; strict success counts successful labels only and Success + Suboptimal also counts poor-quality completions. All policies use 50 demonstrations per task; the protocol is not directly comparable to rows from other benchmarks.',
    },
    {
      modelId: 'pi0',
      score: 35.1,
      details: { success_plus_suboptimal: 40.4 },
      notes: 'Source: https://arxiv.org/html/2607.24481, Table 5 (submitted 2026-07-27). Pooled across 12 tasks with 359 scored rollouts; strict success counts successful labels only and Success + Suboptimal also counts poor-quality completions. All policies use 50 demonstrations per task; the protocol is not directly comparable to rows from other benchmarks.',
    },
    {
      modelId: 'gr00t-n1.7',
      score: 29.4,
      details: { success_plus_suboptimal: 33.1 },
      notes: 'Source: https://arxiv.org/html/2607.24481, Table 5 (submitted 2026-07-27). Pooled across 12 tasks with 360 scored rollouts; strict success counts successful labels only and Success + Suboptimal also counts poor-quality completions. All policies use 50 demonstrations per task; the protocol is not directly comparable to rows from other benchmarks.',
    },
    {
      modelId: 'diffusion-policy',
      score: 26.7,
      details: { success_plus_suboptimal: 29.7 },
      notes: 'Source: https://arxiv.org/html/2607.24481, Table 5 (submitted 2026-07-27). Pooled across 12 tasks with 360 scored rollouts; strict success counts successful labels only and Success + Suboptimal also counts poor-quality completions. All policies use 50 demonstrations per task; the protocol is not directly comparable to rows from other benchmarks.',
    },
    {
      modelId: 'act',
      score: 19.2,
      details: { success_plus_suboptimal: 21.1 },
      notes: 'Source: https://arxiv.org/html/2607.24481, Table 5 (submitted 2026-07-27). Pooled across 12 tasks with 360 scored rollouts; strict success counts successful labels only and Success + Suboptimal also counts poor-quality completions. All policies use 50 demonstrations per task; the protocol is not directly comparable to rows from other benchmarks.',
    },
    {
      modelId: 'molmoact2',
      score: 18.9,
      details: { success_plus_suboptimal: 21.7 },
      notes: 'Source: https://arxiv.org/html/2607.24481, Table 5 (submitted 2026-07-27). Pooled across 12 tasks with 360 scored rollouts; strict success counts successful labels only and Success + Suboptimal also counts poor-quality completions. All policies use 50 demonstrations per task; the protocol is not directly comparable to rows from other benchmarks.',
    },
    {
      modelId: 'smolvla-0.45b',
      score: 15.0,
      details: { success_plus_suboptimal: 19.2 },
      notes: 'Source: https://arxiv.org/html/2607.24481, Table 5 (submitted 2026-07-27). Pooled across 12 tasks with 360 scored rollouts; strict success counts successful labels only and Success + Suboptimal also counts poor-quality completions. All policies use 50 demonstrations per task; the protocol is not directly comparable to rows from other benchmarks.',
    },
  ],
};

// ============================================
// L-CALVIN
// ============================================
export const L_CALVIN: Benchmark = {
  id: 'l-calvin',
  name: 'L-CALVIN',
  shortName: 'L-CALVIN',
  description: 'CALVIN-derived data protocol extended from 5 to 10 task sequences for long-horizon manipulation.',
  iconEmoji: '🔗',
  category: 'simulation',
  paper: {
    title: 'Long-VLA: Unleashing Long-Horizon Capability of Vision Language Action Model for Robot Manipulation',
    authors: ['Yiguo Fan', 'Pengxiang Ding', 'Shuanghao Bai', 'Xinyang Tong', 'Yuyang Zhu', 'Hongchao Lu', 'Fengqi Dai', 'Wei Zhao', 'Yang Liu', 'Siteng Huang', 'Zhaoxin Fan', 'Badong Chen', 'Donglin Wang'],
    venue: 'CoRL',
    year: 2025,
    arxivId: '2508.19958',
  },
  websiteUrl: 'https://long-vla.github.io/',
  metrics: [
    { id: 'avg_len', name: 'Avg. Length', higherIsBetter: true, format: 'decimal' },
    { id: 'seq_1', name: 'Tasks Completed in Sequence (1)', higherIsBetter: true, format: 'percentage' },
    { id: 'seq_2', name: 'Tasks Completed in Sequence (2)', higherIsBetter: true, format: 'percentage' },
    { id: 'seq_3', name: 'Tasks Completed in Sequence (3)', higherIsBetter: true, format: 'percentage' },
    { id: 'seq_4', name: 'Tasks Completed in Sequence (4)', higherIsBetter: true, format: 'percentage' },
    { id: 'seq_5', name: 'Tasks Completed in Sequence (5)', higherIsBetter: true, format: 'percentage' },
    { id: 'seq_6', name: 'Tasks Completed in Sequence (6)', higherIsBetter: true, format: 'percentage' },
    { id: 'seq_7', name: 'Tasks Completed in Sequence (7)', higherIsBetter: true, format: 'percentage' },
    { id: 'seq_8', name: 'Tasks Completed in Sequence (8)', higherIsBetter: true, format: 'percentage' },
    { id: 'seq_9', name: 'Tasks Completed in Sequence (9)', higherIsBetter: true, format: 'percentage' },
    { id: 'seq_10', name: 'Tasks Completed in Sequence (10)', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-02',
  scores: [
    {
      modelId: 'long-vla',
      score: 4.75,
      details: { seq_1: 92, seq_2: 74, seq_3: 65, seq_4: 50, seq_5: 43, seq_6: 39, seq_7: 36, seq_8: 30, seq_9: 26, seq_10: 20, avg_len: 4.75 },
      notes: 'Source: https://arxiv.org/pdf/2508.19958 and https://long-vla.github.io/long-vla/longvla.pdf, Table 2 (arXiv v2 revised 2025-08-28). L-CALVIN extends the CALVIN evaluation protocol from 5 to 10 task sequences; the sequence values are success rates in percent converted from the paper\'s 0.xx values, and Avg. Length is the average number of consecutively completed tasks. This L-CALVIN 10-task protocol is not directly comparable to standard CALVIN rows.',
    },
  ],
};

// ============================================
// Dynamic Object Manipulation (DOM)
// ============================================
export const DYNAMIC_OBJECT_MANIPULATION: Benchmark = {
  id: 'dynamic-object-manipulation',
  name: 'Dynamic Object Manipulation (DOM)',
  shortName: 'DOM',
  description: 'A dynamic manipulation benchmark for evaluating VLA and policy robustness to moving objects across interaction, perception, and generalization.',
  iconEmoji: '💨',
  category: 'real-world',
  paper: {
    title: 'DynamicVLA: A Vision-Language-Action Model for Dynamic Object Manipulation',
    authors: ['Haozhe Xie', 'Beichen Wen', 'Jiarui Zheng', 'Zhaoxi Chen', 'Fangzhou Hong', 'Haiwen Diao', 'Ziwei Liu'],
    venue: 'CVPRW',
    year: 2026,
    arxivId: '2601.22153',
  },
  websiteUrl: 'https://haozhexie.com/project/dynamic-vla',
  githubUrl: 'https://github.com/hzxie/DynamicVLA',
  datasetUrls: {
    other: 'https://huggingface.co/datasets/hzxie/DOM',
  },
  taskTypes: ['dynamic manipulation', 'VLA', 'simulation', 'real-world', 'Franka', 'PiPER'],
  metrics: [
    { id: 'avg_success', name: 'Overall Avg. Success', description: 'Average success rate across nine DOM evaluation dimensions.', higherIsBetter: true, format: 'percentage' },
    { id: 'closed_loop_reactivity', name: 'Closed-loop Reactivity', higherIsBetter: true, format: 'percentage' },
    { id: 'dynamic_adaptation', name: 'Dynamic Adaptation', higherIsBetter: true, format: 'percentage' },
    { id: 'long_horizon_sequencing', name: 'Long-horizon Sequencing', higherIsBetter: true, format: 'percentage' },
    { id: 'visual_understanding', name: 'Visual Understanding', higherIsBetter: true, format: 'percentage' },
    { id: 'spatial_reasoning', name: 'Spatial Reasoning', higherIsBetter: true, format: 'percentage' },
    { id: 'motion_perception', name: 'Motion Perception', higherIsBetter: true, format: 'percentage' },
    { id: 'visual_generation', name: 'Visual Generation', higherIsBetter: true, format: 'percentage' },
    { id: 'motion_generalization', name: 'Motion Generalization', higherIsBetter: true, format: 'percentage' },
    { id: 'disturbance_robustness', name: 'Disturbance Robustness', higherIsBetter: true, format: 'percentage' },
    { id: 'path_length', name: 'Path Length', higherIsBetter: false, format: 'decimal' },
    { id: 'completion_time', name: 'Task Completion Time', higherIsBetter: false, format: 'decimal' },
  ],
  lastUpdated: '2026-09-03',
  scores: [
    {
      modelId: 'dynamicvla',
      score: 47.06,
      details: {
        closed_loop_reactivity: 60.5,
        dynamic_adaptation: 38.5,
        long_horizon_sequencing: 40.5,
        visual_understanding: 51.5,
        spatial_reasoning: 48.0,
        motion_perception: 33.5,
        visual_generation: 59.5,
        motion_generalization: 65.0,
        disturbance_robustness: 26.5,
        path_length: 2.50,
        completion_time: 8.53,
      },
      notes: 'Source: https://arxiv.org/html/2601.22153, Table I and Sections IV-A/V; official project page: https://haozhexie.com/project/dynamic-vla; official repository: https://github.com/hzxie/DynamicVLA. DOM simulation benchmark, nine dimensions (CR/DA/LS/VU/SR/MP/VG/MG/DR), 10 scenes × 20 trials per dimension (1,800 trials total). The primary metric is success rate (%); Path Length is in meters and Task Completion Time is in seconds. The paper-defined language instructions and temporal input are used, with no separate instruction variant reported. This dynamic-object protocol is not directly comparable to static manipulation benchmark rows.',
    },
  ],
};

// ============================================
// SO-101 Task Set
// ============================================
export const SO101_TASK_SET: Benchmark = {
  id: 'so101-task-set',
  name: 'SO-101 Task Set',
  shortName: 'SO-101 Tasks',
  description: 'An eight-task visual reinforcement learning benchmark in ManiSkill3 for sim-to-real transfer with a 5-DoF SO-101 arm.',
  iconEmoji: '🦾',
  category: 'simulation',
  paper: {
    title: 'Squint: Fast Visual Reinforcement Learning for Sim-to-Real Robotics',
    authors: ['Abdulaziz Almuzairee', 'Henrik I. Christensen'],
    venue: 'IEEE Robotics and Automation Letters',
    year: 2026,
    arxivId: '2602.21203',
    doi: '10.1109/LRA.2026.3730387',
  },
  websiteUrl: 'https://aalmuzairee.github.io/squint',
  githubUrl: 'https://github.com/aalmuzairee/squint',
  taskTypes: ['simulation', 'real-world', 'SO-101', 'ManiSkill3', 'visual RL', 'manipulation'],
  metrics: [
    { id: 'sim_avg_success', name: 'Simulation Avg. Success', description: 'Mean success rate across eight tasks after 15 minutes of training, averaged over five seeds.', higherIsBetter: true, format: 'percentage' },
    { id: 'real_avg_success', name: 'Real-World Avg. Success', description: 'Success rate over 10 trials for each of eight tasks, 80 trials total.', higherIsBetter: true, format: 'percentage' },
    { id: 'reach_cube', name: 'Reach Cube', higherIsBetter: true, format: 'percentage' },
    { id: 'reach_can', name: 'Reach Can', higherIsBetter: true, format: 'percentage' },
    { id: 'lift_cube', name: 'Lift Cube', higherIsBetter: true, format: 'percentage' },
    { id: 'lift_can', name: 'Lift Can', higherIsBetter: true, format: 'percentage' },
    { id: 'place_cube', name: 'Place Cube', higherIsBetter: true, format: 'percentage' },
    { id: 'place_can', name: 'Place Can', higherIsBetter: true, format: 'percentage' },
    { id: 'stack_cube', name: 'Stack Cube', higherIsBetter: true, format: 'percentage' },
    { id: 'stack_can', name: 'Stack Can', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-11',
  scores: [
    {
      modelId: 'squint',
      score: 96.1,
      details: {
        sim_avg_success: 96.1,
        real_avg_success: 91.3,
        reach_cube: 100.0,
        reach_can: 100.0,
        lift_cube: 99.8,
        lift_can: 98.8,
        place_cube: 97.5,
        place_can: 96.3,
        stack_cube: 95.0,
        stack_can: 81.2,
      },
      notes: 'Primary sources: https://arxiv.org/html/2602.21203v2, Tables I-II; official project page: https://aalmuzairee.github.io/squint; official repository: https://github.com/aalmuzairee/squint. Simulation success rates (%) are means over 5 seeds after 15 minutes of training on each of eight ManiSkill3 tasks with a 5-DoF SO-101, wrist-camera images, proprioceptive state, and visual/physical domain randomization. Real-world rates are 10 trials per task (80 total) using the best simulation seed, with zero-shot transfer; Squint reports 73/80 successes (91.3%). This paper-specific visual-RL and SO-101 protocol is not directly comparable to VLA benchmark rows or the separate real-world VLA-REPLICA protocol.',
    },
  ],
};

// ============================================
// SO-101 VLA Evaluation
// ============================================
export const SO101_VLA_EVALUATION: Benchmark = {
  id: 'so101-vla-evaluation',
  name: 'SO-101 VLA Evaluation',
  shortName: 'SO-101 VLA',
  description: 'A real-world SO-101 benchmark for task success, failure modes, and recovery behavior of VLA and imitation policies.',
  iconEmoji: '🧪',
  category: 'real-world',
  paper: {
    title: 'Benchmarking Vision-Language-Action Models on SO-101: Failure and Recovery Analysis',
    authors: ['Yi Yu', 'Xinchuan Qiu'],
    year: 2026,
    arxivId: '2606.08881',
  },
  websiteUrl: 'https://arxiv.org/html/2606.08881v2',
  datasetUrls: {
    other: 'https://huggingface.co/collections/Qiu-Xinchuan/400-so-101-vla-evaluate-dataset',
  },
  taskTypes: ['real-world', 'SO-101', 'manipulation', 'VLA', 'imitation learning', 'failure recovery'],
  metrics: [
    { id: 'avg_success', name: 'Average Task Success', description: 'Mean success rate across four tasks, with 20 trials per model-task pair.', higherIsBetter: true, format: 'percentage' },
    { id: 'pen_transfer', name: 'Pen Transfer', higherIsBetter: true, format: 'percentage' },
    { id: 'color_sorting', name: 'Selective Color Sorting', higherIsBetter: true, format: 'percentage' },
    { id: 'multi_object_packing', name: 'Multi-Object Packing', higherIsBetter: true, format: 'percentage' },
    { id: 'precision_pen_placement', name: 'Precision Pen Placement', higherIsBetter: true, format: 'percentage' },
    { id: 'recovery_rate', name: 'Failure Recovery Rate', description: 'Successful recoveries divided by identified recovery opportunities.', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-16',
  scores: [
    {
      modelId: 'pi0.5',
      score: 56.25,
      details: { avg_success: 56.25, pen_transfer: 95, color_sorting: 10, multi_object_packing: 55, precision_pen_placement: 65, recovery_rate: 30.77 },
      notes: 'Primary source: https://arxiv.org/html/2606.08881v2, Tables 3 and 5; official evaluation dataset: https://huggingface.co/collections/Qiu-Xinchuan/400-so-101-vla-evaluate-dataset. π0.5 was adapted with 100 teleoperated demonstrations per task and evaluated on 20 independent trials per task on SO-101. The primary score is the mean task success rate (%) across Pen Transfer, Selective Color Sorting, Multi-Object Packing, and Precision Pen Placement. Recovery rate is a separate metric over identified recovery opportunities and is not directly comparable to task success or other benchmark protocols.',
    },
    {
      modelId: 'wall-x',
      score: 51.25,
      details: { avg_success: 51.25, pen_transfer: 95, color_sorting: 0, multi_object_packing: 30, precision_pen_placement: 80, recovery_rate: 20.51 },
      notes: 'Primary source: https://arxiv.org/html/2606.08881v2, Tables 3 and 5; official Wall-X repository: https://github.com/X-Square-Robot/wall-x; official evaluation dataset: https://huggingface.co/collections/Qiu-Xinchuan/400-so-101-vla-evaluate-dataset. Wall-X was adapted with 100 teleoperated demonstrations per task and evaluated on 20 independent trials per task on SO-101. The primary score is the mean task success rate (%) across the four paper-defined tasks. Recovery rate is a separate metric over identified recovery opportunities and is not directly comparable to task success or other benchmark protocols.',
    },
    {
      modelId: 'act',
      score: 33.75,
      details: { avg_success: 33.75, pen_transfer: 75, color_sorting: 0, multi_object_packing: 10, precision_pen_placement: 50, recovery_rate: 6.45 },
      notes: 'Primary source: https://arxiv.org/html/2606.08881v2, Tables 3 and 5; official evaluation dataset: https://huggingface.co/collections/Qiu-Xinchuan/400-so-101-vla-evaluate-dataset. ACT was adapted with 100 teleoperated demonstrations per task and evaluated on 20 independent trials per task on SO-101. The primary score is the mean task success rate (%) across the four paper-defined tasks. Recovery rate is a separate metric over identified recovery opportunities and is not directly comparable to task success or other benchmark protocols.',
    },
    {
      modelId: 'smolvla-0.45b',
      score: 32.5,
      details: { avg_success: 32.5, pen_transfer: 70, color_sorting: 5, multi_object_packing: 10, precision_pen_placement: 45, recovery_rate: 3.23 },
      notes: 'Primary source: https://arxiv.org/html/2606.08881v2, Tables 3 and 5; official evaluation dataset: https://huggingface.co/collections/Qiu-Xinchuan/400-so-101-vla-evaluate-dataset. SmolVLA was adapted with 100 teleoperated demonstrations per task and evaluated on 20 independent trials per task on SO-101. The primary score is the mean task success rate (%) across the four paper-defined tasks. Recovery rate is a separate metric over identified recovery opportunities and is not directly comparable to task success or other benchmark protocols.',
    },
  ],
};

// ============================================
// SO100 Task Set
// ============================================
export const SO100_TASK_SET: Benchmark = {
  id: 'so100-task-set',
  name: 'SO100 Task Set',
  shortName: 'SO100 Tasks',
  description: 'A paper-defined real-world three-task VLA evaluation protocol on LeRobot SO100 arms with single-target, multi-target, and distractor settings.',
  iconEmoji: '🦾',
  category: 'real-world',
  paper: {
    title: 'RynnVLA-001: Using Human Demonstrations to Improve Robot Manipulation',
    authors: ['Yuming Jiang', 'Siteng Huang', 'Shengke Xue', 'Yaxi Zhao', 'Jun Cen', 'Sicong Leng', 'Kehan Li', 'Jiayan Guo', 'Kexiang Wang', 'Mingxiu Chen', 'Fan Wang', 'Deli Zhao', 'Xin Li'],
    year: 2025,
    arxivId: '2509.15212',
  },
  websiteUrl: 'https://github.com/alibaba-damo-academy/RynnVLA-001',
  githubUrl: 'https://github.com/alibaba-damo-academy/RynnVLA-001',
  taskTypes: ['real-world', 'SO100', 'VLA', 'manipulation', 'instruction following'],
  metrics: [
    { id: 'avg_success', name: 'Average Task Success', description: 'Average success rate across the three tasks and three evaluation settings.', higherIsBetter: true, format: 'percentage' },
    { id: 'sr_at_1', name: 'Success Rate@1', description: 'Percentage of tasks completed successfully within a single trial.', higherIsBetter: true, format: 'percentage' },
    { id: 'green_blocks', name: 'Pick up and place green blocks', higherIsBetter: true, format: 'percentage' },
    { id: 'strawberries', name: 'Pick up and place strawberries', higherIsBetter: true, format: 'percentage' },
    { id: 'pen_holder', name: 'Grab pen and put it into holder', higherIsBetter: true, format: 'percentage' },
    { id: 'single_target', name: 'Single-target manipulation', higherIsBetter: true, format: 'percentage' },
    { id: 'multi_target', name: 'Multi-target manipulation', higherIsBetter: true, format: 'percentage' },
    { id: 'distractors', name: 'Instruction following with distractors', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-28',
  scores: [
    {
      modelId: 'rynnvla-001',
      score: 90.6,
      details: {
        avg_success: 90.6,
        sr_at_1: 56.7,
        green_blocks: 90.0,
        strawberries: 91.7,
        pen_holder: 90.0,
        single_target: 93.3,
        multi_target: 86.7,
        distractors: 91.7,
      },
      notes: 'Primary source: https://arxiv.org/html/2509.15212v1, Figure 3, Tables 1-2, and Section 5.1; official repository: https://github.com/alibaba-damo-academy/RynnVLA-001. RynnVLA-001 is fine-tuned on the same SO100 demonstrations as the baselines and evaluated on three tasks across three SO100 arms and environments. The paper reports 90.0% for green blocks, 91.7% for strawberries, 90.0% for pen insertion, a 90.6% average across tasks and settings, and 56.7% Success Rate@1. The three settings are single-target, multi-target, and instruction-following with distractors; a trial succeeds when at least one target is placed within the time limit, with the paper-defined grasp-failure and distractor-failure conditions. This real-world, paper-defined protocol is not directly comparable to SO-101 or simulation benchmark rows.',
    },
  ],
};

// ============================================
// RoboBenchMart
// ============================================
export const ROBOBENCHMART: Benchmark = {
  id: 'robobenchmart',
  name: 'RoboBenchMart',
  shortName: 'RoboBenchMart',
  description: 'An open-source simulated retail benchmark for evaluating mobile-manipulation policies in dark-store environments with cluttered shelves, refrigerators, and diverse grocery items.',
  iconEmoji: '🛒',
  category: 'simulation',
  paper: {
    title: 'RoboBenchMart: Benchmarking Robots in Retail Environment',
    authors: ['Konstantin Soshin', 'Alexander Krapukhin', 'Andrei Spiridonov', 'Gregorii Bukhtuev', 'Andrey Kuznetsov', 'Vlad Shakhuro', 'Denis Shepelev'],
    venue: 'arXiv',
    year: 2025,
    arxivId: '2511.10276',
  },
  websiteUrl: 'https://emb-ai.github.io/RoboBenchMart/',
  githubUrl: 'https://github.com/emb-ai/RoboBenchMart',
  datasetUrls: {
    other: 'https://huggingface.co/datasets/emb-ai/RoboBenchMart_assets',
  },
  taskTypes: ['retail', 'mobile manipulation', 'simulation', 'VLA'],
  metrics: [
    { id: 'id_atomic_avg', name: 'In-Domain Atomic Avg.', description: 'Arithmetic mean of success rates for the five reported atomic tasks in the In-Domain split.', higherIsBetter: true, format: 'percentage' },
    { id: 'unseen_scenes_atomic_avg', name: 'Unseen Scenes Atomic Avg.', description: 'Arithmetic mean of success rates for the five reported atomic tasks with unseen layouts and arrangements.', higherIsBetter: true, format: 'percentage' },
    { id: 'unseen_items_atomic_avg', name: 'Unseen Scenes & Items Atomic Avg.', description: 'Arithmetic mean of the three applicable pick-and-place atomic tasks with unseen scenes and target items.', higherIsBetter: true, format: 'percentage' },
    { id: 'id_composite_avg', name: 'In-Domain Composite Avg.', description: 'Arithmetic mean of the two reported composite tasks in the In-Domain split.', higherIsBetter: true, format: 'percentage' },
    { id: 'unseen_scenes_composite_avg', name: 'Unseen Scenes Composite Avg.', description: 'Arithmetic mean of the two reported composite tasks with unseen scenes.', higherIsBetter: true, format: 'percentage' },
    { id: 'unseen_items_composite_avg', name: 'Unseen Scenes & Items Composite Avg.', description: 'Arithmetic mean of the two reported composite tasks with unseen scenes and items.', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-04',
  scores: [
    {
      modelId: 'pi0.5',
      score: 55.8,
      details: { id_atomic_avg: 55.8, unseen_scenes_atomic_avg: 37.8, unseen_items_atomic_avg: 9.67, id_composite_avg: 0, unseen_scenes_composite_avg: 0, unseen_items_composite_avg: 0 },
      notes: 'Source: https://arxiv.org/html/2511.10276v2, Table 2; official project page: https://emb-ai.github.io/RoboBenchMart/; official repository: https://github.com/emb-ai/RoboBenchMart. Fine-tuned pi0.5 on 248 demonstrations per task-item-fixture triplet; score is the arithmetic mean of the five In-Domain atomic-task rates reported in Table 2. Unseen Scenes adds layouts, textures, and arrangements; Unseen Scenes & Items additionally uses out-of-distribution items and averages the three applicable pick-and-place tasks. Each rate uses 100 trials per task-item-fixture triplet; both reported composite tasks are 0%. These fine-tuned Fetch/ManiSkill3 retail results are not directly comparable to other benchmark protocols.',
    },
    {
      modelId: 'pi0',
      score: 42.0,
      details: { id_atomic_avg: 42.0, unseen_scenes_atomic_avg: 27.8, unseen_items_atomic_avg: 0.33, id_composite_avg: 0, unseen_scenes_composite_avg: 0, unseen_items_composite_avg: 0 },
      notes: 'Source: https://arxiv.org/html/2511.10276v2, Table 2; official project page: https://emb-ai.github.io/RoboBenchMart/; official repository: https://github.com/emb-ai/RoboBenchMart. Fine-tuned pi0 on 248 demonstrations per task-item-fixture triplet; score is the arithmetic mean of the five In-Domain atomic-task rates reported in Table 2. Unseen Scenes adds layouts, textures, and arrangements; Unseen Scenes & Items additionally uses out-of-distribution items and averages the three applicable pick-and-place tasks. Each rate uses 100 trials per task-item-fixture triplet; both reported composite tasks are 0%. These fine-tuned Fetch/ManiSkill3 retail results are not directly comparable to other benchmark protocols.',
    },
    {
      modelId: 'octo',
      score: 23.0,
      details: { id_atomic_avg: 23.0, unseen_scenes_atomic_avg: 10.6, unseen_items_atomic_avg: 0, id_composite_avg: 0, unseen_scenes_composite_avg: 0, unseen_items_composite_avg: 0 },
      notes: 'Source: https://arxiv.org/html/2511.10276v2, Table 2; official project page: https://emb-ai.github.io/RoboBenchMart/; official repository: https://github.com/emb-ai/RoboBenchMart. Fine-tuned Octo on 248 demonstrations per task-item-fixture triplet; score is the arithmetic mean of the five In-Domain atomic-task rates reported in Table 2. Unseen Scenes adds layouts, textures, and arrangements; Unseen Scenes & Items additionally uses out-of-distribution items and averages the three applicable pick-and-place tasks. Each rate uses 100 trials per task-item-fixture triplet; both reported composite tasks are 0%. These fine-tuned Fetch/ManiSkill3 retail results are not directly comparable to other benchmark protocols.',
    },
    {
      modelId: 'smolvla-0.45b',
      score: 4.6,
      details: { id_atomic_avg: 4.6, unseen_scenes_atomic_avg: 5.2, unseen_items_atomic_avg: 0, id_composite_avg: 0, unseen_scenes_composite_avg: 0, unseen_items_composite_avg: 0 },
      notes: 'Source: https://arxiv.org/html/2511.10276v2, Table 2; official project page: https://emb-ai.github.io/RoboBenchMart/; official repository: https://github.com/emb-ai/RoboBenchMart. Fine-tuned SmolVLA on 248 demonstrations per task-item-fixture triplet; score is the arithmetic mean of the five In-Domain atomic-task rates reported in Table 2. Unseen Scenes adds layouts, textures, and arrangements; Unseen Scenes & Items additionally uses out-of-distribution items and averages the three applicable pick-and-place tasks. Each rate uses 100 trials per task-item-fixture triplet; both reported composite tasks are 0%. These fine-tuned Fetch/ManiSkill3 retail results are not directly comparable to other benchmark protocols.',
    },
  ],
};

// ============================================
// MoveBench
// ============================================
export const MOVE_BENCH: Benchmark = {
  id: 'movebench',
  name: 'MoveBench',
  shortName: 'MoveBench',
  description: 'A controlled ManiSkill benchmark for isolating VLA robustness to uniform, accelerated, and irregular target-object motion in a 7-DoF xArm6 pick-and-lift task.',
  iconEmoji: '🏃',
  category: 'simulation',
  paper: {
    title: 'Overcoming Dynamics-Blindness: Training-Free Pace-and-Path Correction for VLA Models',
    authors: ['Yanyan Zhang', 'Chaoda Song', 'et al.'],
    venue: 'arXiv',
    year: 2026,
    arxivId: '2605.11459',
  },
  metrics: [
    { id: 'static', name: 'Static', higherIsBetter: true, format: 'percentage' },
    { id: 'uniform_easy', name: 'Uniform Motion (Easy)', higherIsBetter: true, format: 'percentage' },
    { id: 'uniform_medium', name: 'Uniform Motion (Medium)', higherIsBetter: true, format: 'percentage' },
    { id: 'uniform_hard', name: 'Uniform Motion (Hard)', higherIsBetter: true, format: 'percentage' },
    { id: 'accelerated_easy', name: 'Accelerated Motion (Easy)', higherIsBetter: true, format: 'percentage' },
    { id: 'accelerated_medium', name: 'Accelerated Motion (Medium)', higherIsBetter: true, format: 'percentage' },
    { id: 'accelerated_hard', name: 'Accelerated Motion (Hard)', higherIsBetter: true, format: 'percentage' },
    { id: 'random_walk', name: 'Irregular Motion (Random Walk)', higherIsBetter: true, format: 'percentage' },
    { id: 'stop_and_go', name: 'Irregular Motion (Stop & Go)', higherIsBetter: true, format: 'percentage' },
    { id: 'teleport', name: 'Irregular Motion (Teleport)', higherIsBetter: true, format: 'percentage' },
    { id: 'dynamic_only', name: 'Dynamic-only Average', higherIsBetter: true, format: 'percentage' },
    { id: 'all', name: 'Overall Average', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-05',
  taskTypes: ['simulation', 'dynamic manipulation', 'xArm6', 'pick-and-lift', 'VLA'],
  scores: [
    {
      modelId: 'gr00t-n1.6-ppc',
      score: 68.3,
      details: { static: 88, uniform_easy: 86, uniform_medium: 83, uniform_hard: 61, accelerated_easy: 70, accelerated_medium: 56, accelerated_hard: 33, random_walk: 78, stop_and_go: 54, teleport: 74, dynamic_only: 66.1, all: 68.3 },
      notes: 'Source: https://arxiv.org/html/2605.11459, Table 1 (arXiv v2 dated 2026-05-14). MoveBench success rate (%) over ten xArm6 pick-and-lift environments; 100 held-out trials per environment. Dynamic-only averages the nine dynamic environments and Overall includes the static control. PPC uses T=16, K=2, and beta_in=0.3 as an inference-time wrapper around the released backbone without retraining. This motion-regime protocol is not directly comparable to static manipulation benchmarks or other dynamic benchmark protocols.',
    },
    {
      modelId: 'smolvla-0.45b-ppc',
      score: 61.3,
      details: { static: 81, uniform_easy: 69, uniform_medium: 69, uniform_hard: 58, accelerated_easy: 58, accelerated_medium: 59, accelerated_hard: 35, random_walk: 60, stop_and_go: 71, teleport: 53, dynamic_only: 59.1, all: 61.3 },
      notes: 'Source: https://arxiv.org/html/2605.11459, Table 1 (arXiv v2 dated 2026-05-14). MoveBench success rate (%) over ten xArm6 pick-and-lift environments; 100 held-out trials per environment. Dynamic-only averages the nine dynamic environments and Overall includes the static control. PPC uses T=16, K=2, and beta_in=0.3 as an inference-time wrapper around the released backbone without retraining. This motion-regime protocol is not directly comparable to static manipulation benchmarks or other dynamic benchmark protocols.',
    },
    {
      modelId: 'pi0-ppc',
      score: 69.6,
      details: { static: 82, uniform_easy: 86, uniform_medium: 76, uniform_hard: 67, accelerated_easy: 73, accelerated_medium: 65, accelerated_hard: 57, random_walk: 71, stop_and_go: 67, teleport: 52, dynamic_only: 68.2, all: 69.6 },
      notes: 'Source: https://arxiv.org/html/2605.11459, Table 1 (arXiv v2 dated 2026-05-14). MoveBench success rate (%) over ten xArm6 pick-and-lift environments; 100 held-out trials per environment. Dynamic-only averages the nine dynamic environments and Overall includes the static control. PPC uses T=16, K=2, and beta_in=0.3 as an inference-time wrapper around the released backbone without retraining. This motion-regime protocol is not directly comparable to static manipulation benchmarks or other dynamic benchmark protocols.',
    },
    {
      modelId: 'pi0.5-ppc',
      score: 73.6,
      details: { static: 80, uniform_easy: 88, uniform_medium: 86, uniform_hard: 70, accelerated_easy: 82, accelerated_medium: 72, accelerated_hard: 65, random_walk: 74, stop_and_go: 66, teleport: 53, dynamic_only: 72.9, all: 73.6 },
      notes: 'Source: https://arxiv.org/html/2605.11459, Table 1 (arXiv v2 dated 2026-05-14). MoveBench success rate (%) over ten xArm6 pick-and-lift environments; 100 held-out trials per environment. Dynamic-only averages the nine dynamic environments and Overall includes the static control. PPC uses T=16, K=2, and beta_in=0.3 as an inference-time wrapper around the released backbone without retraining. This motion-regime protocol is not directly comparable to static manipulation benchmarks or other dynamic benchmark protocols.',
    },
  ],
};

// ============================================
// EXPO-FT Real-World Task Suite
// ============================================
export const EXPO_FT_REAL_WORLD: Benchmark = {
  id: 'expo-ft-real-world',
  name: 'EXPO-FT Real-World Task Suite',
  shortName: 'EXPO-FT',
  description: 'An eight-task real-world manipulation evaluation suite for sample-efficient reinforcement-learning finetuning of pretrained VLA policies.',
  iconEmoji: '🧪',
  category: 'real-world',
  paper: {
    title: 'EXPO-FT: Sample-Efficient Reinforcement Learning Finetuning for Vision-Language-Action Models',
    authors: ['Perry Dong', 'Kuo-Han Hung', 'Tian Gao', 'Dorsa Sadigh', 'Chelsea Finn'],
    venue: 'arXiv',
    year: 2026,
    arxivId: '2605.25477',
  },
  websiteUrl: 'https://pd-perry.github.io/expo-ft/',
  githubUrl: 'https://github.com/pd-perry/expo-ft',
  taskTypes: ['real-world', 'manipulation', 'VLA', 'reinforcement learning', 'human-in-the-loop'],
  metrics: [
    { id: 'avg_success', name: 'Average Success', description: 'Mean success rate across the eight reported real-world tasks.', higherIsBetter: true, format: 'percentage' },
    { id: 'egg_flip', name: 'Egg Flip', higherIsBetter: true, format: 'percentage' },
    { id: 'string_light_route_i', name: 'String Light Routing - Route I', higherIsBetter: true, format: 'percentage' },
    { id: 'string_light_route_ii', name: 'String Light Routing - Route II', higherIsBetter: true, format: 'percentage' },
    { id: 'string_light_insert', name: 'String Light Routing - Insert', higherIsBetter: true, format: 'percentage' },
    { id: 'candy_scoop', name: 'Candy Scoop', higherIsBetter: true, format: 'percentage' },
    { id: 'cube_pick', name: 'Cube Pick', higherIsBetter: true, format: 'percentage' },
    { id: 'flower_insert', name: 'Flower Insert', higherIsBetter: true, format: 'percentage' },
    { id: 'pool_shot', name: 'Pool Shot', higherIsBetter: true, format: 'percentage' },
    { id: 'online_data_minutes', name: 'Online Data (minutes)', description: 'Average real-world online interaction time reported across tasks.', higherIsBetter: false, format: 'decimal' },
  ],
  lastUpdated: '2026-09-14',
  scores: [
    {
      modelId: 'expo-ft',
      score: 100.0,
      details: {
        avg_success: 100.0,
        egg_flip: 100.0,
        string_light_route_i: 100.0,
        string_light_route_ii: 100.0,
        string_light_insert: 100.0,
        candy_scoop: 100.0,
        cube_pick: 100.0,
        flower_insert: 100.0,
        pool_shot: 100.0,
        online_data_minutes: 19.1,
      },
      notes: 'Primary source: https://arxiv.org/html/2605.25477v2, Tables 1-2 and Section 5.4; official project page: https://pd-perry.github.io/expo-ft/; official repository: https://github.com/pd-perry/expo-ft. EXPO-FT reports 30/30 successful trials on each of eight real-world tasks (Egg Flip, three String Light Routing variants, Candy Scoop, Cube Pick, Flower Insert, and Pool Shot), with 19.1 minutes of online robot data on average. This is the paper-defined task-suite protocol with a pretrained VLA backbone and RL finetuning, human interventions during training, and 30 evaluation trials per task; it is not directly comparable to standard simulation benchmarks or other real-world protocols.',
    },
  ],
};

// ============================================
// SimFoundry Real-to-Sim Policy Evaluation
// ============================================
export const SIMFOUNDRY_REAL_TO_SIM: Benchmark = {
  id: 'simfoundry-real-to-sim',
  name: 'SimFoundry Real-to-Sim Policy Evaluation',
  shortName: 'SimFoundry',
  description: 'A paper-defined real-to-sim evaluation protocol comparing policy success in reconstructed simulation scenes with real-world performance across tabletop manipulation tasks.',
  iconEmoji: '🏗️',
  category: 'simulation',
  paper: {
    title: 'SimFoundry: Modular and Automated Scene Generation for Policy Learning and Evaluation',
    authors: ['Nadun Ranawaka', 'Josiah Wong', 'Wei-Lin Pai', 'Wei-Teng Chu', 'et al.'],
    venue: 'arXiv',
    year: 2026,
    arxivId: '2606.28276',
  },
  websiteUrl: 'https://research.nvidia.com/labs/gear/simfoundry/',
  githubUrl: 'https://github.com/NVlabs/SimFoundry',
  taskTypes: ['simulation', 'real-world', 'real-to-sim', 'manipulation', 'DROID', 'YAM'],
  metrics: [
    { id: 'real_avg_success', name: 'Real-World Avg. Success', description: 'Arithmetic mean of the paper-reported real-world task success rates available for each policy.', higherIsBetter: true, format: 'percentage' },
    { id: 'sim_avg_success', name: 'SimFoundry Avg. Success', description: 'Arithmetic mean of the paper-reported success rates in SimFoundry reconstructed scenes for the same tasks.', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-18',
  scores: [
    {
      modelId: 'pi0.5',
      score: 73.14,
      details: { real_avg_success: 73.14, sim_avg_success: 54.86 },
      notes: 'Primary source: https://arxiv.org/html/2606.28276v4, Table G.1; official project page: https://research.nvidia.com/labs/gear/simfoundry/; official repository: https://github.com/NVlabs/SimFoundry. Mean of the seven paper-defined task rates (Stack Dishware, Store Marker, Throw Away Trash, Serve Fruits, Cup in Bowl, Marker in Cup, Clear Table), calculated from the reported percentages. The three harder tasks use policies adapted with 50 real-world demonstrations per task; the four easier tasks are zero-shot. SimFoundry evaluation is zero-shot in reconstructed scenes, so this combined protocol is not directly comparable to standard single-benchmark VLA scores or the four-task-only rows.',
    },
    {
      modelId: 'pi0',
      score: 42.29,
      details: { real_avg_success: 42.29, sim_avg_success: 21.43 },
      notes: 'Primary source: https://arxiv.org/html/2606.28276v4, Table G.1; official project page: https://research.nvidia.com/labs/gear/simfoundry/; official repository: https://github.com/NVlabs/SimFoundry. Mean of the seven paper-defined task rates (Stack Dishware, Store Marker, Throw Away Trash, Serve Fruits, Cup in Bowl, Marker in Cup, Clear Table), calculated from the reported percentages. The three harder tasks use policies adapted with 50 real-world demonstrations per task; the four easier tasks are zero-shot. SimFoundry evaluation is zero-shot in reconstructed scenes, so this combined protocol is not directly comparable to standard single-benchmark VLA scores or the four-task-only rows.',
    },
    {
      modelId: 'gr00tn1.6',
      score: 24.57,
      details: { real_avg_success: 24.57, sim_avg_success: 12.57 },
      notes: 'Primary source: https://arxiv.org/html/2606.28276v4, Table G.1; official project page: https://research.nvidia.com/labs/gear/simfoundry/; official repository: https://github.com/NVlabs/SimFoundry. Mean of the seven paper-defined task rates (Stack Dishware, Store Marker, Throw Away Trash, Serve Fruits, Cup in Bowl, Marker in Cup, Clear Table), calculated from the reported percentages. The three harder tasks use policies adapted with 50 real-world demonstrations per task; the four easier tasks are zero-shot. SimFoundry evaluation is zero-shot in reconstructed scenes, so this combined protocol is not directly comparable to standard single-benchmark VLA scores or the four-task-only rows.',
    },
    {
      modelId: 'gr00t-n1.7',
      score: 57.0,
      details: { real_avg_success: 57.0, sim_avg_success: 60.0 },
      notes: 'Primary source: https://arxiv.org/html/2606.28276v4, Table G.1; official project page: https://research.nvidia.com/labs/gear/simfoundry/; official repository: https://github.com/NVlabs/SimFoundry. Mean of the four available zero-shot task rates (Serve Fruits, Cup in Bowl, Marker in Cup, Clear Table), calculated from the reported percentages; the paper marks the other three tasks as not evaluated for this policy. SimFoundry evaluation is zero-shot in reconstructed scenes, so this four-task result is not directly comparable to the seven-task rows.',
    },
    {
      modelId: 'dreamzero',
      score: 53.0,
      details: { real_avg_success: 53.0, sim_avg_success: 53.0 },
      notes: 'Primary source: https://arxiv.org/html/2606.28276v4, Table G.1; official project page: https://research.nvidia.com/labs/gear/simfoundry/; official repository: https://github.com/NVlabs/SimFoundry. Mean of the four available zero-shot task rates (Serve Fruits, Cup in Bowl, Marker in Cup, Clear Table), calculated from the reported percentages; the paper marks the other three tasks as not evaluated for this policy. SimFoundry evaluation is zero-shot in reconstructed scenes, so this four-task result is not directly comparable to the seven-task rows.',
    },
  ],
};

// ============================================
// HA-VLNCE
// ============================================
export const HA_VLNCE: Benchmark = {
  id: 'ha-vlnce',
  name: 'HA-VLNCE',
  shortName: 'HA-VLNCE',
  description: 'A human-aware vision-language navigation benchmark for continuous environments with dynamic multi-human interactions.',
  iconEmoji: '🧭',
  category: 'navigation',
  paper: {
    title: 'HA-VLN: A Benchmark for Human-Aware Navigation in Discrete–Continuous Environments with Dynamic Multi-Human Interactions, Real-World Validation, and an Open Leaderboard',
    authors: ['Yifei Dong', 'Fengyi Wu', 'Qi He', 'et al.'],
    venue: 'arXiv',
    year: 2025,
    arxivId: '2503.14229',
  },
  websiteUrl: 'https://ha-vln-project.vercel.app/',
  githubUrl: 'https://github.com/UWMILab/HA-VLN',
  datasetUrls: {
    other: 'https://github.com/UWMILab/HA-VLN',
  },
  taskTypes: ['vision-language navigation', 'human-aware navigation', 'dynamic environments', 'continuous navigation'],
  metrics: [
    { id: 'unseen_sr', name: 'Success Rate (validation-unseen)', description: 'Source-reported success proportion; higher is better.', higherIsBetter: true, format: 'decimal' },
    { id: 'unseen_cr', name: 'Collision Rate (validation-unseen)', description: 'Source-reported collision proportion; lower is better.', higherIsBetter: false, format: 'decimal' },
    { id: 'unseen_tcr', name: 'Total Collision Rate (validation-unseen)', description: 'Source-reported TCR value; lower is better.', higherIsBetter: false, format: 'decimal' },
    { id: 'seen_sr', name: 'Success Rate (validation-seen)', description: 'Source-reported success proportion; higher is better.', higherIsBetter: true, format: 'decimal' },
    { id: 'seen_cr', name: 'Collision Rate (validation-seen)', description: 'Source-reported collision proportion; lower is better.', higherIsBetter: false, format: 'decimal' },
    { id: 'seen_tcr', name: 'Total Collision Rate (validation-seen)', description: 'Source-reported TCR value; lower is better.', higherIsBetter: false, format: 'decimal' },
  ],
  lastUpdated: '2026-09-15',
  scores: [
    {
      modelId: 'hcsg',
      score: 0.24,
      details: { unseen_sr: 0.24, unseen_cr: 0.36, unseen_tcr: 5.02, seen_sr: 0.29, seen_cr: 0.34, seen_tcr: 3.63 },
      notes: 'Primary source: https://arxiv.org/html/2605.13321v1, Table I and Sections V-A1–V-B; official project page: https://haoxuanxu1024.github.io/HCSG/; official repository: https://github.com/HaoxuanXU1024/HCSG. Benchmark definition and protocol: https://arxiv.org/html/2503.14229v1; official benchmark repository: https://github.com/UWMILab/HA-VLN. HCSG reports validation-unseen TCR 5.02, CR 0.36, and SR 0.24, and validation-seen TCR 3.63, CR 0.34, and SR 0.29. The paper reports SR and CR as proportions and TCR in its source table scale; this row follows the paper\'s HA-VLN-CE/HA-VLNCE protocol and is not directly comparable to static or discrete VLN benchmarks.'
    },
  ],
};

// ============================================
// EWMBench
// ============================================
export const EWMBENCH: Benchmark = {
  id: 'ewmbench',
  name: 'EWMBench',
  shortName: 'EWMBench',
  description: 'An embodied world-model benchmark for evaluating scene, motion, semantic, and visual quality in robotic manipulation videos.',
  iconEmoji: '🌐',
  category: 'simulation',
  paper: {
    title: 'EWMBench: Evaluating Scene, Motion, and Semantic Quality in Embodied World Models',
    authors: ['Hu Yue', 'Siyuan Huang', 'Yue Liao', 'et al.'],
    venue: 'arXiv',
    year: 2025,
    arxivId: '2505.09694',
  },
  websiteUrl: 'https://genie-envisioner.github.io/',
  taskTypes: ['world model', 'video generation', 'robotics', 'manipulation'],
  metrics: [
    { id: 'bleu', name: 'BLEU', higherIsBetter: true, format: 'decimal' },
    { id: 'clip', name: 'CLIP', higherIsBetter: true, format: 'decimal' },
    { id: 'dyn', name: 'DYN', higherIsBetter: true, format: 'decimal' },
    { id: 'diversity', name: 'Diversity', higherIsBetter: true, format: 'decimal' },
    { id: 'psnr', name: 'PSNR', higherIsBetter: true, format: 'decimal' },
    { id: 'sa', name: 'SA', higherIsBetter: true, format: 'decimal' },
    { id: 'logics', name: 'Log.', higherIsBetter: true, format: 'decimal' },
    { id: 'ta', name: 'TA', higherIsBetter: true, format: 'decimal' },
    { id: 'scene_consistency', name: 'Scn.', higherIsBetter: true, format: 'decimal' },
  ],
  lastUpdated: '2026-09-13',
  scores: [
    {
      modelId: 'ge-sim-cosmos2-2b',
      score: 0.85,
      details: { bleu: 0.31, clip: 90.2, diversity: 0.010, psnr: 20.7, sa: 0.87, logics: 0.97, ta: 0.97, scene_consistency: 0.91 },
      notes: 'Primary source: https://arxiv.org/html/2508.05635v3, Table 2; benchmark definition: https://arxiv.org/html/2505.09694v2. This is the GE-Sim action-conditioned setting: given ground-truth action trajectories, the simulator generates visual predictions conditioned solely on the control sequence. The source table labels this row COSMOS and describes it as the COSMOS2 2B base variant. The primary score is the reported DYN metric; BLEU, CLIP, Diversity, PSNR, SA, Log., TA, and Scn. are retained as source-reported details. This adapted GE-Sim result is not directly comparable to zero-shot video-generation or instruction-conditioned rows using different protocols.',
    },
    {
      modelId: 'ge-sim-ltx-video-2b',
      score: 0.78,
      details: { bleu: 0.33, clip: 90.8, diversity: 0.011, psnr: 19.9, sa: 0.94, logics: 0.97, ta: 0.98, scene_consistency: 0.90 },
      notes: 'Primary source: https://arxiv.org/html/2508.05635v3, Table 2; benchmark definition: https://arxiv.org/html/2505.09694v2. This is the GE-Sim action-conditioned setting: given ground-truth action trajectories, the simulator generates visual predictions conditioned solely on the control sequence. The source table labels this row LTX and describes it as the LTX-Video 2B base variant. The primary score is the reported DYN metric; BLEU, CLIP, Diversity, PSNR, SA, Log., TA, and Scn. are retained as source-reported details. This adapted GE-Sim result is not directly comparable to zero-shot video-generation or instruction-conditioned rows using different protocols.',
    },
  ],
};

// ============================================
// GR-1 Tabletop
// ============================================
export const GR1_TABLETOP: Benchmark = {
  id: 'gr-1-tabletop',
  name: 'GR-1 Tabletop',
  shortName: 'GR-1 Tabletop',
  description: 'A humanoid tabletop manipulation benchmark with 24 tasks covering object rearrangement and articulated-object manipulation.',
  iconEmoji: '🤖',
  category: 'simulation',
  paper: {
    title: 'GR00T N1: An Open Foundation Model for Generalist Humanoid Robots',
    authors: ['J. Bjorck', 'et al.'],
    venue: 'arXiv',
    year: 2025,
    arxivId: '2503.14734',
  },
  websiteUrl: 'https://github.com/NVIDIA/Isaac-GR00T',
  githubUrl: 'https://github.com/NVIDIA/Isaac-GR00T',
  taskTypes: ['humanoid', 'manipulation', 'long-horizon'],
  metrics: [
    { id: 'avg_success', name: 'Average Success', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-20',
  scores: [
    {
      modelId: 'rldx-1',
      score: 58.7,
      notes: 'Primary sources: https://arxiv.org/html/2605.03269v2, Table 1(b) and Table 14; official repository: https://github.com/RLWRLD/RLDX-1#simulation-benchmarks. RLDX-1 reports 58.7% average success over 24 tabletop tasks (18 object-rearrangement and 6 articulated-object tasks), with 50 evaluation episodes per task and 256×256 egocentric images. The reported checkpoint was fine-tuned with 1,000 machine-generated demonstrations per task; the GR-1 Tabletop setting uses 60,000 training iterations, 4 denoising steps, Beta(1.5, 1.0) timestep sampling, and an 8-step action horizon. This task-specific fine-tuned result is not directly comparable to zero-shot or differently fine-tuned rows.'
    },
  ],
};

// ============================================
// ZPRL Real-World Task Suite
// ============================================
export const ZPRL_REAL_WORLD_TASKS: Benchmark = {
  id: 'zprl-real-world-tasks',
  name: 'ZPRL Real-World Task Suite',
  shortName: 'ZPRL Real-World',
  description: 'A paper-defined four-task real-world manipulation suite for online reinforcement-learning adaptation of a flow-matching policy.',
  iconEmoji: '🦾',
  category: 'real-world',
  paper: {
    title: 'Beyond Action Residuals: Real-World Robot Policy Steering via Bottleneck Latent Reinforcement Learning',
    authors: ['Dongjie Yu', 'Kun Lei', 'Zhennan Jiang', 'Jia Pan', 'Huazhe Xu'],
    venue: 'arXiv',
    year: 2026,
    arxivId: '2605.19919',
  },
  websiteUrl: 'https://manutdmoon.github.io/ZPRL/',
  githubUrl: 'https://github.com/manutdmoon/ZPRL',
  taskTypes: ['real-world', 'manipulation', 'flow matching', 'online reinforcement learning', 'bimanual'],
  metrics: [
    { id: 'insert_bills_success', name: 'Insert Bills Success', description: 'Final success rate on the paper-defined Insert Bills task after online ZPRL finetuning.', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-22',
  scores: [
    {
      modelId: 'zprl',
      score: 77.5,
      details: { insert_bills_success: 77.5 },
      notes: 'Primary sources: https://arxiv.org/html/2605.19919 (v1, 2026-05-19), Sections V-D2–V-D4; official project page: https://manutdmoon.github.io/ZPRL/; official repository: https://github.com/manutdmoon/ZPRL. ZPRL improves the Insert Bills base policy from 20% to a final 77.5% success rate after online RL; the paper evaluates checkpoints with 40 randomly initialized trajectories at fixed intervals and trains only ZPRL for this task because of its hardware and time cost. The suite also contains Place Orange, Flip Egg, and Open Box, but this row records only the exact Insert Bills result stated in the primary source. This paper-defined real-world protocol is not directly comparable to simulation or other real-world benchmark rows.'
    },
  ],
};

// ============================================
// MolmoSpaces
// ============================================
export const MOLMO_SPACES: Benchmark = {
  id: 'molmo-spaces',
  name: 'MolmoSpaces',
  shortName: 'MolmoSpaces',
  description: 'An open benchmark and leaderboard for vision-language-action robot manipulation across pick and pick-and-place task variants.',
  iconEmoji: '🏠',
  category: 'simulation',
  websiteUrl: 'https://molmospaces.allen.ai/leaderboard',
  taskTypes: ['robot manipulation', 'pick', 'pick-and-place', 'VLA', 'simulation'],
  metrics: [
    { id: 'pick', name: 'MolmoSpaces Pick', higherIsBetter: true, format: 'percentage' },
    { id: 'pick_place', name: 'MolmoSpaces Pick & Place', higherIsBetter: true, format: 'percentage' },
    { id: 'msproc', name: 'MolmoBot Pick-MSProc', higherIsBetter: true, format: 'percentage' },
    { id: 'classic', name: 'MolmoBot Pick-Classic', higherIsBetter: true, format: 'percentage' },
    { id: 'filament', name: 'MolmoBot Pick-Filament', higherIsBetter: true, format: 'percentage' },
    { id: 'randcam', name: 'MolmoBot Pick-RandCam', higherIsBetter: true, format: 'percentage' },
    { id: 'pnp', name: 'MolmoBot Pick & Place', higherIsBetter: true, format: 'percentage' },
    { id: 'pnp_next_to', name: 'MolmoBot Pick & Place-NextTo', higherIsBetter: true, format: 'percentage' },
    { id: 'pnp_color', name: 'MolmoBot Pick & Place-Color', higherIsBetter: true, format: 'percentage' },
    { id: 'open', name: 'MolmoSpaces Open', higherIsBetter: true, format: 'percentage' },
    { id: 'close', name: 'MolmoSpaces Close', higherIsBetter: true, format: 'percentage' },
    { id: 'overall', name: 'Overall Oracle Success', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-12-09',
  scores: [
    {
      modelId: 'tiptop',
      score: 46.1,
      details: { pick: 68.7, pick_place: 33.2, msproc: 67.5, classic: 50.0, filament: 48.5, randcam: 47.8, pnp: 29.4, pnp_next_to: 38.0, pnp_color: 31.5, overall: 46.1 },
      notes: 'Primary sources: https://arxiv.org/html/2603.09971v2, Table III and Section VII-B; official project page: https://tiptop-robot.github.io/; official benchmark leaderboard: https://molmospaces.allen.ai/leaderboard; official repository: https://github.com/tiptop-robot/tiptop. Oracle success rate is defined as success anywhere during the time horizon, not only at episode end. TiPToP reports 68.7% on MolmoSpaces Pick, 33.2% on MolmoSpaces Pick & Place, 67.5% on MolmoBot Pick-MSProc, 50.0% on Classic, 48.5% on Filament, 47.8% on RandCam, 29.4% on Pick & Place, 38.0% on Pick & Place-NextTo, and 31.5% on Pick & Place-Color; overall 46.1%. The evaluation runs 1,000 episodes per task set (9,000 total), omits Open/Close, and uses zero robot or simulator demonstrations. This is the arXiv v2 snapshot dated 2026-07-28 and is not directly comparable to in-distribution-trained rows or end-of-episode-only success metrics.',
    },
    {
      modelId: 'ash-droid',
      score: 30.8,
      details: { msproc: 57.8, classic: 20.0, filament: 17.0, randcam: 18.6, pnp: 20.5, pnp_next_to: 14.1, pnp_color: 25.6, open: 31.2, close: 72.3, overall: 30.8 },
      notes: 'Primary source: https://huggingface.co/MultiverseComputingCAI/Ash-DROID (Model Card, Evaluation / Ash-Droid on MolmoSpaces) and https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model. Evaluates all 9 default-view MolmoSpaces tasks (1,000 episodes each for the 7 Pick/PnP/Open tasks and 915 episodes for Close; 8,915 episodes total; 30.8% mean vs 20.5% for our own run of original π0.5 DROID with the official code). Oracle success rate. Uses zero MolmoSpaces or MolmoBot training data (non-ID track; trained on DROID + PolaRiS), with final checkpoint selection informed by MolmoSpaces evaluations.',
    },

    {
      modelId: 'silos-0',
      score: 85.6,
      details: { msproc: 80.2, classic: 86.0, filament: 86.0, randcam: 75.1, pnp: 91.6, pnp_next_to: 90.9, pnp_color: 92.1, open: 71.5, close: 97.4, overall: 85.6 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): silos-0 + GPT-6.1-Sol (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: —). Source link: https://github.com/tabtabtabai/silos-0.',
    },
    {
      modelId: 'veriskill-gemini-er',
      score: 65.1,
      details: { pick: 85.5, pick_place: 80.4, msproc: 80.4, classic: 65.6, filament: 64.0, randcam: 61.6, pnp: 66.0, pnp_next_to: 53.5, pnp_color: 54.6, open: 58.2, close: 82.2, overall: 65.1 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): Veriskill + Gemini-ER (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: ID).',
    },
    {
      modelId: 'cosmic-gemini-er',
      score: 54.1,
      details: { pick: 62.6, pick_place: 44.7, msproc: 61.1, classic: 51.5, filament: 49.1, randcam: 53.0, pnp: 40.7, pnp_next_to: 43.3, pnp_color: 41.7, open: 58.5, close: 87.9, overall: 54.1 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): Cosmic + Gemini-ER (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: —). Source link: https://www.geodesicos.com/technology.html.',
    },
    {
      modelId: 'veriskill-qwen3.8-27b',
      score: 53.6,
      details: { pick: 74.0, pick_place: 67.3, msproc: 69.7, classic: 56.6, filament: 53.6, randcam: 46.1, pnp: 52.5, pnp_next_to: 45.3, pnp_color: 47.1, open: 41.6, close: 69.7, overall: 53.6 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): Veriskill + Qwen3.8-27B (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: ID).',
    },
    {
      modelId: 'molmobot',
      score: 49.8,
      details: { pick: 92.0, msproc: 93.5, classic: 66.8, filament: 64.0, randcam: 63.7, pnp: 66.5, pnp_next_to: 26.4, pnp_color: 67.8, overall: 49.8 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): MolmoBot (7/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: ID). Tested February 22, 2026. Source link: https://allenai.github.io/MolmoBot.',
    },
    {
      modelId: 'zoeinside-vla',
      score: 49.5,
      details: { msproc: 74.8, classic: 51.8, filament: 55.9, randcam: 45.5, pnp: 37.8, pnp_next_to: 21.2, pnp_color: 36.2, open: 36.6, close: 85.7, overall: 49.5 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): ZoeInside-VLA (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real).',
    },
    {
      modelId: 'molmobot-f3',
      score: 48.5,
      details: { pick: 91.9, msproc: 91.3, classic: 63.8, filament: 59.0, randcam: 62.7, pnp: 65.4, pnp_next_to: 28.4, pnp_color: 66.1, overall: 48.5 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): MolmoBot-f3 (7/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: ID). Tested February 22, 2026. Source link: https://allenai.github.io/MolmoBot.',
    },
    {
      modelId: 'phoenix',
      score: 48.0,
      details: { pick: 73.7, pick_place: 43.8, msproc: 72.6, classic: 58.6, filament: 56.8, randcam: 58.1, pnp: 44.4, pnp_next_to: 10.8, pnp_color: 43.9, open: 37.3, close: 50.0, overall: 48.0 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): Phoenix + Gemini-ER (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: —).',
    },
    {
      modelId: 'molmobot-img',
      score: 47.9,
      details: { pick: 92.8, msproc: 92.2, classic: 63.5, filament: 61.4, randcam: 62.1, pnp: 62.9, pnp_next_to: 21.0, pnp_color: 67.8, overall: 47.9 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): MolmoBot-Img (7/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: ID). Tested February 22, 2026. Source link: https://allenai.github.io/MolmoBot.',
    },
    {
      modelId: 'cosmos3',
      score: 39.0,
      details: { pick: 65.5, pick_place: 35.2, msproc: 66.5, classic: 32.3, filament: 32.2, randcam: 25.7, pnp: 26.0, pnp_next_to: 22.9, pnp_color: 34.3, open: 32.0, close: 79.1, overall: 39.0 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): Cosmos3-Nano-Policy (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Tested June 8, 2026. Source link: https://huggingface.co/nvidia/Cosmos3-Nano-Policy-DROID.',
    },
    {
      modelId: 'wall-oss-0.5',
      score: 38.5,
      details: { pick: 73.8, pick_place: 46.0, msproc: 78.4, classic: 47.9, filament: 47.2, randcam: 30.1, pnp: 13.8, pnp_next_to: 15.9, pnp_color: 18.3, open: 16.8, close: 78.5, overall: 38.5 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): WALL-OSS-0.5 (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Source link: https://arxiv.org/pdf/2509.11766.',
    },
    {
      modelId: 'molmobot-pi0',
      score: 32.5,
      details: { pick: 64.0, msproc: 66.2, classic: 35.7, filament: 33.3, randcam: 39.8, pnp: 46.6, pnp_next_to: 24.5, pnp_color: 46.2, overall: 32.5 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): MolmoBot-π₀ (7/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: ID). Tested February 22, 2026. Source link: https://allenai.github.io/MolmoBot.',
    },
    {
      modelId: 'pi0.5-molmobot-ft',
      score: 28.0,
      details: { msproc: 48.0, classic: 28.3, filament: 25.8, randcam: 29.7, pnp: 43.5, pnp_next_to: 28.7, pnp_color: 48.2, overall: 28.0 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): π₀.₅-MolmoBot-FT (7/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: ID). Tested February 22, 2026. Source link: https://allenai.github.io/MolmoBot.',
    },
    {
      modelId: 'prts-droid',
      score: 27.8,
      details: { pick: 53.8, pick_place: 27.7, msproc: 47.5, classic: 18.1, filament: 20.5, randcam: 21.6, pnp: 17.4, pnp_next_to: 19.0, pnp_color: 18.2, open: 12.0, close: 76.3, overall: 27.8 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): PRTS-Droid (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Source link: https://github.com/TeleHuman/PRTS.',
    },
    {
      modelId: 'molmoact2',
      score: 25.9,
      details: { pick: 48.3, pick_place: 23.3, msproc: 43.4, classic: 20.5, filament: 21.9, randcam: 11.1, pnp: 15.6, pnp_next_to: 18.5, pnp_color: 19.3, open: 11.7, close: 71.3, overall: 25.9 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): MolmoAct2 DROID (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Tested May 2, 2026. Source link: https://allenai.org/blog/molmoact2.',
    },
    {
      modelId: 'psi-r2',
      score: 22.8,
      details: { pick: 73.1, pick_place: 41.5, msproc: 50.2, classic: 23.4, filament: 25.8, randcam: 27.2, pnp: 2.6, pnp_next_to: 2.9, pnp_color: 1.5, open: 9.0, close: 62.2, overall: 22.8 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): Psi-R2 (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Tested April 6, 2026. Source link: https://cypypccpy.github.io/tech-blog.github.io/.',
    },
    {
      modelId: 'echopolicy-0',
      score: 17.9,
      details: { pick: 84.7, pick_place: 55.6, open: 70.2, close: 91.3, overall: 17.9 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): EchoPolicy-0 + Gemini-3.8-Flash (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Source link: https://huggingface.co/datasets/ddffwyb/EchoPolicy-0-MolmoSpaces-eval/tree/v25-eval-20261011.',
    },
    {
      modelId: 'pi0.5',
      score: 17.8,
      details: { pick: 36.4, pick_place: 13.6, msproc: 18.1, classic: 6.4, filament: 7.0, randcam: 8.0, pnp: 12.0, pnp_next_to: 10.2, pnp_color: 10.4, open: 22.7, close: 65.1, overall: 17.8 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): π₀.₅ DROID (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Mixed). Tested February 22, 2026. Source link: https://www.pi.website/blog/pi05.',
    },
    {
      modelId: 'awomo-0.5v',
      score: 16.5,
      details: { pick: 86.4, pick_place: 58.9, open: 62.4, close: 86.0, overall: 16.5 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): Awomo-0.5V (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real).',
    },
    {
      modelId: 'awomo-0.5i',
      score: 15.2,
      details: { pick: 84.5, pick_place: 71.0, open: 49.3, close: 87.2, overall: 15.2 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): Awomo-0.5I (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real).',
    },
    {
      modelId: 'magicbrain-qwen3.7-plus',
      score: 12.3,
      details: { pick: 94.4, pick_place: 84.7, open: 27.7, close: 82.7, overall: 12.3 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): MagicBrain + Qwen3.7-Plus (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Source link: https://www.magiclab.top/en/news/65.',
    },
    {
      modelId: 'primer0',
      score: 12.1,
      details: { pick: 77.5, pick_place: 54.6, open: 27.8, close: 81.3, overall: 12.1 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): PrimeR0 (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Source link: https://www.lumosbot.tech.',
    },
    {
      modelId: 'pat-qwen3.8-27b',
      score: 11.5,
      details: { pick: 51.7, pick_place: 31.3, open: 22.4, close: 81.3, overall: 11.5 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): PAT + Qwen3.8-27B (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: ID). Source link: https://huggingface.co/datasets/juyil/PAT-leaderboard-results.',
    },
    {
      modelId: 'vana-policy',
      score: 10.7,
      details: { pick: 59.7, pick_place: 36.1, open: 35.1, close: 60.8, overall: 10.7 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): Vana-Policy (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real).',
    },
    {
      modelId: 'lap-vla',
      score: 10.1,
      details: { pick: 24.9, pick_place: 6.6, msproc: 19.4, classic: 2.4, filament: 3.1, randcam: 2.7, pnp: 1.6, pnp_next_to: 3.4, pnp_color: 1.5, open: 11.4, close: 45.9, overall: 10.1 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): LAP-VLA (9/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Tested March 21, 2026. Source link: https://lap-vla.github.io/.',
    },
    {
      modelId: 'cap-close-gemini-er',
      score: 9.3,
      details: { close: 83.8, overall: 9.3 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): CAP_close + Gemini-ER (1/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Tested February 20, 2026. Source link: https://cap-policy.github.io/.',
    },
    {
      modelId: 'pat-robolab-qwen3.8-27b',
      score: 8.9,
      details: { pick: 42.4, pick_place: 24.7, open: 17.0, close: 63.0, overall: 8.9 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): PAT-RoboLab + Qwen3.8-27B (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Source link: https://huggingface.co/datasets/juyil/PAT-leaderboard-results.',
    },
    {
      modelId: 'tgqwen',
      score: 8.4,
      details: { pick: 74.8, msproc: 75.4, overall: 8.4 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): TGQWEN (1/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: —).',
    },
    {
      modelId: 'pi0',
      score: 7.1,
      details: { pick: 16.2, pick_place: 12.5, open: 11.0, close: 53.1, overall: 7.1 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): π₀ DROID (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Mixed). Tested February 24, 2026. Source link: https://www.pi.website/blog/pi0.',
    },
    {
      modelId: 'cap-pick-gemini-er',
      score: 6.2,
      details: { pick: 55.4, msproc: 55.4, overall: 6.2 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): CAP_pick + Gemini-ER (1/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Tested February 20, 2026. Source link: https://cap-policy.github.io/.',
    },
    {
      modelId: 'pi0fast',
      score: 5.5,
      details: { pick: 22.0, pick_place: 10.9, open: 11.1, close: 38.6, overall: 5.5 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): π₀-FAST DROID (2/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Mixed). Tested February 23, 2026. Source link: https://www.pi.website/research/fast.',
    },
    {
      modelId: 'cap-open-gemini-er',
      score: 4.7,
      details: { open: 41.9, overall: 4.7 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): CAP_open + Gemini-ER (1/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: Real). Tested February 20, 2026. Source link: https://cap-policy.github.io/.',
    },
    {
      modelId: 'x-vla',
      score: 0.9,
      details: { msproc: 3.3, classic: 0.5, filament: 0.7, randcam: 0.8, pnp: 0.1, pnp_next_to: 1.9, pnp_color: 0.9, overall: 0.9 },
      notes: 'Official MolmoSpaces leaderboard snapshot (https://molmospaces.allen.ai/leaderboard): X-VLA (7/9 default-view tasks evaluated; missing tasks count as 0 in the 9-task mean; Data Source: —). Source link: https://thu-air-dream.github.io/X-VLA/.',
    },
  ],
};

// ============================================
// HumanoidBench
// ============================================
export const HUMANOID_BENCH: Benchmark = {
  id: 'humanoidbench',
  name: 'HumanoidBench',
  shortName: 'HumanoidBench',
  description: 'A simulated humanoid benchmark for whole-body locomotion and manipulation with dexterous hands.',
  iconEmoji: '🦿',
  category: 'simulation',
  paper: {
    title: 'HumanoidBench: Simulated Humanoid Benchmark for Whole-Body Locomotion and Manipulation',
    authors: ['Carmelo Sferrazza', 'Dun-Ming Huang', 'Xingyu Lin', 'Youngwoon Lee', 'Pieter Abbeel'],
    venue: 'RSS',
    year: 2024,
    arxivId: '2403.10506',
  },
  websiteUrl: 'https://humanoid-bench.github.io',
  githubUrl: 'https://github.com/carlosferrazza/humanoid-bench',
  taskTypes: ['humanoid', 'whole-body locomotion', 'manipulation', 'simulation'],
  metrics: [
    { id: 'basketball_gain', name: 'Basketball gain vs FastTD3', description: 'Source-reported relative return gain on HumanoidBench Basketball.', higherIsBetter: true, format: 'percentage' },
    { id: 'balance_hard_gain', name: 'Balance Hard gain vs FastTD3', description: 'Source-reported relative return gain on HumanoidBench Balance Hard.', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-09-26',
  scores: [
    {
      modelId: 'fastdsac',
      score: 180,
      details: { basketball_gain: 180, balance_hard_gain: 350 },
      notes: 'Primary source: https://arxiv.org/html/2603.12612 (v2, 2026-05-04), abstract and Figure 1. Benchmark definition and official task suite: https://arxiv.org/html/2403.10506v2; official site: https://humanoid-bench.github.io; official repository: https://github.com/carlosferrazza/humanoid-bench. FastDSAC reports source-stated gains of 180% on Basketball and 350% on Balance Hard versus FastTD3, with final-return curves averaged over 5 seeds; the row stores Basketball as the primary metric and Balance Hard as a detail. The evaluation uses the HumanoidBench protocol inherited from FastTD3, including 128 parallel environments and a 32,768 batch size, and has no instruction variant. These are relative gains rather than absolute task returns, so they are not directly comparable to rows reporting absolute success or return values.',
    },
  ],
};

// ============================================
// ConRFT Real-World Tasks
// ============================================
export const CONRFT_REAL_WORLD_TASKS: Benchmark = {
  id: 'conrft-real-world-tasks',
  name: 'ConRFT Real-World Tasks',
  shortName: 'ConRFT Tasks',
  description: 'A paper-defined eight-task real-world manipulation suite for human-in-the-loop reinforced fine-tuning of VLA policies on a 7-DoF Franka Emika arm.',
  iconEmoji: '🦾',
  category: 'real-world',
  paper: {
    title: 'ConRFT: A Reinforced Fine-tuning Method for VLA Models via Consistency Policy',
    authors: ['Yuhui Chen', 'Shuai Tian', 'Shugao Liu', 'Yingting Zhou', 'Haoran Li', 'Dongbin Zhao'],
    venue: 'RSS',
    year: 2025,
    arxivId: '2502.05450',
    doi: '10.15607/RSS.2025.XXI.019',
  },
  websiteUrl: 'https://cccedric.github.io/conrft/',
  githubUrl: 'https://github.com/cccedric/conrft',
  taskTypes: ['real-world', 'manipulation', 'VLA', 'reinforcement learning', 'human-in-the-loop', 'Franka'],
  metrics: [
    { id: 'avg_success', name: 'Average Success', description: 'Mean success rate across the eight paper-defined tasks.', higherIsBetter: true, format: 'percentage' },
    { id: 'pick_banana', name: 'Pick Banana', higherIsBetter: true, format: 'percentage' },
    { id: 'put_spoon', name: 'Put Spoon', higherIsBetter: true, format: 'percentage' },
    { id: 'open_drawer', name: 'Open Drawer', higherIsBetter: true, format: 'percentage' },
    { id: 'pick_bread', name: 'Pick Bread', higherIsBetter: true, format: 'percentage' },
    { id: 'open_toaster', name: 'Open Toaster', higherIsBetter: true, format: 'percentage' },
    { id: 'put_bread', name: 'Put Bread', higherIsBetter: true, format: 'percentage' },
    { id: 'insert_wheel', name: 'Insert Wheel', higherIsBetter: true, format: 'percentage' },
    { id: 'hang_chinese_knot', name: 'Hang Chinese Knot', higherIsBetter: true, format: 'percentage' },
    { id: 'avg_episode_length', name: 'Average Episode Length', higherIsBetter: false, format: 'decimal' },
  ],
  lastUpdated: '2026-09-29',
  scores: [
    {
      modelId: 'hil-conrft-octosmall',
      score: 96.3,
      details: {
        avg_success: 96.3,
        pick_banana: 90,
        put_spoon: 100,
        open_drawer: 100,
        pick_bread: 100,
        open_toaster: 100,
        put_bread: 100,
        insert_wheel: 80,
        hang_chinese_knot: 100,
        avg_episode_length: 30.7,
      },
      notes: 'Primary sources: https://arxiv.org/html/2502.05450v2, Tables I and II and Section V-A; official project page: https://cccedric.github.io/conrft/; official repository: https://github.com/cccedric/conrft. HIL-ConRFT starts from the Cal-ConRFT offline initialization and fine-tunes an Octo-small VLA with a consistency-policy action head using human interventions on a 7-DoF Franka Emika arm. The paper reports success rates (%) of 90, 100, 100, 100, 100, 100, 80, and 100 for Pick Banana, Put Spoon, Open Drawer, Pick Bread, Open Toaster, Put Bread, Insert Wheel, and Hang Chinese Knot, respectively, averaging 96.3%, with an average episode length of 30.7 steps. All metrics are reported over 20 trials per task; the paper-specific real-world protocol is not directly comparable to simulation or other real-world benchmark rows.',
    },
  ],
};

// ============================================
// Object-Centric Residual RL Real-World Tasks
// ============================================
export const OBJECT_CENTRIC_RESIDUAL_REAL_WORLD: Benchmark = {
  id: 'object-centric-residual-real-world',
  name: 'Object-Centric Residual RL Real-World Tasks',
  shortName: 'Object-Centric Residual RL',
  description: 'A paper-defined five-task real-world manipulation suite for zero-shot sim-to-real residual reinforcement learning on a Franka Research 3 robot.',
  iconEmoji: '🦾',
  category: 'real-world',
  paper: {
    title: 'Object-Centric Residual RL for Zero-Shot Sim-to-Real VLA Enhancement',
    authors: ['Kinam Kim', 'Namiko Saito', 'Heecheol Kim', 'Katsushi Ikeuchi', 'Jaegul Choo', 'Yasuyuki Matsushita'],
    venue: 'arXiv',
    year: 2026,
    arxivId: '2606.18953',
  },
  websiteUrl: 'https://www.microsoft.com/en-us/research/articles/object-centric-residual-rl/',
  taskTypes: ['real-world', 'manipulation', 'VLA', 'residual reinforcement learning', 'sim-to-real', 'Franka Research 3'],
  metrics: [
    { id: 'avg_success', name: 'Average Real-Robot Success', higherIsBetter: true, format: 'percentage' },
    { id: 'cube_lift', name: 'Cube Lift', higherIsBetter: true, format: 'percentage' },
    { id: 'pick_and_place', name: 'Pick-and-Place', higherIsBetter: true, format: 'percentage' },
    { id: 'stack_cube', name: 'Stack Cube', higherIsBetter: true, format: 'percentage' },
    { id: 'close_drawer', name: 'Close Drawer', higherIsBetter: true, format: 'percentage' },
    { id: 'stand_cup_up', name: 'Stand Cup Up', higherIsBetter: true, format: 'percentage' },
  ],
  lastUpdated: '2026-10-01',
  scores: [
    {
      modelId: 'object-centric-residual-rl',
      score: 76,
      details: { avg_success: 76, cube_lift: 85, pick_and_place: 80, stack_cube: 75, close_drawer: 100, stand_cup_up: 40 },
      notes: 'Primary source: https://arxiv.org/html/2606.18953v1, abstract and Table 1; official project page: https://www.microsoft.com/en-us/research/articles/object-centric-residual-rl/. The simulation-trained object-centric residual raises average real-robot success from 42% (base VLA) to 76% zero-shot across five tasks on a Franka Research 3 robot. Table 1 reports +Residual success rates of Cube Lift 17/20 (85%), Pick-and-Place 16/20 (80%), Stack Cube 15/20 (75%), Close Drawer 20/20 (100%), and Stand Cup Up 8/20 (40%). The residual is trained only in simulation and the result uses a paper-defined real-robot task suite, so it is not directly comparable to simulation benchmarks or rows using different VLA weights, robot hardware, or adaptation protocols.'
    },
  ],
};

const ROBO_LAB: Benchmark = {
  ...GENERATED_ROBO_LAB,
  lastUpdated: '2026-12-09',
  scores: [
    ...GENERATED_ROBO_LAB.scores,
    {
      modelId: 'ash-droid',
      score: 41.8,
      details: { simple: 43.6, moderate: 43.1, complex: 32.4 },
      notes: 'Primary source: https://huggingface.co/MultiverseComputingCAI/Ash-DROID (Model Card, Evaluation / Ash-Droid on RoboLab) and https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model. Evaluated on 120 RoboLab tasks × 10 episodes (502/1,200 = 41.8%; 95% Clopper-Pearson interval 39.0–44.7%) with horizon 15 and one task per Isaac Sim 6.0.1 process on an RTX 5080 (zero RoboLab training data; RoboLab was not used for checkpoint selection). For paired comparison under the same harness conventions, our run of original π0.5 (DROID) scored 30.6% (vs NVIDIA\'s published 28.0% on Isaac Sim 5.x). Reported directly in this registry alongside the upstream RoboLab JSON snapshot.',
    },
  ],
};

// ============================================
// Benchmark Registry
// ============================================
export const ALL_BENCHMARKS: Benchmark[] = [
  HUMANOID_BENCH,
  CONRFT_REAL_WORLD_TASKS,
  OBJECT_CENTRIC_RESIDUAL_REAL_WORLD,
  LIBERO,
  CALVIN,
  VLABENCH,
  META_WORLD,
  ROBOTWIN,
  SIMPLER_ENV,
  LIBERO_PRO,
  BEHAVIOR,
  ROBOCHALLENGE,
  KNOW_YOUR_CAMERA,
  ROBO_LAB,
  ROBO_DOJO_SIM,
  VLA_REPLICA,
  GLAM_MANIPULATION,
  ARMNETBENCH,
  L_CALVIN,
  DYNAMIC_OBJECT_MANIPULATION,
  SO101_TASK_SET,
  SO101_VLA_EVALUATION,
  SO100_TASK_SET,
  ROBOBENCHMART,
  MOVE_BENCH,
  EXPO_FT_REAL_WORLD,
  SIMFOUNDRY_REAL_TO_SIM,
  HA_VLNCE,
  EWMBENCH,
  GR1_TABLETOP,
  ZPRL_REAL_WORLD_TASKS,
  MOLMO_SPACES,
];

export { ROBO_LAB, ROBO_DOJO_SIM };

export const BENCHMARKS_BY_ID: Record<string, Benchmark> = ALL_BENCHMARKS.reduce(
  (acc, benchmark) => ({ ...acc, [benchmark.id]: benchmark }),
  {}
);

export const getBenchmarkById = (id: string): Benchmark | undefined => BENCHMARKS_BY_ID[id];
export const getAllBenchmarks = (): Benchmark[] => ALL_BENCHMARKS;
