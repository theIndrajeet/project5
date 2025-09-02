// Cursor: NewsReader component
'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { NewsReaderProps } from '@/lib/types'
import { format } from 'date-fns'
import { ExternalLink } from 'lucide-react'

export function NewsReader({ 
  headline, 
  source, 
  published_date, 
  summary_100, 
  full_content, 
  key_takeaways, 
  source_url 
}: NewsReaderProps) {
  const formattedDate = format(new Date(published_date), 'dd MMM yyyy')

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Cursor: Header with headline and meta */}
      <Card>
        <CardHeader className="space-y-4">
          <h1 className="heading-1 text-2xl md:text-3xl leading-tight">
            {headline}
          </h1>
          
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-bright-orange/10 text-bright-orange border-bright-orange/20">
                {source}
              </Badge>
              <span className="small-text">{formattedDate}</span>
            </div>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.open(source_url, '_blank')}
              className="gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              Open Source
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Cursor: Summary section - highlighted */}
      <Card className="bg-sky-blue/5 border-sky-blue/20">
        <CardHeader>
          <h2 className="heading-2 text-sky-blue">Summary</h2>
        </CardHeader>
        <CardContent>
          <p className="body-text text-lg leading-relaxed">{summary_100}</p>
        </CardContent>
      </Card>

      {/* Cursor: Key Takeaways */}
      <Card className="bg-bright-yellow/5 border-bright-yellow/20">
        <CardHeader>
          <h3 className="heading-3 text-yellow-700">3 Key Takeaways</h3>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {key_takeaways.map((takeaway, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-bright-yellow text-yellow-800 rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </span>
                <span className="body-text font-medium">{takeaway}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Cursor: Full article content */}
      <Card>
        <CardHeader>
          <h3 className="heading-3">Full Article</h3>
        </CardHeader>
        <CardContent>
          <div className="prose prose-gray max-w-none">
            <p className="body-text leading-relaxed whitespace-pre-line">
              {full_content}
            </p>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Cursor: Source attribution */}
      <div className="text-center py-4">
        <p className="small-text text-gray-500">
          Article sourced from {source}
        </p>
        <Button 
          variant="link" 
          onClick={() => window.open(source_url, '_blank')}
          className="text-teal-green hover:text-teal-green/80"
        >
          Read original article
        </Button>
      </div>
    </div>
  )
}
