"use server";

export async function submitRSVP(formData: FormData) {
  const email = formData.get("email") as string;

  if (!email || !email.includes("@")) {
    return { success: false, message: "Invalid email address" };
  }

  const AIRTABLE_TOKEN = process.env.AIRTABLE_API_TOKEN!;
  const BASE_ID = process.env.AIRTABLE_BASE_ID!;
  const TABLE_NAME = process.env.AIRTABLE_TABLE_NAME!;

  const url = `https://api.airtable.com/v0/${BASE_ID}/${TABLE_NAME}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${AIRTABLE_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        records: [
          {
            fields: {
              Email: email,
            },
          },
        ],
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error("Airtable Error:", error);
      return { success: false, message: "Submission failed" };
    }

    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false, message: "Server error" };
  }
}
