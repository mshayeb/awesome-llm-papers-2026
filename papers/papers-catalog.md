# Top 20 AI, LLM & ML Research Papers (2025–2026) — Detailed Digest

**Curated by:** Mohammed Alshayeb (<mshayeb@gmail.com>)  
**Repository:** https://github.com/mshayeb/awesome-llm-papers-2026

> Every paper below includes its verified `arXiv` link, key findings, engineering takeaways, and official codebase link (when released by the authors).

---

## Part 1 — Reasoning & Test-Time Scaling

### 1. DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning
- **Organization:** DeepSeek-AI · **arXiv:** https://arxiv.org/abs/2501.12948
- **Official Codebase:** https://github.com/deepseek-ai/DeepSeek-R1
- **Key Findings:** Proved that emergent reasoning behaviors (self-verification, reflection, long chain-of-thought) arise directly from pure reinforcement learning (GRPO) without supervised fine-tuning cold starts (`DeepSeek-R1-Zero`), and that distilling R1's reasoning traces into dense 1.5B–70B models outperforms RL trained from scratch on smaller checkpoints.
- **Engineering Takeaway:** Use RL with verifiable outcome rewards for frontier reasoning, and use distillation from strong reasoning teachers when deploying compact local models.

### 2. Kimi k1.5: Scaling Reinforcement Learning with LLMs
- **Organization:** Moonshot AI · **arXiv:** https://arxiv.org/abs/2501.12599
- **Official Codebase:** https://github.com/MoonshotAI/Kimi-k1.5
- **Key Findings:** Scaled multimodal RL across a 128K context window without Monte Carlo Tree Search or process reward models, introducing long-to-short chain-of-thought compression to match long-CoT accuracy at a fraction of inference tokens.
- **Engineering Takeaway:** Long-context RL plus length penalties lets engineers trade off reasoning accuracy vs. latency cleanly.

### 3. s1: Simple test-time scaling
- **Organization:** Stanford / University of Washington · **arXiv:** https://arxiv.org/abs/2501.19393
- **Official Codebase:** https://github.com/simplescaling/s1
- **Key Findings:** Fine-tuning `Qwen2.5-32B-Instruct` on just **1,000 curated difficult/diverse reasoning traces (`s1K`)** combined with **budget forcing** (appending `"Wait"` at decoding time to extend reflection) surpassed `o1-preview` on MATH and AIME24.
- **Engineering Takeaway:** Data curation quality beats dataset volume; decoding-time budget forcing gives deterministic control over test-time compute.

### 4. LIMO: Less is More for Reasoning
- **Organization:** GAIR-NLP / SJTU · **arXiv:** https://arxiv.org/abs/2502.03387
- **Official Codebase:** https://github.com/GAIR-NLP/LIMO
- **Key Findings:** Challenged the assumption that complex reasoning requires massive post-training datasets by demonstrating strong AIME24/MATH500 gains using only **817 carefully selected training examples** to elicit latent pre-trained reasoning patterns.
- **Engineering Takeaway:** Strong base models already hold deep reasoning priors—invest engineering effort into high-signal exemplars rather than scraping noisy synthetic traces.

### 5. DAPO: An Open-Source LLM Reinforcement Learning System at Scale
- **Organization:** ByteDance Seed / Tsinghua AIR · **arXiv:** https://arxiv.org/abs/2503.14476
- **Official Codebase:** https://github.com/BytedTsinghua-SIA/DAPO
- **Key Findings:** Introduced **Decoupled Clip and Dynamic Sampling Policy Optimization** (`Clip-Higher`, `Dynamic Sampling`, `Token-Level Policy Gradient Loss`, and `Overlong Reward Shaping`), reaching **50 points on AIME 2024** from `Qwen2.5-32B` in half the training steps while open-sourcing the full `verl`-based RL recipe.
- **Engineering Takeaway:** Standard GRPO suffers from entropy collapse and zero-gradient batches; DAPO's four fixes are now standard best practices for stable LLM RL.

---

## Part 2 — Frontier Open Models & Efficient Architectures

### 6. DeepSeek-V3 Technical Report
- **Organization:** DeepSeek-AI · **arXiv:** https://arxiv.org/abs/2412.19437
- **Official Codebase:** https://github.com/deepseek-ai/DeepSeek-V3
- **Key Findings:** A **671B-parameter MoE** (37B active per token) trained on 14.8T tokens using **Multi-head Latent Attention (MLA)**, auxiliary-loss-free load balancing, Multi-Token Prediction (MTP), and FP8 mixed-precision training for ~2.788M H800 GPU hours (~$5.6M compute).
- **Engineering Takeaway:** Sparse MoE + compressed KV-cache attention (MLA) + FP8 cuts both training and serving costs by an order of magnitude without sacrificing frontier quality.

### 7. Qwen3 Technical Report
- **Organization:** Alibaba Qwen Team · **arXiv:** https://arxiv.org/abs/2505.09388
- **Official Codebase:** https://github.com/QwenLM/Qwen3
- **Key Findings:** Unified **thinking mode** (deep multi-step reasoning) and **non-thinking mode** (fast direct replies) inside a single Apache 2.0 model family (0.6B–235B dense & MoE) with a dynamic thinking budget and support for **119 languages**.
- **Engineering Takeaway:** Eliminates maintaining separate reasoning vs. chat deployments—route simple queries fast and allocate thinking tokens only to hard problems.

### 8. Gemma 3 Technical Report
- **Organization:** Google DeepMind · **arXiv:** https://arxiv.org/abs/2503.19786
- **Official Codebase:** https://github.com/google-gemini/gemma_pytorch
- **Key Findings:** Compact open weights (1B–27B) adding native vision understanding, **128K context**, and a **5:1 local-to-global interleaved attention ratio** that dramatically slashes KV-cache memory explosion on long prompts.
- **Engineering Takeaway:** Interleaving sliding-window local attention with periodic global attention is one of the cleanest ways to fit 128K-context multimodal models onto a single GPU.

### 9. Titans: Learning to Memorize at Test Time
- **Organization:** Google Research · **arXiv:** https://arxiv.org/abs/2501.00663
- **Official Codebase:** *No official Google repository released (architecture & equations published in paper).*
- **Key Findings:** Introduced a **neural long-term memory module** that updates its own weights at test time using a gradient-based "surprise" metric (momentum + forgetting gate), scaling effectively beyond **2M+ token contexts** on Needle-in-a-Haystack tasks.
- **Engineering Takeaway:** Signals a post-Transformer direction where test-time weight updates replace unbounded KV-cache growth for ultra-long sequences.

### 10. Native Sparse Attention (NSA): Hardware-Aligned and Natively Trainable Sparse Attention
- **Organization:** DeepSeek-AI · **arXiv:** https://arxiv.org/abs/2502.11089
- **Official Codebase:** *No official DeepSeek repo; open Triton kernel reference at https://github.com/fla-org/native-sparse-attention*
- **Key Findings:** Combines coarse-grained token compression, fine-grained block selection, and sliding-window attention in a hardware-aligned Triton kernel—delivering up to **9x–11x decoding speedup at 64K context** while matching or beating full attention.
- **Engineering Takeaway:** Sparse attention works best when co-designed with GPU Tensor Core block layouts and trained end-to-end rather than bolted on post-hoc.

---

## Part 3 — AI Agents, Memory & Inference Optimization

### 11. Search-R1: Training LLMs to Reason and Leverage Search Engines with RL
- **Organization:** UIUC / Jin et al. · **arXiv:** https://arxiv.org/abs/2503.09516
- **Official Codebase:** https://github.com/PeterGriffinJin/Search-R1
- **Key Findings:** Trained LLMs via RL (PPO/GRPO with retrieved-token loss masking) to autonomously decide *when* and *what* to query from a live search engine during multi-turn reasoning, boosting multi-hop QA accuracy significantly over static RAG baselines.
- **Engineering Takeaway:** Masking retrieved external tokens out of the RL policy gradient prevents training instability when teaching agents to call external tools.

### 12. HippoRAG 2: From RAG to Memory — Non-Parametric Continual Learning for LLMs
- **Organization:** Ohio State University NLP · **arXiv:** https://arxiv.org/abs/2502.14802
- **Official Codebase:** https://github.com/OSU-NLP-Group/HippoRAG
- **Key Findings:** Upgraded neurobiologically inspired Graph-RAG by combining dense passage retrieval with Personalized PageRank over a schema-less knowledge graph, achieving strong gains on multi-hop reasoning and associative memory without losing single-hop recall.
- **Engineering Takeaway:** Hybrid dense + graph traversal solves the multi-hop blind spot of flat vector databases for agentic memory.

### 13. A-MEM: Agentic Memory for LLM Agents
- **Organization:** Rutgers / Xu et al. · **arXiv:** https://arxiv.org/abs/2502.12110
- **Official Codebase:** https://github.com/agiresearch/A-mem
- **Key Findings:** Modeled agent memory after the **Zettelkasten** note-taking method—automatically generating structured notes (keywords, tags, context), linking related memories dynamically, and evolving older memories as new experiences arrive.
- **Engineering Takeaway:** Static append-only memory stores degrade over time; self-organizing linked notes keep long-running agents coherent.

### 14. MIRIX: Multi-Agent Memory System for LLM-Based Agents
- **Organization:** Wang & Chen · **arXiv:** https://arxiv.org/abs/2507.07957 (MIRIX-2.0: https://arxiv.org/abs/2611.12068)
- **Official Codebase:** https://github.com/Mirix-AI/MIRIX
- **Key Findings:** Partitioned agent memory into **six specialized memory stores** (Core, Episodic, Semantic, Procedural, Resource, Knowledge Vault) coordinated by dedicated memory agents—achieving up to **99.9% storage reduction** over raw screenshot histories while beating RAG baselines on ScreenshotVQA and LOCOMO.
- **Engineering Takeaway:** Separate procedural/episodic/semantic memory stores outperform monolithic vector indexes for multimodal personal and desktop agents.

### 15. OpenHands: An Open Platform for AI Software Developers as Generalist Agents
- **Organization:** All Hands AI / CMU · **arXiv:** https://arxiv.org/abs/2407.16741 (SDK: https://arxiv.org/abs/2511.03690)
- **Official Codebase:** https://github.com/OpenHands/OpenHands
- **Key Findings:** Established an open, sandboxed event-stream architecture and composable SDK for software engineering agents capable of editing code, running shells, browsing docs, and coordinating multi-agent tasks across SWE-bench and real repositories.
- **Engineering Takeaway:** Sandboxed execution, deterministic event logs, and clean tool abstractions matter as much as the underlying LLM for coding agent reliability.

---

## Part 4 — Inference Scaling, Multimodal, Diffusion LLMs, Open Training & Safety

### 16. Deep Think with Confidence (DeepConf)
- **Organization:** Meta AI · **arXiv:** https://arxiv.org/abs/2508.15260
- **Official Codebase:** https://github.com/facebookresearch/deepconf
- **Key Findings:** Used internal token-level log-probability confidence signals to prune low-quality reasoning traces early during parallel test-time scaling—cutting generated tokens by up to **84.7%** while matching or beating brute-force majority voting on AIME benchmarks.
- **Engineering Takeaway:** Confidence-weighted early stopping gives an immediate, training-free speedup for test-time scaling pipelines.

### 17. Qwen3-VL Technical Report
- **Organization:** Alibaba Qwen Team · **arXiv:** https://arxiv.org/abs/2511.21631
- **Official Codebase:** https://github.com/QwenLM/Qwen3-VL
- **Key Findings:** Native **256K-context** vision-language models (2B–235B) introducing **Interleaved-MRoPE**, **DeepStack** multi-level ViT fusion, explicit textual timestamp grounding for video, and square-root reweighting to prevent text-capability erosion.
- **Engineering Takeaway:** Strong multimodal models no longer have to sacrifice pure-text reasoning—making a single VLM viable for GUI agents, document OCR, and coding.

### 18. LLaDA: Large Language Diffusion Models
- **Organization:** GSAI / Renmin University · **arXiv:** https://arxiv.org/abs/2502.09992
- **Official Codebase:** https://github.com/ML-GSAI/LLaDA
- **Key Findings:** Trained an **8B masked diffusion language model** from scratch on 2.3T tokens that rivals autoregressive `Llama 3 8B` in in-context learning and instruction following while naturally overcoming the "reversal curse" via bidirectional context.
- **Engineering Takeaway:** Masked diffusion models are emerging as a viable non-autoregressive alternative with native parallel decoding and bidirectional reasoning.

### 19. 2 OLMo 2 Furious
- **Organization:** Allen Institute for AI (AI2) · **arXiv:** https://arxiv.org/abs/2501.00656
- **Official Codebase:** https://github.com/allenai/OLMo
- **Key Findings:** Released fully open 7B/13B/32B models—weights, **data mixtures, training code, intermediate checkpoints, and post-training RLVR recipes**—identifying exact stability fixes (QK-norm, z-loss, RMSNorm placement) that eliminate mid-training loss spikes.
- **Engineering Takeaway:** The gold-standard open engineering blueprint for teams training or continually pre-training their own domain models.

### 20. Constitutional Classifiers: Defending Against Universal Jailbreaks Across Thousands of Hours of Red Teaming
- **Organization:** Anthropic · **arXiv:** https://arxiv.org/abs/2501.18837 *(see also OpenAI's Deliberative Alignment: https://arxiv.org/abs/2412.16339)*
- **Official Codebase:** *No public weights/code released (methodology & red-team evaluation published in paper).*
- **Key Findings:** Trained lightweight input/output safeguard classifiers on synthetic data generated from natural-language safety constitutions—blocking **95%+ of universal jailbreak attempts** across 3,000+ hours of human red-teaming with only ~0.38% increase in benign refusals and ~24% inference overhead.
- **Engineering Takeaway:** Decoupled constitutional guardrails let production AI teams update safety policies rapidly without re-training the core foundation model.
