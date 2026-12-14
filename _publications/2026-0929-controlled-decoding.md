---
title: "Controlled Decoding Attacks on Black-Box LLMs"
authors: "**Jesson Wang**, Shawn Li, Wei Yang, Franck Dernoncourt, Ryan A. Rossi, Charith Peris, Yue Zhao"
permalink: /publication/controlled-decoding
date: 2026-09-29
venue: arXiv preprint
arxiv: "2609.36956"
key: wang2026controlled
figure:
  file: decoding-fig1
  width: 2752
  height: 1536
  label: Figure 1
  source: https://arxiv.org/pdf/2609.36956v2#page=2
  alt: "Overview of BlindBias showing how a local controller interacts with a text-only language model API during generation."
equal_contributors: 2
featured: true
excerpt: "We found that a few decisions during generation can change whether a model refuses a request, even when the API returns only text."
---

What can we learn about a language model’s safety from the text it returns? We studied APIs that let users sample multiple continuations of a partial response but keep token probabilities private.

In our experiments, a small fraction of generation steps accounted for much of the difference between refusals and harmful responses. We tested this observation across four model endpoints and three benchmarks. The results show why safety evaluations should account for the ways users can interact with a deployed model.
