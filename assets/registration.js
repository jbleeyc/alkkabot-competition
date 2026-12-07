const registrationForm = document.getElementById("registration-form");

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(registrationForm);
  const fields = [
    ["팀명", "team_name"],
    ["팀원 수", "team_size"],
    ["팀장 이메일", "leader_email"],
    ["팀장 핸드폰번호", "leader_phone"],
    ["소속학과", "department"],
  ];
  const subject = encodeURIComponent("[로봇알까기대회] 참가 신청");
  const body = fields.map(([label, name]) => `${label}: ${data.get(name).trim()}`);
  const message = encodeURIComponent(body.join("\r\n"));

  window.location.href = `${registrationForm.action}?subject=${subject}&body=${message}`;
});
