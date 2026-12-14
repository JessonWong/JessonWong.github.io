---
title: "Controlled Decoding Attacks on Black-Box LLMs"
authors: "**Jesson Wang**, Shawn Li, Wei Yang, Franck Dernoncourt, Ryan A. Rossi, Charith Peris, Yue Zhao"
permalink: /publication/controlled-decoding
date: 2026-09-29
venue: arXiv preprint
arxiv: "2609.36956"
key: wang2026controlled
figure:
  file: decoding
  width: 1564
  height: 956
  label: Figure 2
  source: https://arxiv.org/pdf/2609.36956v2#page=5
  alt: "Across GLM-5 and Qwen3-32B, most tokens show little change in their probability distributions, with large shifts at a few positions."
equal_contributors: 2
featured: true
excerpt: "We found that a few decisions during generation can change whether a model refuses a request, even when the API returns only text."
---

What can we learn about a language model’s safety from the text it returns? We studied APIs that let users sample multiple continuations of a partial response but keep token probabilities private.

In our experiments, a small fraction of generation steps accounted for much of the difference between refusals and harmful responses. We tested this observation across four model endpoints and three benchmarks. The results show why safety evaluations should account for the ways users can interact with a deployed model.
