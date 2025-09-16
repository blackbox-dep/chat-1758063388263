import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "/components/ui/card";
import { Textarea } from "/components/ui/textarea";
import { Input } from "/components/ui/input";
import { Label } from "/components/ui/label";
import { Button } from "/components/ui/button";

export default function SimplePreviewApp() {
  const [title, setTitle] = useState('Welcome to My Preview App');
  const [content, setContent] = useState('Start typing here to see the live preview...\n\nYou can write multiple lines and see how they appear in the preview section below.');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [textColor, setTextColor] = useState('#000000');

  const clearAll = () => {
    setTitle('');
    setContent('');
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Live Preview Editor</h1>
          <p className="text-muted-foreground">Type content and see it update in real-time</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Editor Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Editor</CardTitle>
              <CardDescription>Make your changes here</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter your title..."
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Enter your content..."
                  className="min-h-[200px] resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bg-color">Background Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="bg-color"
                      type="color"
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="w-12 h-10 p-1"
                    />
                    <Input
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      placeholder="#ffffff"
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="text-color">Text Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="text-color"
                      type="color"
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="w-12 h-10 p-1"
                    />
                    <Input
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      placeholder="#000000"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              <Button onClick={clearAll} variant="outline" className="w-full">
                Clear All
              </Button>
            </CardContent>
          </Card>

          {/* Preview Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Live Preview</CardTitle>
              <CardDescription>See your changes in real-time</CardDescription>
            </CardHeader>
            <CardContent>
              <div 
                className="min-h-[300px] p-6 rounded-lg border transition-all duration-200"
                style={{ 
                  backgroundColor: backgroundColor,
                  color: textColor
                }}
              >
                {title && (
                  <h1 className="text-2xl font-bold mb-4 break-words">
                    {title}
                  </h1>
                )}
                <div className="whitespace-pre-wrap break-words leading-relaxed">
                  {content || (
                    <span className="text-opacity-50">
                      Your content will appear here...
                    </span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">{title.length}</div>
                <div className="text-sm text-muted-foreground">Title Characters</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{content.length}</div>
                <div className="text-sm text-muted-foreground">Content Characters</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{content.split('\n').length}</div>
                <div className="text-sm text-muted-foreground">Lines</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{content.trim().split(/\s+/).filter(word => word.length > 0).length}</div>
                <div className="text-sm text-muted-foreground">Words</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
