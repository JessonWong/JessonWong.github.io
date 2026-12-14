---
title: "Safety Offset Learning: When Benign Fine-Tuning Misaligns LLMs"
authors: "**Jesson Wang**, Zhanhao Hu, Minghao Lin, Yuchen Wu, Aylin Caliskan, Mengyuan Li"
permalink: /publication/safety-offset-learning
date: 2026-10-19
venue: arXiv preprint
arxiv: "2610.25611"
key: wang2026safety
figure:
  file: offset
  width: 1484
  height: 472
  label: Figure 2
  source: https://arxiv.org/pdf/2610.25611v1#page=3
  alt: "A change from refusal to compliance on benign instructions carries over to harmful requests after fine-tuning."
equal_contributors: 2
featured: true
excerpt: "Teaching a model to answer harmless questions it initially refuses can also make it more likely to answer harmful ones."
---

Can a training set made entirely of harmless questions and answers weaken a language model’s safety training? We studied examples where the model initially refuses a benign request, but the training example rewards it for answering.

Across three models, we found that this change in behavior can carry over to harmful requests. Two factors mattered together. The model had to be strongly inclined to refuse the original request, and it had to lack a simple surface cue that would let it treat the training examples as a special case. Our SafeOff dataset lets researchers test how these two factors interact.
