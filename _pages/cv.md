---
layout: profile
title: CV
permalink: /cv/
description: Education, research experience, publications and teaching of Jesson (Zhixian) Wang.
redirect_from:
  - /resume
---

<article class="cv">
  <div class="section-head page-head">
    <h1>Jesson (Zhixian) Wang</h1>
    <a href="{{ '/assets/jesson_cv.pdf' | relative_url }}" download>{% include icon.html name="download" %} Download PDF</a>
  </div>
  <div class="cv-contact">
    <span>{{ site.author.location }}</span>
    <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
    <a href="{{ '/' | absolute_url }}">jessonwong.github.io</a>
    <a href="https://github.com/{{ site.author.github }}">GitHub</a>
    <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a>
  </div>
  <p>I study how fine-tuning and decoding affect language model safety, and how to interpret changes in model behavior.</p>

  <h2>Education</h2>
  <div class="entry">
    <h3>University of Southern California <span>Jan 2026 – present</span></h3>
    <p>M.S. in Computer Science, expected May 2027</p>
  </div>
  <div class="entry">
    <h3>Wuhan University <span>Sep 2021 – Jun 2025</span></h3>
    <p>B.Eng. in Computer Science · Excellent Exchange Student Scholarship (top 0.4%)</p>
  </div>
  <div class="entry">
    <h3>University of California, Berkeley <span>Jan – May 2024</span></h3>
    <p>Exchange student, Electrical Engineering and Computer Sciences</p>
  </div>

  <h2>Research experience</h2>
  <div class="entry">
    <h3>UC Riverside <span>Jul 2026 – present</span></h3>
    <p>Research intern with <a href="https://profiles.ucr.edu/yue.dong">Yue Dong</a>. I study when language models rely on information in a long prompt and when they draw on knowledge learned during training.</p>
  </div>
  <div class="entry">
    <h3>University of Southern California <span>May 2026 – present</span></h3>
    <p>Research intern with <a href="https://viterbi.usc.edu/directory/faculty/Zhao/Yue">Yue Zhao</a>. I evaluate safety in language models accessed through text-only APIs.</p>
  </div>
  <div class="entry">
    <h3>UC Berkeley <span>Feb 2024 – present</span></h3>
    <p>Research intern with <a href="https://people.eecs.berkeley.edu/~daw/">David Wagner</a> and <a href="https://whothu.github.io/">Zhanhao Hu</a>. I study how decoding and fine-tuning affect refusals. I also developed a lightweight classifier for harmful responses.</p>
  </div>
  <div class="entry">
    <h3>Hong Kong University of Science and Technology <span>Dec 2022 – Jan 2024</span></h3>
    <p>Research intern with Qian Zhang. I worked on backdoor defenses for neural networks and activity recognition on mobile devices.</p>
  </div>

  <h2>Publications and preprints</h2>
  {% for paper in site.publications reversed %}
    <div class="entry">
      <h3><a href="{{ paper.url | relative_url }}">{{ paper.title | escape }}</a> <span>{{ paper.short_venue | default: paper.venue }} · {{ paper.date | date: '%Y' }}</span></h3>
      {{ paper.authors | markdownify }}
    </div>
  {% endfor %}

  <h2>Teaching</h2>
  {% for course in site.teaching reversed %}
    <div class="entry">
      <h3><a href="{{ course.url | relative_url }}">{{ course.title }}</a> <span>{{ course.term }}</span></h3>
      <p>{{ course.type }} · {{ course.venue }}</p>
    </div>
  {% endfor %}

  <h2>Skills</h2>
  <p>Python, C++, PyTorch, Git</p>
</article>
