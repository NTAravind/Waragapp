"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [progress, setProgress] = useState(0);

  async function handleUpload() {
    if (!file) return;
    setStatus("uploading");
    setProgress(20);

    const text = await file.text(); 
    setProgress(50);

    const res = await fetch("/api/ingest", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text }),
    });

    setProgress(90);

    if (res.ok) {
      setStatus("done");
      setProgress(100);
    } else {
      setStatus("error");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Upload knowledge base document</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="file">Document</Label>
            <Input
              id="file"
              type="file"
              accept=".txt,.md"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </div>

          {status === "uploading" && <Progress value={progress} />}

          {status === "done" && (
            <p className="text-sm text-green-600">Uploaded and ingested successfully.</p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-600">Upload failed. Check the console.</p>
          )}

          <Button
            onClick={handleUpload}
            disabled={!file || status === "uploading"}
            className="w-full"
          >
            {status === "uploading" ? "Uploading..." : "Upload"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}