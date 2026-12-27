---
layout: archive
title: "Selected Granted Patents"
permalink: /patents/
author_profile: true
---

{% include base_path %}

<div class="subpage-wrap">
  <div class="modern-card-list">
    {% for patent in site.data.patents %}
    <div class="modern-card">
      <div class="modern-card-top">
        <span class="badge-mono">{{ patent.number }}</span>
        <span class="timeline-date">{{ patent.date }}</span>
      </div>
      <h2 class="modern-card-title">{{ patent.title }}</h2>
      <p class="modern-card-meta">
        {{ patent.type }} · {{ patent.role }}
      </p>
    </div>
    {% endfor %}
  </div>
</div>
