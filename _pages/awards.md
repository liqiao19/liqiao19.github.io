---
layout: archive
title: "Honors & Awards"
permalink: /awards/
author_profile: true
---

{% include base_path %}

<div class="subpage-wrap">
  <ul class="timeline-list">
    {% for award in site.data.awards %}
    <li class="timeline-item">
      <span class="timeline-date">{{ award.date }}</span>
      <div class="timeline-title">
        {{ award.title }}
      </div>
    </li>
    {% endfor %}
  </ul>
</div>
