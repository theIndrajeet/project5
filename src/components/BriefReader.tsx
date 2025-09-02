// Cursor: BriefReader component
'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { BriefReaderProps } from '@/lib/types'

export function BriefReader({ tldr_60, key_points, brief_5min }: BriefReaderProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Cursor: TL;DR section - highlighted */}
      <Card className="bg-teal-green/5 border-teal-green/20">
        <CardHeader>
          <h2 className="heading-2 text-teal-green">TL;DR</h2>
        </CardHeader>
        <CardContent>
          <p className="body-text text-lg leading-relaxed">{tldr_60}</p>
        </CardContent>
      </Card>

      {/* Cursor: Key Points */}
      {key_points.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="heading-3">Key Points</h3>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {key_points.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 bg-teal-green rounded-full mt-2"></span>
                  <span className="body-text">{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Cursor: 5-minute structured brief */}
      <Card>
        <CardHeader>
          <h2 className="heading-2">5-Minute Brief</h2>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Issues */}
          <div>
            <h4 className="heading-3 text-lg mb-3">Issues</h4>
            <ul className="space-y-2">
              {brief_5min.issues.map((issue, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-sky-blue/10 text-sky-blue rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </span>
                  <span className="body-text">{issue}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          {/* Holding */}
          <div>
            <h4 className="heading-3 text-lg mb-3">Holding</h4>
            <p className="body-text leading-relaxed">{brief_5min.holding}</p>
          </div>

          <Separator />

          {/* Reasoning */}
          <div>
            <h4 className="heading-3 text-lg mb-3">Reasoning</h4>
            <ul className="space-y-3">
              {brief_5min.reasoning.map((reason, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-2 h-2 bg-primary-dark-blue rounded-full mt-2"></span>
                  <span className="body-text">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          {/* Ratio */}
          <div>
            <h4 className="heading-3 text-lg mb-3">Ratio Decidendi</h4>
            <div className="bg-bright-yellow/10 border border-bright-yellow/20 rounded-lg p-4">
              <p className="body-text font-medium">{brief_5min.ratio}</p>
            </div>
          </div>

          <Separator />

          {/* Relief */}
          <div>
            <h4 className="heading-3 text-lg mb-3">Relief Granted</h4>
            <p className="body-text leading-relaxed">{brief_5min.relief}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
