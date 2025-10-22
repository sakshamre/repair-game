"use client";
import { useState } from "react";

export default function ImageUpload({ onImageSelect, currentImage, disabled = false }) {
  const [preview, setPreview] = useState(currentImage || null);
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setUploading(true);
    
    try {
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target.result);
      };
      reader.readAsDataURL(file);

      // For now, we'll use the data URL directly
      // In production, you'd upload to a service like Supabase Storage
      const dataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(file);
      });

      onImageSelect(dataUrl);
    } catch (error) {
      console.error('Error processing image:', error);
      alert('Error processing image');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = () => {
    setPreview(null);
    onImageSelect(null);
  };

  return (
    <div style={{ marginBottom: "1rem" }}>
      <label style={{ 
        display: "block", 
        marginBottom: "0.5rem", 
        fontWeight: "600",
        color: "var(--foreground)"
      }}>
        Task Image
      </label>
      
      {preview ? (
        <div style={{ position: "relative", display: "inline-block" }}>
          <img 
            src={preview} 
            alt="Task preview" 
            style={{
              width: "200px",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
              border: "2px solid var(--border)"
            }}
          />
          {!disabled && (
            <button
              type="button"
              onClick={removeImage}
              style={{
                position: "absolute",
                top: "8px",
                right: "8px",
                background: "rgba(255, 0, 0, 0.8)",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "24px",
                height: "24px",
                cursor: "pointer",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              ×
            </button>
          )}
        </div>
      ) : (
        <label 
          htmlFor="image-upload"
          style={{
            display: "block",
            border: "2px dashed var(--border)",
            borderRadius: "8px",
            padding: "2rem",
            textAlign: "center",
            background: "var(--gray-50)",
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.5 : 1,
            transition: "all 0.2s ease"
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📷</div>
          <p style={{ margin: 0, color: "var(--muted)" }}>
            {uploading ? "Processing..." : "Click to upload image"}
          </p>
          <p style={{ margin: "0.5rem 0 0 0", fontSize: "0.875rem", color: "var(--muted)" }}>
            PNG, JPG up to 5MB
          </p>
        </label>
      )}
      
      <input
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        disabled={disabled || uploading}
        style={{ display: "none" }}
        id="image-upload"
      />
    </div>
  );
}
