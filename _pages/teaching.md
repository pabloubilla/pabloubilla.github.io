---
layout: page
permalink: /teaching/
title: Teaching
description:
nav: true
nav_order: 6
---

<!-- _pages/teaching.md -->

<!--
To add or edit teaching experience, edit _data/teaching.yml — see the
comments at the top of that file. You shouldn't need to touch this page.
Shared list styling lives in _sass/_base.scss (search "Simple list pages").
-->

Some of the tutorials I have made are uploaded [here](https://www.youtube.com/@pavlocastor/videos), which I'm yet to organize properly.

<div class="teaching">
{% for inst in site.data.teaching %}
  <div class="simple-section">
    <h3>
      {% if inst.institution_url %}
        <a href="{{ inst.institution_url }}" target="_blank" rel="noopener">{{ inst.institution }}</a>
      {% else %}
        {{ inst.institution }}
      {% endif %}
    </h3>
    {% for group in inst.groups %}
      <p class="simple-subhead">
        {{ group.role }}{% if group.period %} <span class="simple-subhead-meta">&middot; {{ group.period }}</span>{% endif %}
      </p>
      <ul class="simple-list compact">
        {% for course in group.courses %}
          <li>
            <div class="simple-item-title">
              {{ course.name }}{% if course.context %}, <em>{{ course.context }}</em>{% endif %}
            </div>
            <div class="simple-item-meta">
              {{ course.date }}
              {% if course.url %}&middot; <a href="{{ course.url }}" target="_blank" rel="noopener">syllabus</a>{% endif %}
              {% if course.slides_url %}&middot; <a href="{{ course.slides_url }}" target="_blank" rel="noopener">materials</a>{% endif %}
              {% if course.video_url %}&middot; <a href="{{ course.video_url }}" target="_blank" rel="noopener">videos</a>{% endif %}
            </div>
          </li>
        {% endfor %}
      </ul>
    {% endfor %}
  </div>
{% endfor %}
</div>
