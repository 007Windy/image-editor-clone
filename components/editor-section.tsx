"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Upload, Sparkles } from "lucide-react"

export function EditorSection() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <section id="editor" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get Started</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Experience the power of AI-powered natural language image editing. Transform any photo with simple text
            commands.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="p-6">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Upload className="w-6 h-6" />
              Upload Image
            </h3>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent transition-colors">
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
                <label htmlFor="image-upload" className="cursor-pointer">
                  {uploadedImage ? (
                    <img
                      src={uploadedImage || "/placeholder.svg"}
                      alt="Uploaded"
                      className="max-h-64 mx-auto rounded-lg"
                    />
                  ) : (
                    <div className="space-y-4">
                      <div className="text-6xl">🍌</div>
                      <div>
                        <p className="font-semibold mb-2">Click to upload image</p>
                        <p className="text-sm text-muted-foreground">Max 10MB - PNG, JPG, or WebP</p>
                      </div>
                    </div>
                  )}
                </label>
              </div>

              {uploadedImage && (
                <Button variant="outline" className="w-full bg-transparent" onClick={() => setUploadedImage(null)}>
                  Remove Image
                </Button>
              )}
            </div>
          </Card>

          {/* Prompt Section */}
          <Card className="p-6">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6" />
              AI Prompt Engine
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Describe your desired edits</label>
                <Textarea
                  placeholder="e.g., 'Place the subject in a snowy mountain landscape' or 'Change background to a sunset beach'"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-32 resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">AI Model</label>
                <select className="w-full p-2 rounded-md border border-input bg-background">
                  <option>Nano Banana</option>
                  <option>Nano Banana Pro</option>
                  <option>SeeDream 4</option>
                </select>
              </div>

              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                size="lg"
                disabled={!uploadedImage || !prompt}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Now
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                AI-powered editing delivers results in seconds
              </p>
            </div>
          </Card>
        </div>

        {/* Output Gallery */}
        <Card className="mt-8 p-8 bg-muted/50">
          <h3 className="text-2xl font-bold mb-4 text-center">Output Gallery</h3>
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🍌</div>
            <p className="text-lg text-muted-foreground mb-2 font-medium">Ready for instant generation</p>
            <p className="text-muted-foreground">Enter your prompt and unleash the power</p>
          </div>
        </Card>
      </div>
    </section>
  )
}
