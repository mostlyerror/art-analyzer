"use client";

import { useState, useCallback, DragEvent, ChangeEvent } from "react";

interface Analysis {
  subject: string;
  color: string;
  composition: string;
  style: string;
  mood: string;
}

interface ImageData {
  data: string;
  mediaType: string;
}

const features = [
  { key: "subject" as const, label: "Subject", icon: "◎" },
  { key: "color" as const, label: "Color", icon: "◐" },
  { key: "composition" as const, label: "Composition", icon: "▣" },
  { key: "style" as const, label: "Style", icon: "✦" },
  { key: "mood" as const, label: "Mood", icon: "◈" },
];

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [imageData, setImageData] = useState<ImageData | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = useCallback((file: File | null) => {
    if (!file || !file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }

    setError(null);
    setAnalysis(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImage(result);
      const base64 = result.split(",")[1];
      setImageData({ data: base64, mediaType: file.type });
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleFileInput = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0] || null;
      handleFile(file);
    },
    [handleFile]
  );

  const analyzeArtwork = async () => {
    if (!imageData) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageData: imageData.data,
          mediaType: imageData.mediaType,
        }),
      });

      const data = await response.json();
      
      if (!response.ok || data.error) {
        // Use the specific error message from the API, or fallback to generic message
        const errorMessage = data.error || "Analysis request failed";
        throw new Error(errorMessage);
      }
      
      setAnalysis(data);
    } catch (err) {
      // Use the error message from the API if available, otherwise show generic message
      const errorMessage = err instanceof Error ? err.message : "Analysis failed. Please try again.";
      setError(errorMessage);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setImage(null);
    setImageData(null);
    setAnalysis(null);
    setError(null);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Header */}
        <header style={{ textAlign: "center", marginBottom: "50px" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "4px",
              color: "var(--color-accent)",
              marginBottom: "12px",
              textTransform: "uppercase",
            }}
          >
            Visual Analysis Tool
          </div>
          <h1
            style={{
              fontSize: "clamp(36px, 6vw, 56px)",
              fontWeight: 400,
              margin: "0 0 16px 0",
              letterSpacing: "-1px",
              lineHeight: 1.1,
            }}
          >
            Art<span style={{ color: "var(--color-accent)" }}>.</span>Analyzer
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: "var(--color-text-dim)",
              fontStyle: "italic",
              margin: 0,
            }}
          >
            Discover the elements that make artwork compelling
          </p>
        </header>

        {/* Upload Area */}
        {!image ? (
          <div
            className={`upload-zone ${dragOver ? "drag-over" : ""}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => document.getElementById("file-input")?.click()}
            style={{
              padding: "80px 40px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <input
              id="file-input"
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              style={{ display: "none" }}
            />
            <div
              style={{
                fontSize: "48px",
                marginBottom: "20px",
                opacity: 0.6,
              }}
            >
              ◎
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                letterSpacing: "2px",
                color: "var(--color-accent)",
                marginBottom: "8px",
              }}
            >
              DROP ARTWORK HERE
            </div>
            <div style={{ color: "var(--color-text-faint)", fontSize: "14px" }}>
              or click to browse
            </div>
          </div>
        ) : (
          <div style={{ marginBottom: "40px" }}>
            {/* Image Preview */}
            <div
              style={{
                position: "relative",
                borderRadius: "8px",
                overflow: "hidden",
                border: "1px solid var(--color-border)",
              }}
            >
              <img
                src={image}
                alt="Uploaded artwork"
                style={{
                  width: "100%",
                  maxHeight: "500px",
                  objectFit: "contain",
                  display: "block",
                  background: "#111",
                }}
              />
              <button
                onClick={clearAll}
                className="close-btn"
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  fontSize: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ×
              </button>
            </div>

            {/* Analyze Button */}
            {!analysis && (
              <button
                className="btn-primary"
                onClick={analyzeArtwork}
                disabled={loading}
                style={{
                  width: "100%",
                  marginTop: "20px",
                  padding: "18px 32px",
                  borderRadius: "6px",
                  fontSize: "13px",
                }}
              >
                {loading ? "ANALYZING..." : "ANALYZE ARTWORK"}
              </button>
            )}
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            style={{
              padding: "16px 20px",
              background: "var(--color-error-bg)",
              border: "1px solid var(--color-error-border)",
              borderRadius: "6px",
              color: "var(--color-error)",
              marginBottom: "30px",
              fontSize: "14px",
            }}
          >
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div style={{ display: "grid", gap: "16px" }}>
            {features.map((f, i) => (
              <div
                key={f.key}
                className="loading-shimmer"
                style={{
                  height: "100px",
                  borderRadius: "8px",
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Analysis Results */}
        {analysis && (
          <div style={{ display: "grid", gap: "16px" }}>
            {features.map((feature, index) => (
              <div
                key={feature.key}
                className="feature-card fade-in"
                style={{
                  padding: "24px 28px",
                  borderRadius: "8px",
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <span
                    style={{
                      color: "var(--color-accent)",
                      fontSize: "20px",
                    }}
                  >
                    {feature.icon}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      letterSpacing: "3px",
                      color: "var(--color-accent)",
                      textTransform: "uppercase",
                    }}
                  >
                    {feature.label}
                  </span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "16px",
                    lineHeight: 1.7,
                    color: "var(--color-text-muted)",
                  }}
                >
                  {analysis[feature.key]}
                </p>
              </div>
            ))}

            {/* New Analysis Button */}
            <button
              className="btn-secondary"
              onClick={clearAll}
              style={{
                marginTop: "20px",
                padding: "16px 32px",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            >
              ANALYZE NEW ARTWORK
            </button>
          </div>
        )}

        {/* Footer */}
        <footer
          style={{
            marginTop: "80px",
            paddingTop: "30px",
            borderTop: "1px solid #1a1a1a",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              letterSpacing: "2px",
              color: "#3a3a3a",
            }}
          >
            SUBJECT · COLOR · COMPOSITION · STYLE · MOOD
          </div>
        </footer>
      </div>
    </main>
  );
}
