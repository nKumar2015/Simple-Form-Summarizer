const OPENAI_API_KEY = 'OPENAI_API_KEY';
const SLACK_WEBHOOK_URL = 'SLACK_WEBHOOK_URL';

function onFormSubmit(e) {
  // Get all answers from the form submission
  const formData = e.values.slice(1).join("\n");

  // Get AI summary
  const summary = getSummary(formData);

  // Send summary to Slack
  sendToSlack(summary);
}

function getSummary(text) {
  const payload = {
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Summarize the following Google Form response in 2-3 sentences." },
      { role: "user", content: text }
    ],
    max_tokens: 100
  };

  const response = UrlFetchApp.fetch("https://api.openai.com/v1/chat/completions", {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: `Bearer ${OPENAI_API_KEY}` },
    payload: JSON.stringify(payload)
  });

  return JSON.parse(response.getContentText()).choices[0].message.content.trim();
}

function sendToSlack(message) {
  const payload = { text: `📋 New Form Summary:\n${message}` };
  UrlFetchApp.fetch(SLACK_WEBHOOK_URL, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload)
  });
}
