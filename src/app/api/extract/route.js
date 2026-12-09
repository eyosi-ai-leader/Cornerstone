// src/app/api/extract/route.js  (NEW FILE)
import { NextResponse } from "next/server";
import { extractText, getDocumentProxy } from "unpdf";

const MAX_BYTES = 4 * 1024 * 1024; // Vercel rejects request bodies over ~4.5 MB
const MAX_PAGES = 30;
const MAX_CHARS = 8000; // about 2,000 tokens; keeps you inside Groq's free limits

export async function POST(request) {
  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ message: "Invalid upload." }, { status: 400 });
  }

  const file = formData.get("file");

  if (!file || typeof file === "string") {
    return NextResponse.json({ message: "No file received." }, { status: 400 });
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { message: "The PDF is too large. Please use a file under 4 MB." },
      { status: 413 }
    );
  }

  try {
    const bytes = new Uint8Array(await file.arrayBuffer());

    // A real PDF always starts with "%PDF"
    const header = String.fromCharCode(...bytes.slice(0, 4));
    if (header !== "%PDF") {
      return NextResponse.json(
        { message: "That file is not a valid PDF." },
        { status: 415 }
      );
    }

    const pdf = await getDocumentProxy(bytes);

    if (pdf.numPages > MAX_PAGES) {
      return NextResponse.json(
        { message: `Please use a PDF with ${MAX_PAGES} pages or fewer.` },
        { status: 413 }
      );
    }

    const { text } = await extractText(pdf, { mergePages: true });

    const clean = text
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    if (clean.length < 20) {
      return NextResponse.json(
        {
          message:
            "I couldn't find readable text in this PDF. It may be a scanned image.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      name: String(file.name || "document.pdf").slice(0, 120),
      text: clean.slice(0, MAX_CHARS),
      truncated: clean.length > MAX_CHARS,
      pages: pdf.numPages,
    });
  } catch (error) {
    console.error("PDF extract error:", error);
    return NextResponse.json(
      { message: "I couldn't read this PDF. It may be damaged or password-protected." },
      { status: 422 }
    );
  }
}