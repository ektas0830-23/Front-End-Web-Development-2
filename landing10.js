// OPEN EMAIL POPUP
function openMail(type) {
  const popup = document.getElementById("emailPopup");
  popup.style.display = "flex";

  const title = document.getElementById("popupTitle");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  if (type === "demo") {
    title.innerText = "Book a Demo";
    subject.value = "Demo Booking Request";
    message.value =
      "Hello Team,\n\nI would like to book a demo for your course.\n\nThanks & Regards";
  }

  if (type === "apply") {
    title.innerText = "Apply Now";
    subject.value = "Course Application";
    message.value =
      "Hello Team,\n\nI want to apply for the course. Please guide me further.\n\nThanks & Regards";
  }
}

// CLOSE POPUP
function closeMail() {
  document.getElementById("emailPopup").style.display = "none";
}

// SEND MAIL USING MAILTO
function sendMail() {
  const to = document.getElementById("to").value;
  const cc = document.getElementById("cc").value;
  const bcc = document.getElementById("bcc").value;
  const subject = encodeURIComponent(
    document.getElementById("subject").value
  );
  const body = encodeURIComponent(
    document.getElementById("message").value
  );

  let mailUrl = `mailto:${to}?subject=${subject}&body=${body}`;

  if (cc) mailUrl += `&cc=${cc}`;
  if (bcc) mailUrl += `&bcc=${bcc}`;

  window.location.href = mailUrl;
}
