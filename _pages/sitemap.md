---
layout: profile
title: Sitemap
permalink: /sitemap/
redirect_from:
  - /page-archive/
  - /collection-archive/
  - /year-archive/
  - /categories/
  - /tags/
  - /portfolio/
  - /talks/
  - /wordpress/blog-posts/
---
<h1>Sitemap</h1>

<ul>
  {% for item in site.data.navigation.main %}
    <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a></li>
  {% endfor %}
</ul>

{% for group in site.collections %}
{% if group.label == 'publications' or group.label == 'teaching' %}
<h2>{{ group.label | capitalize }}</h2>
<ul>
  {% for entry in group.docs reversed %}
    <li><a href="{{ entry.url | relative_url }}">{{ entry.title | escape }}</a></li>
  {% endfor %}
</ul>
{% endif %}
{% endfor %}

[XML sitemap]({{ '/sitemap.xml' | relative_url }})
