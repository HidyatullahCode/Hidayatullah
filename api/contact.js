
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed."
    });
  }

  try {
    const { name, email, message } = req.body || {};

    if (
      !name?.trim() ||
      !email?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        message: "Please complete all fields."
      });
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        message: "Email service is not configured."
      });
    }

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: ["hidyatullah602@gmail.com"],
          reply_to: email.trim(),
          subject: `New message from ${name.trim()}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        message: result.message || "Email could not be sent."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Message sent successfully!"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong."
    });
  }
}
