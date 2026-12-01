export async function submitContactInquiry(payload) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data?.ok) {
    throw new Error(
      data?.error ||
        "Unable to send your message right now. Please try again or email apexion.space@gmail.com."
    );
  }

  return data;
}
