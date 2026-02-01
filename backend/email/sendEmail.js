require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SENDER_EMAIL,
    pass: process.env.SENDER_APP_PASSWORD,
  },
});

async function sendPreviewEmail() {
  const day = 1; // preview day
  const message =
    "You’ve made it through so much already. Be proud of how far you’ve come — and gentle with where you’re going.";

  const htmlContent = `
    <div style="background:#FFF4F7; padding:40px; font-family:Arial, sans-serif;">
      <div style="
        max-width:420px;
        margin:0 auto;
        background:#FFFFFF;
        border-radius:24px;
        padding:28px;
        text-align:center;
        box-shadow:0 20px 40px rgba(0,0,0,0.08);
      ">
        <p style="color:#B8B5E5;">Day ${day} of 25</p>

        <h2 style="color:#2E2E2E;">You’ve lived 25 years.</h2>

        <p style="color:#6B6B6B; line-height:1.6;">
          ${message}
        </p>

        <p style="margin-top:20px;">
          <a href="http://localhost:5173" style="color:#B8B5E5;">
            Open today’s page
          </a>
        </p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.SENDER_EMAIL,
    to: process.env.SENDER_EMAIL, // send to yourself for preview
    subject: "A small reminder for you 🤍",
    html: htmlContent,
  });

  console.log("Preview email sent successfully 💌");
}

module.exports = { sendPreviewEmail };
