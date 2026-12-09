---
layout: default
title: 연암공대 로봇알까기대회
registration_email: jblee@yc.ac.kr
---

<h1 class="competition-title">연암공대 로봇알까기대회</h1>

두 대의 로봇이 미니 바둑판에서 바둑돌을 튕겨 맞붙습니다. 리그전으로 4강을 선발한 뒤 토너먼트로 순위를 결정합니다.

**2027년 봄 대동제 기간 중**

<link rel="stylesheet" href="assets/registration.css">

<div class="competition-poster">
  <img src="assets/robot-alkkagi-poster-yeonam-qr.png"
       alt="연암공대 로봇알까기대회 홍보 포스터">
</div>

<section id="registration" class="competition-registration" aria-labelledby="registration-title" tabindex="-1">
  <h2 id="registration-title">참가 신청 양식</h2>
  <form id="registration-form" action="mailto:{{ page.registration_email | escape }}" method="post" enctype="text/plain">
    <label for="team-name">팀명</label>
    <input id="team-name" name="team_name" type="text" pattern=".*\S.*" required>
    <label for="team-size">팀원 수</label>
    <input id="team-size" name="team_size" type="number" min="1" step="1" inputmode="numeric" required>
    <fieldset>
      <legend>팀장 연락처</legend>
      <label for="leader-email">이메일</label>
      <input id="leader-email" name="leader_email" type="email" autocomplete="email" required>
      <label for="leader-phone">핸드폰번호</label>
      <input id="leader-phone" name="leader_phone" type="tel" autocomplete="tel" pattern=".*[0-9].*" required>
    </fieldset>
    <label for="department">소속학과</label>
    <input id="department" name="department" type="text" pattern=".*\S.*" required>
    <p>‘완료’를 누르면 입력한 내용이 메일 앱에 채워집니다. 받는 주소는
      <a href="mailto:{{ page.registration_email | escape }}">{{ page.registration_email | escape }}</a>입니다.
      메일 앱에서 전송해 주세요.</p>
    <div class="competition-registration-actions">
      <button type="submit" class="competition-registration-submit">완료</button>
      <a href="#registration-open" class="competition-registration-close">취소</a>
    </div>
  </form>
</section>

<div class="competition-registration-entry">
  <a id="registration-open" class="competition-registration-link" href="#registration">참가신청</a>
</div>

<script src="assets/registration.js" defer></script>

<h3>궁금한 점은 <a href="mailto:jblee@yc.ac.kr">jblee@yc.ac.kr</a>로 문의바랍니다. </h3>

- [대회 안내](guide.html)
- [경기 규칙·규정](rules.html)
- [참가 현황](teams.html)
- [대회 결과](results.html)
- [자료실](resources.html)
