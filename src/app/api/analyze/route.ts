import { NextRequest, NextResponse } from "next/server";
import Anthropic, { APIError, BadRequestError } from "@anthropic-ai/sdk";

const anthropic = new Anthropic();

export async function POST(request: NextRequest) {
  try {
    const { imageData, mediaType } = await request.json();

    if (!imageData || !mediaType) {
      return NextResponse.json(
        { error: "Missing image data or media type" },
        { status: 400 }
      );
    }

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType,
                data: imageData,
              },
            },
            {
              type: "text",
              text: `Analyze this artwork and provide a structured analysis in the following JSON format only, with no other text:
{
  "subject": "Brief description of the main subject matter and what is depicted",
  "color": "Analysis of the color palette, dominant colors, and color relationships",
  "composition": "How elements are arranged, use of space, focal points, balance",
  "style": "Artistic style, technique, potential influences or art movement",
  "mood": "Emotional tone, atmosphere, feelings evoked by the piece"
}

Be specific and insightful. Each field should be 1-3 sentences.`,
            },
          ],
        },
      ],
    });

    // Extract text from response
    const textContent = response.content.find((block) => block.type === "text");
    if (!textContent || textContent.type !== "text") {
      throw new Error("No text response from API");
    }

    // Parse JSON from response
    const cleanJson = textContent.text.replace(/```json|```/g, "").trim();
    const analysis = JSON.parse(cleanJson);

    return NextResponse.json(analysis);
  } catch (error: unknown) {
    console.error("Analysis error:", error);
    
    // Check if it's an Anthropic APIError
    if (error instanceof APIError) {
      const status = error.status;
      const apiErrorBody = error.error as { message?: string; type?: string } | undefined;
      const errorMessage = apiErrorBody?.message || error.message;
      
      // For 400 errors (BadRequestError), pass through the API's error message
      // This will include specific messages about credit balance if that's the issue
      if (status === 400 || error instanceof BadRequestError) {
        return NextResponse.json(
          { 
            error: errorMessage || "Invalid request to AI service",
            type: "api_error"
          },
          { status: 400 }
        );
      }
      
      // For other API errors, pass through the message
      return NextResponse.json(
        { 
          error: errorMessage || "API request failed",
          type: "api_error"
        },
        { status: status || 500 }
      );
    }
    
    // Generic error fallback for non-API errors
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to analyze artwork. Please try again." },
      { status: 500 }
    );
  }
}
