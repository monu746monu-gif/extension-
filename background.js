chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "IMPORTANT_EMAIL") {
      chrome.notifications.create({
        type: "basic",
        iconUrl: "https://mail.google.com/mail/u/0/#inbox/FMfcgZxLmRzBjdnrB",
        title: "Important Email 🚨",
        message: message.text
      });
    }
  });