---
layout: profile
title: Publications
permalink: /publications/
description: Papers and preprints by Jesson (Zhixian) Wang on language model safety, machine learning security and activity recognition.
---

<div class="section-head page-head">
  <h1>Publications</h1>
  <a href="{{ site.author.googlescholar | escape }}">Google Scholar {% include icon.html name="external" %}</a>
</div>
<p class="muted">I publish as Jesson Wang and Zhixian Wang. An asterisk (*) marks equal contributions.</p>

{% assign years = site.publications | reverse | group_by_exp: 'paper', 'paper.date | date: "%Y"' %}
{% for year in years %}
<section class="year">
  <h2>{{ year.name }}</h2>
  {% for paper in year.items %}{% include publication.html %}{% endfor %}
</section>
{% endfor %}
