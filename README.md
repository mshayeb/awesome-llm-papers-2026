# TOP 20 AI & LLM RESEARCH PAPERS (2025–2026)

**Author:** Mohammed Alshayeb (<mshayeb@gmail.com>)  
**Repository:** https://github.com/mshayeb/awesome-llm-papers-2026

<p align="center">
  <a href="https://github.com/mshayeb/awesome-llm-papers-2026">
    <img src="assets/linkedin-poster.jpg" alt="TOP 20 AI & LLM RESEARCH PAPERS (2025–2026)" width="420" />
  </a>
</p>

A curated, visual engineering digest of the **20 most influential AI, LLM, and ML research papers** from arXiv—summarizing each paper's core method, verified findings, engineering takeaways, and direct links to the authors' official codebases. *(No synthetic code generated—every codebase link points directly to the official repository released with the paper.)*

---

## Materials Included

| Path | Description |
| --- | --- |
| `book/top-20-llm-papers-2026.pdf` | Complete 20-page visual landscape PDF with clickable `arXiv` and official GitHub links. |
| `book/index.html` | Interactive HTML/CSS visual handbook with sidebar navigation and Print-to-PDF export. |
| `papers/papers-catalog.md` | Full Markdown digest of all 20 papers for fast reading directly on GitHub. |
| `assets/linkedin-poster.pdf` | Clickable LinkedIn cover poster PDF linking directly to `https://github.com/mshayeb/awesome-llm-papers-2026`. |
| `assets/linkedin-poster.jpg` | High-resolution LinkedIn cover poster image with full `https://` URL. |
| `assets/linkedin-papers-summary-poster.png` | Retina 2400×3000 LinkedIn cheat-sheet poster showing all 20 papers + 1-line summaries. |
| `assets/linkedin-papers-summary-poster.pdf` | Clickable 1-page PDF cheat-sheet poster (40 clickable arXiv links + clickable GitHub URL). |

### Preview the Interactive Visual Handbook Locally
```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory book
# Open http://127.0.0.1:8000
```

---

## Master Table — Top 20 Verified Papers

### Part 1 — Reasoning & Test-Time Scaling
| # | Paper | Org | arXiv | Official Codebase | Key Finding |
| --- | --- | --- | --- | --- | --- |
| 01 | **DeepSeek-R1** | DeepSeek-AI | [2501.12948](https://arxiv.org/abs/2501.12948) | [deepseek-ai/DeepSeek-R1](https://github.com/deepseek-ai/DeepSeek-R1) | Emergent self-verification & long CoT via pure GRPO RL; strong distilled dense models. |
| 02 | **Kimi k1.5** | Moonshot AI | [2501.12599](https://arxiv.org/abs/2501.12599) | [MoonshotAI/Kimi-k1.5](https://github.com/MoonshotAI/Kimi-k1.5) | 128K long-context RL + long-to-short CoT compression without MCTS. |
| 03 | **s1: Simple test-time scaling** | Stanford / UW | [2501.19393](https://arxiv.org/abs/2501.19393) | [simplescaling/s1](https://github.com/simplescaling/s1) | 1,000 curated traces (`s1K`) + budget forcing beats `o1-preview` on MATH/AIME24. |
| 04 | **LIMO: Less is More for Reasoning** | GAIR-NLP | [2502.03387](https://arxiv.org/abs/2502.03387) | [GAIR-NLP/LIMO](https://github.com/GAIR-NLP/LIMO) | Only 817 curated examples elicit strong mathematical reasoning from base models. |
| 05 | **DAPO** | ByteDance Seed / Tsinghua | [2503.14476](https://arxiv.org/abs/2503.14476) | [BytedTsinghua-SIA/DAPO](https://github.com/BytedTsinghua-SIA/DAPO) | 4 GRPO fixes (`Clip-Higher`, Dynamic Sampling, Token-Level Loss, Overlong Shaping) hit 50 on AIME24. |

### Part 2 — Frontier Open Models & Efficient Architectures
| # | Paper | Org | arXiv | Official Codebase | Key Finding |
| --- | --- | --- | --- | --- | --- |
| 06 | **DeepSeek-V3 Technical Report** | DeepSeek-AI | [2412.19437](https://arxiv.org/abs/2412.19437) | [deepseek-ai/DeepSeek-V3](https://github.com/deepseek-ai/DeepSeek-V3) | 671B MoE (37B active) + MLA + FP8 trained on 14.8T tokens in 2.788M H800 GPU hours. |
| 07 | **Qwen3 Technical Report** | Alibaba Qwen | [2505.09388](https://arxiv.org/abs/2505.09388) | [QwenLM/Qwen3](https://github.com/QwenLM/Qwen3) | Unified thinking/non-thinking modes (0.6B–235B) + 119 languages under Apache 2.0. |
| 08 | **Gemma 3 Technical Report** | Google DeepMind | [2503.19786](https://arxiv.org/abs/2503.19786) | [google-gemini/gemma_pytorch](https://github.com/google-gemini/gemma_pytorch) | 1B–27B multimodal + 128K context via 5:1 local-to-global interleaved attention. |
| 09 | **Titans: Learning to Memorize at Test Time** | Google Research | [2501.00663](https://arxiv.org/abs/2501.00663) | *Paper specification only* | Surprise-driven neural long-term memory scaling past 2M+ token contexts. |
| 10 | **Native Sparse Attention (NSA)** | DeepSeek-AI | [2502.11089](https://arxiv.org/abs/2502.11089) | [fla-org/native-sparse-attention](https://github.com/fla-org/native-sparse-attention) | Hardware-aligned trainable sparse attention delivering 9x–11x decoding speedup at 64K. |

### Part 3 — AI Agents & Cognitive Memory
| # | Paper | Org | arXiv | Official Codebase | Key Finding |
| --- | --- | --- | --- | --- | --- |
| 11 | **Search-R1** | UIUC | [2503.09516](https://arxiv.org/abs/2503.09516) | [PeterGriffinJin/Search-R1](https://github.com/PeterGriffinJin/Search-R1) | RL search-engine interaction with retrieved-token loss masking (+20–40% multi-hop QA). |
| 12 | **HippoRAG 2** | Ohio State NLP | [2502.14802](https://arxiv.org/abs/2502.14802) | [OSU-NLP-Group/HippoRAG](https://github.com/OSU-NLP-Group/HippoRAG) | Dense passages + knowledge graph Personalized PageRank for continual associative memory. |
| 13 | **A-MEM: Agentic Memory** | Rutgers | [2502.12110](https://arxiv.org/abs/2502.12110) | [agiresearch/A-mem](https://github.com/agiresearch/A-mem) | Zettelkasten-inspired self-organizing, dynamically evolving agent memory network. |
| 14 | **MIRIX** | Wang & Chen | [2507.07957](https://arxiv.org/abs/2507.07957) | [Mirix-AI/MIRIX](https://github.com/Mirix-AI/MIRIX) | 6 typed memory stores + multi-agent routing; 99.9% storage reduction on multimodal recall. |
| 15 | **OpenHands** | All Hands AI / CMU | [2407.16741](https://arxiv.org/abs/2407.16741) | [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | Open sandboxed event-stream platform & Software Agent SDK ([2511.03690](https://arxiv.org/abs/2511.03690)). |

### Part 4 — Inference Pruning, Multimodal, Diffusion, Open Training & Safety
| # | Paper | Org | arXiv | Official Codebase | Key Finding |
| --- | --- | --- | --- | --- | --- |
| 16 | **Deep Think with Confidence (DeepConf)** | Meta AI | [2508.15260](https://arxiv.org/abs/2508.15260) | [facebookresearch/deepconf](https://github.com/facebookresearch/deepconf) | Early trace pruning via token log-prob confidence cuts reasoning tokens by up to 84.7%. |
| 17 | **Qwen3-VL Technical Report** | Alibaba Qwen | [2511.21631](https://arxiv.org/abs/2511.21631) | [QwenLM/Qwen3-VL](https://github.com/QwenLM/Qwen3-VL) | Native 256K VLM with Interleaved-MRoPE, DeepStack ViT fusion, and zero text erosion. |
| 18 | **LLaDA: Large Language Diffusion Models** | GSAI / Renmin Univ. | [2502.09992](https://arxiv.org/abs/2502.09992) | [ML-GSAI/LLaDA](https://github.com/ML-GSAI/LLaDA) | 8B masked diffusion LLM matching Llama 3 8B while overcoming the reversal curse. |
| 19 | **2 OLMo 2 Furious** | AllenAI (AI2) | [2501.00656](https://arxiv.org/abs/2501.00656) | [allenai/OLMo](https://github.com/allenai/OLMo) | Fully open 7B–32B weights, data, code, and loss-spike stability fixes (QK-norm, z-loss). |
| 20 | **Constitutional Classifiers** | Anthropic | [2501.18837](https://arxiv.org/abs/2501.18837) | *Safety methodology paper* | Blocks 95%+ of universal jailbreaks across 3,000+ red-team hours (~0.38% refusal delta). |

---

## License
MIT — Copyright (c) 2026 Mohammed Alshayeb (<mshayeb@gmail.com>). See [LICENSE](LICENSE).
