// Cursor: Search & summarise page
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Search, ExternalLink, FileText } from 'lucide-react'

// Mock search results for Phase 1
const mockSearchResults = [
  {
    docid: '1234567',
    title: 'Hadley v. Baxendale — Damages under Section 73',
    court: 'SC',
    date: '2016-05-12',
    citation: 'AIR 2016 SC 123',
    snippet: 'The court held that consequential damages can only be recovered if they were within the contemplation of both parties at the time of contract formation...',
    url: 'https://indiankanoon.org/doc/1234567/'
  },
  {
    docid: '2345678',
    title: 'Satyam Computer Services Ltd. v. Upaid Systems Ltd.',
    court: 'SC',
    date: '2008-01-15',
    citation: '(2008) 6 SCC 1',
    snippet: 'The Supreme Court clarified the scope of Section 73 of the Indian Contract Act, distinguishing between liquidated damages and penalty...',
    url: 'https://indiankanoon.org/doc/2345678/'
  },
  {
    docid: '3456789',
    title: 'ONGC Ltd. v. Saw Pipes Ltd.',
    court: 'SC', 
    date: '2003-04-17',
    citation: '(2003) 5 SCC 705',
    snippet: 'The court established the test for determining whether a contractual provision constitutes liquidated damages or penalty under Section 74...',
    url: 'https://indiankanoon.org/doc/3456789/'
  }
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [searchResults, setSearchResults] = useState<typeof mockSearchResults>([])
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setIsLoading(true)
    setHasSearched(true)
    
    // Simulate API call delay
    setTimeout(() => {
      // Filter mock results based on search query
      const filteredResults = mockSearchResults.filter(result => 
        result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.snippet.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setSearchResults(filteredResults)
      setIsLoading(false)
    }, 1500)
  }

  const handleOpenAndSummarise = (docid: string) => {
    // In Phase 3, this will fetch the document and generate summary
    window.open(`/case/${docid}`, '_blank')
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="heading-1 text-2xl md:text-3xl">Search & Summarise</h1>
        <p className="body-text text-gray-600 max-w-2xl mx-auto">
          Search any legal case and get an instant 60-word TL;DR + 5-minute structured brief.
          Powered by Indian Kanoon and Gemini AI.
        </p>
      </div>

      {/* Search Bar */}
      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search for cases (e.g., 'contract damages', 'fundamental rights', 'Article 21')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10 h-12 text-base"
              />
            </div>
            <Button 
              onClick={handleSearch}
              disabled={isLoading || !searchQuery.trim()}
              className="h-12 px-6 bg-teal-green hover:bg-teal-green/90"
            >
              {isLoading ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {isLoading && (
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-center small-text text-gray-600">
            Searching Indian Kanoon database...
          </p>
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-6">
              <div className="space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <div className="flex gap-3">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </Card>
          ))}
        </div>
      )}

      {!isLoading && searchResults.length > 0 && (
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex items-center justify-between">
            <p className="small-text text-gray-600">
              Found {searchResults.length} cases for "{searchQuery}"
            </p>
          </div>

          {searchResults.map((result) => (
            <Card key={result.docid} className="card-hover">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="heading-3 text-lg mb-2 line-clamp-2">
                      {result.title}
                    </h3>
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className="bg-sky-blue/10 text-sky-blue border-sky-blue/20">
                        {result.court}
                      </Badge>
                      <span className="small-text text-gray-600">{result.date}</span>
                      <span className="small-text text-gray-600">{result.citation}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="body-text text-gray-700 mb-4 line-clamp-3">
                  {result.snippet}
                </p>
                
                <div className="flex items-center gap-3">
                  <Button
                    onClick={() => handleOpenAndSummarise(result.docid)}
                    className="gap-2 bg-primary-dark-blue hover:bg-primary-dark-blue/90"
                  >
                    <FileText className="w-4 h-4" />
                    Open & Summarise
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => window.open(result.url, '_blank')}
                    className="gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Original
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!isLoading && hasSearched && searchResults.length === 0 && (
        <div className="max-w-4xl mx-auto text-center py-12">
          <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="heading-3 text-gray-600 mb-2">No cases found</h3>
          <p className="small-text text-gray-500">
            Try different search terms or check your spelling.
          </p>
        </div>
      )}

      {/* Attribution */}
      <div className="text-center pt-8 border-t border-gray-200">
        <p className="small-text text-gray-500">
          Search powered by Indian Kanoon • Summaries generated by Gemini AI
        </p>
      </div>

      {/* Phase 1 Notice */}
      <div className="bg-primary-dark-blue/10 border border-primary-dark-blue/20 rounded-lg p-4 max-w-4xl mx-auto">
        <p className="small-text text-blue-800">
          <strong>Phase 1:</strong> This search shows mock results. 
          In Phase 3, we'll integrate with Indian Kanoon API for real case search and Gemini for automatic summarization.
        </p>
      </div>
    </div>
  )
}
