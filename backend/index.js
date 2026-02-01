require("dotenv").config();
const express = require("express");
const { sendTestEmail } = require("./email/sendEmail");
const cors = require("cors");
const { sendPreviewEmail } = require("./email/sendEmail");
const app = express();
app.use(cors());
const PORT = process.env.PORT;
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});
app.get("/send-test-email", async (req, res) => {
  try {
    await sendPreviewEmail();
    res.send("Preview email sent 💌");
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to send email");
  }
});


app.get("/send-test-email", async (req, res) => {
  try {
    await sendTestEmail();
    res.send("Test email sent 🚀");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to send email");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
function getToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function getBirthdayThisYear() {
  const year = new Date().getFullYear();
  return new Date(
    year,
    process.env.BIRTHDAY_MONTH - 1, // JS months start at 0
    process.env.BIRTHDAY_DAY
  );
}

function daysBetween(date1, date2) {
  const ONE_DAY = 1000 * 60 * 60 * 24;
  return Math.ceil((date2 - date1) / ONE_DAY);
}
app.get("/days-left", (req, res) => {
  const today = getToday();
  const birthday = getBirthdayThisYear();
  const daysLeft = daysBetween(today, birthday);

  res.json({
    today,
    birthday,
    daysLeft,
  });
});
const cron = require("node-cron");
cron.schedule("0 9 * * *", async () => {
  const today = getToday();
  const birthday = getBirthdayThisYear();
  const daysLeft = daysBetween(today, birthday);

  if (today.getDate() < process.env.START_DAY) return;
  if (daysLeft < 0) return;

  if (daysLeft === 0) {
    await sendTestEmail("🎂 Happy Birthday!", "Today is your birthday 🎉");
    return;
  }

  await sendTestEmail(
    `⏳ ${daysLeft} days to go!`,
    `Your birthday is coming up in ${daysLeft} days 🎉`
  );

  console.log("Daily birthday email sent");
});


