---
layout: profile
permalink: /
title: "About"
redirect_from:
  - /about/
  - /about.html
---

<section class="intro" aria-labelledby="name">
  <h1 id="name">{{ site.name }}</h1>
  <img class="portrait" src="{{ '/images/jesson-wang.webp' | relative_url }}" width="800" height="800" fetchpriority="high" alt="Jesson Wang in a field with mountains in the background">
  <div class="bio">
    <p>I’m a computer science master’s student at the <a href="https://www.cs.usc.edu/">University of Southern California</a>. My research focuses on <strong>language model safety and alignment</strong>.</p>
    <p>Why can fine-tuning on harmless examples make a model more likely to answer harmful questions? I study when this happens and how to detect changes in model behavior through the APIs developers use.</p>
    <p>I work with <a href="https://viterbi.usc.edu/directory/faculty/Zhao/Yue">Yue Zhao</a> at USC, <a href="https://profiles.ucr.edu/yue.dong">Yue Dong</a> at UC Riverside, and <a href="https://people.eecs.berkeley.edu/~daw/">David Wagner</a> at <a href="https://bair.berkeley.edu/">Berkeley AI Research</a>. I previously worked with Qian Zhang at HKUST and earned my B.Eng. at <a href="https://cs.whu.edu.cn/">Wuhan University</a>.</p>
  </div>
  <div class="contacts">
    <a href="mailto:{{ site.author.email }}">{% include icon.html name="mail" %} Email</a>
    <a href="{{ site.author.googlescholar | escape }}">{% include icon.html name="scholar" %} Google Scholar</a>
    <a href="https://github.com/{{ site.author.github }}">{% include icon.html name="github" %} GitHub</a>
    <a href="{{ '/assets/jesson_cv.pdf' | relative_url }}">{% include icon.html name="file" %} CV (PDF)</a>
  </div>
</section>

<section aria-labelledby="selected">
  <div class="section-head">
    <h2 id="selected">Selected research</h2>
    <a href="{{ '/publications/' | relative_url }}">All publications {% include icon.html name="right" %}</a>
  </div>
  {% for paper in site.publications reversed %}
    {% if paper.featured %}{% include publication.html %}{% endif %}
  {% endfor %}
  <p class="contribution-note">* Equal contribution</p>
</section>

<section class="news" aria-labelledby="news">
  <h2 id="news">News</h2>
  <ul>
    <li><time datetime="2026-10">Oct 2026</time><span>We released <a href="https://arxiv.org/abs/2610.25611">Safety Offset Learning</a>, our study of safety loss during benign fine-tuning.</span></li>
    <li><time datetime="2026-09">Sep 2026</time><span>I joined the teaching team for <a href="{{ '/teaching/2026-fall-csci-566' | relative_url }}">CSCI 566</a>, USC’s graduate deep learning course.</span></li>
    <li><time datetime="2026-01">Jan 2026</time><span><a href="{{ '/publication/2025-0517-juli' | relative_url }}">JULI</a> was accepted at ICLR 2026.</span></li>
    <li><time datetime="2025-03">Mar 2025</time><span>Our work on mobile activity recognition, <a href="{{ '/publication/2025-0304-mobhar' | relative_url }}">MobHAR</a>, appeared in ACM IMWUT.</span></li>
    <li><time datetime="2024-10">Oct 2024</time><span>IEEE TDSC accepted <a href="{{ '/publication/2024-1001-artemis' | relative_url }}">ARTEMIS</a>, our paper on backdoor defenses.</span></li>
  </ul>
</section>
