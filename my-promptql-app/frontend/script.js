document.getElementById('sendBtn').addEventListener('click', async () => {
  const message = document.getElementById('inputBox').value;
  if (!message.trim()) {
    alert("Please enter a message first!");
    return;
  }

  const assistantMessageDiv = document.getElementById('assistant-message');
  assistantMessageDiv.textContent = "Thinking...";
  document.getElementById('output').textContent = "";

  try {
    const res = await fetch('/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });

    const data = await res.json();
    document.getElementById('output').textContent = JSON.stringify(data, null, 2);

    let mainMessage = null;

    // Try to extract the most relevant assistant message
    if (data.result?.assistant_actions?.length > 0) {
      mainMessage = data.result.assistant_actions
        .map(action => action.message)
        .filter(Boolean)
        .join("\n\n");
    }

    // Try to get artifact data if available
    if (!mainMessage && data.result?.modified_artifacts?.length > 0) {
      mainMessage = data.result.modified_artifacts
        .map(a => a.data)
        .filter(Boolean)
        .join("\n\n");
    }

    assistantMessageDiv.textContent = mainMessage || "No reply found.";
  } catch (error) {
    assistantMessageDiv.textContent = "Error: " + error.message;
  }
});
