function checkEmails() {
    const emails = document.querySelectorAll("span.bog"); // Gmail subject selector
  
    emails.forEach(email => {
      const text = email.innerText.toLowerCase();
  
      if (
        text.includes("interview") ||
        text.includes("opportunity") ||
        text.includes("hr")
      ) {
        chrome.runtime.sendMessage({
          type: "IMPORTANT_EMAIL",
          text: text
        });
      }
    });
  }
  
  // Run every 10 seconds
  setInterval(checkEmails, 10000);