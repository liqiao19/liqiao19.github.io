---
layout: archive
title: "Academic Services"
permalink: /academic-services/
author_profile: true
---

{% include base_path %}

<div class="subpage-wrap">
  {% for section in site.data.academic_services %}
  <h2 class="section-title">{{ section.section }}</h2>
  <div class="modern-card-list">
    {% for item in section.items %}
    <div class="modern-card{% if item.certificate %} with-certificate{% endif %}"{% if item.anchor %} id="{{ item.anchor }}"{% endif %}>
      <div>
        <span class="badge-neutral">{{ item.role }}</span>
        <p class="modern-card-desc">{{ item.description }}</p>
        {% if item.award %}<span class="publication-highlight">{{ item.award }}</span>{% endif %}
      </div>
      {% if item.certificate %}
      <a class="service-certificate" href="{{ item.certificate | relative_url }}">
        <img src="{{ item.certificate | relative_url }}" alt="Li Qiao, {{ item.description | escape }}, {{ item.award | escape }}">
        View certificate
      </a>
      {% endif %}
    </div>
    {% endfor %}
  </div>
  {% endfor %}
</div>
