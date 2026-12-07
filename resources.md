---
layout: default
title: 자료실
project_repository_url: ''
---

[홈페이지로 가기](./)

# 자료실

## 설계 문서

- [알까기 로봇(R-bot)의 설계 (PDF)](https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE09353902)

## GitHub

{% assign repository_url = page.project_repository_url | default: site.github.repository_url %}
{% if repository_url and repository_url != empty %}
[알까봇 프로젝트 저장소]({{ repository_url }})
{% else %}
프로젝트의 GitHub 주소는 추후 공개합니다.
{% endif %}
