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
    <div class="modern-card">
      <div class="modern-card-top">
        <span class="badge-neutral">{{ item.role }}</span>
      </div>
      <p class="modern-card-desc">{{ item.description }}</p>
    </div>
    {% endfor %}
  </div>
  {% endfor %}
</div>
