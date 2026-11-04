---
layout: page
permalink: /presentations/
title: Presentations
description: Talks and posters from conferences, seminars, and workshops.
nav: true
nav_order: 7
---

<!-- _pages/presentations.md -->

<!--
To add a new talk or poster, edit _data/presentations.yml — see the comments
at the top of that file. You shouldn't need to touch this page. Shared list
styling lives in _sass/_base.scss (search "Simple list pages").
-->

<div class="presentations">
<!-- Topics are shown in the order they appear in _data/presentations.yml;
     put the most recent topic first. Items within a topic are sorted by date. -->
{% for topic in site.data.presentations %}
  <div class="simple-section">
    <h3>{{ topic.topic }}</h3>
    {% assign sorted_items = topic.items | sort: "date" | reverse %}
    <ul class="simple-list">
      {% for item in sorted_items %}
        {% if item.type == "Poster" %}{% assign file_label = "poster" %}{% else %}{% assign file_label = "slides" %}{% endif %}
        <li>
          <div class="simple-item-title">
            {%- if item.event_url -%}
              <a href="{{ item.event_url }}" target="_blank" rel="noopener">{{ item.event }}</a>
            {%- else -%}
              {{ item.event }}
            {%- endif -%}, {{ item.location }}
          </div>
          <div class="simple-item-meta">
            {{ item.date | date: "%B %Y" }} &middot; {{ item.type }} &middot;
            <a href="{{ item.file | prepend: '/presentations/' | relative_url }}" target="_blank" rel="noopener">{{ file_label }}</a>
          </div>
        </li>
      {% endfor %}
    </ul>
  </div>
{% endfor %}
</div>
