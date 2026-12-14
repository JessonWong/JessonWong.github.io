---
title: "Controlled Decoding Attacks on Black-Box LLMs"
authors: "**Jesson Wang**, Shawn Li, Wei Yang, Franck Dernoncourt, Ryan A. Rossi, Charith Peris, Yue Zhao"
permalink: /publication/controlled-decoding
date: 2026-09-29
venue: arXiv preprint
arxiv: "2609.36956"
key: wang2026controlled
figure: decoding
featured: true
excerpt: "We found that a few decisions during generation can change whether a model refuses a request, even when the API returns only text."
---

What can we learn about a language model’s safety from the text it returns? We studied APIs that let users sample multiple continuations of a partial response but keep token probabilities private.

In our experiments, a small fraction of generation steps accounted for much of the difference between refusals and harmful responses. We tested this observation across four model endpoints and three benchmarks. The results show why safety evaluations should account for the ways users can interact with a deployed model.
