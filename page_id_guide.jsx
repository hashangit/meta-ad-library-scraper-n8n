import React, { useState } from 'react';
import { Search, Target, CheckCircle, AlertCircle, ExternalLink, Copy, ArrowRight, Filter, Zap } from 'lucide-react';

export default function PageIdVsSearchTerms() {
  const [activeTab, setActiveTab] = useState('comparison');
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Comparison Tab
  const ComparisonView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search Terms Approach */}
        <div className="border border-orange-200 rounded-lg p-4 bg-orange-50">
          <div className="flex items-center gap-2 mb-3">
            <Search className="w-5 h-5 text-orange-600" />
            <h3 className="font-semibold text-orange-800">search_terms Approach</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
              <span className="text-orange-700">Returns ads from ANY advertiser matching keyword</span>
            </div>
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
              <span className="text-orange-700">Includes irrelevant results (noise)</span>
            </div>
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
              <span className="text-orange-700">Need to filter results post-fetch</span>
            </div>
          </div>
          <div className="mt-4 p-2 bg-white rounded border border-orange-200">
            <code className="text-xs text-orange-800">
              search_terms=nike shoes
            </code>
          </div>
        </div>

        {/* Page ID Approach */}
        <div className="border border-green-200 rounded-lg p-4 bg-green-50">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-green-800">search_page_ids Approach ✓</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-green-700">Returns ONLY ads from specific advertiser</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-green-700">Zero noise - exact targeting</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-green-700">Can query multiple pages at once</span>
            </div>
          </div>
          <div className="mt-4 p-2 bg-white rounded border border-green-200">
            <code className="text-xs text-green-800">
              search_page_ids=434174436675167
            </code>
          </div>
        </div>
      </div>

      {/* Parameter Format */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-3">Parameter Format</h4>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-600 mb-1">Single Page:</p>
            <code className="text-sm bg-white px-3 py-1 rounded border text-gray-800 block">
              search_page_ids=434174436675167
            </code>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Multiple Pages (comma-separated):</p>
            <code className="text-sm bg-white px-3 py-1 rounded border text-gray-800 block">
              search_page_ids=434174436675167,80379486838
            </code>
          </div>
        </div>
      </div>

      {/* Critical Note */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Critical: Include ad_active_status</h4>
        <p className="text-sm text-yellow-700">
          Default is <code className="bg-yellow-100 px-1 rounded">ACTIVE</code> only. 
          To see all ads (including stopped ones), use:
        </p>
        <code className="text-sm bg-white px-3 py-1 rounded border text-yellow-800 block mt-2">
          ad_active_status=ALL
        </code>
      </div>
    </div>
  );

  // Find Page ID Tab
  const FindPageIdView = () => (
    <div className="space-y-6">
      <div className="text-sm text-gray-600 mb-4">
        The Page ID is a numeric identifier for a Facebook Page. Here's how to find it:
      </div>

      {/* Method 1: From Ad Library URL */}
      <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold">1</div>
          <h4 className="font-semibold text-blue-800">From Ad Library URL (Easiest)</h4>
        </div>
        <ol className="list-decimal list-inside text-sm text-blue-700 space-y-2 ml-2">
          <li>Go to <a href="https://www.facebook.com/ads/library" target="_blank" rel="noopener noreferrer" className="underline">facebook.com/ads/library</a></li>
          <li>Search for the advertiser/page</li>
          <li>Click "See all" on their ads</li>
          <li>Look at the URL for <code className="bg-blue-100 px-1 rounded">view_all_page_id=</code></li>
        </ol>
        <div className="mt-3 p-2 bg-white rounded border border-blue-200">
          <p className="text-xs text-gray-500 mb-1">Example URL:</p>
          <code className="text-xs text-blue-800 break-all">
            facebook.com/ads/library/?...&view_all_page_id=<span className="bg-yellow-200 px-1 font-bold">434174436675167</span>
          </code>
        </div>
      </div>

      {/* Method 2: Lookup Tool */}
      <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm font-bold">2</div>
          <h4 className="font-semibold text-purple-800">Using Lookup Tools</h4>
        </div>
        <p className="text-sm text-purple-700 mb-3">
          Paste any Facebook Page URL into these free tools:
        </p>
        <div className="space-y-2">
          <a href="https://lookup-id.com" target="_blank" rel="noopener noreferrer" 
             className="flex items-center gap-2 text-purple-600 hover:text-purple-800 text-sm">
            <ExternalLink className="w-4 h-4" />
            lookup-id.com
          </a>
          <a href="https://findidfb.com" target="_blank" rel="noopener noreferrer" 
             className="flex items-center gap-2 text-purple-600 hover:text-purple-800 text-sm">
            <ExternalLink className="w-4 h-4" />
            findidfb.com
          </a>
        </div>
      </div>

      {/* Method 3: Graph API */}
      <div className="border border-green-200 rounded-lg p-4 bg-green-50">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-bold">3</div>
          <h4 className="font-semibold text-green-800">Using Graph API</h4>
        </div>
        <p className="text-sm text-green-700 mb-2">
          Query the page username to get the numeric ID:
        </p>
        <div className="p-2 bg-white rounded border border-green-200">
          <code className="text-xs text-green-800 break-all">
            https://graph.facebook.com/apple?access_token=YOUR_TOKEN
          </code>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Response will include: <code className="bg-green-100 px-1 rounded">"id": "434174436675167"</code>
        </p>
      </div>

      {/* Example Page IDs */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-3">Example Page IDs (for testing)</h4>
        <div className="space-y-2">
          {[
            { name: 'Apple', id: '434174436675167', country: 'US/EU' },
            { name: 'Nike', id: '15087023444', country: 'US/EU' },
            { name: 'Coca-Cola', id: '40796308305', country: 'US/EU' }
          ].map((page) => (
            <div key={page.id} className="flex items-center justify-between bg-white p-2 rounded border">
              <div>
                <span className="font-medium text-gray-800">{page.name}</span>
                <span className="text-xs text-gray-500 ml-2">({page.country})</span>
              </div>
              <div className="flex items-center gap-2">
                <code className="text-sm text-gray-600">{page.id}</code>
                <button
                  onClick={() => copyToClipboard(page.id, page.name)}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Copy Page ID"
                >
                  {copiedField === page.name ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-400" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Example Query Tab
  const ExampleQueryView = () => (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-lg p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Complete API Request</span>
          <button
            onClick={() => copyToClipboard(
              'https://graph.facebook.com/v24.0/ads_archive?access_token=YOUR_TOKEN&search_page_ids=434174436675167&ad_reached_countries=DE&ad_type=ALL&ad_active_status=ALL&limit=100&fields=id,page_id,page_name,ad_creation_time,ad_delivery_start_time,ad_snapshot_url,ad_creative_bodies,impressions,spend',
              'query'
            )}
            className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
          >
            {copiedField === 'query' ? <CheckCircle className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            Copy
          </button>
        </div>
        <code className="text-sm text-green-400 break-all">
          GET https://graph.facebook.com/v24.0/ads_archive
          <br />
          <span className="text-gray-400">?</span>access_token=<span className="text-yellow-300">YOUR_TOKEN</span>
          <br />
          <span className="text-gray-400">&</span>search_page_ids=<span className="text-cyan-300">434174436675167</span>
          <br />
          <span className="text-gray-400">&</span>ad_reached_countries=<span className="text-pink-300">DE</span>
          <br />
          <span className="text-gray-400">&</span>ad_type=<span className="text-purple-300">ALL</span>
          <br />
          <span className="text-gray-400">&</span>ad_active_status=<span className="text-orange-300">ALL</span>
          <br />
          <span className="text-gray-400">&</span>limit=<span className="text-blue-300">100</span>
          <br />
          <span className="text-gray-400">&</span>fields=<span className="text-gray-300">id,page_id,page_name,...</span>
        </code>
      </div>

      {/* Parameter breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-800">Required Parameters</h4>
          <div className="space-y-2">
            {[
              { name: 'access_token', value: 'User token with ads_read', color: 'yellow' },
              { name: 'search_page_ids', value: 'Comma-separated Page IDs', color: 'cyan' },
              { name: 'ad_reached_countries', value: 'ISO country code', color: 'pink' }
            ].map((param) => (
              <div key={param.name} className="flex items-center gap-2 text-sm">
                <span className={`w-2 h-2 rounded-full bg-${param.color}-400`}></span>
                <code className="font-mono text-gray-700">{param.name}</code>
                <span className="text-gray-500">→</span>
                <span className="text-gray-600">{param.value}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-800">Important Options</h4>
          <div className="space-y-2">
            {[
              { name: 'ad_active_status', value: 'ALL, ACTIVE, or INACTIVE', color: 'orange' },
              { name: 'ad_type', value: 'ALL (EU) or POLITICAL_AND_ISSUE_ADS', color: 'purple' },
              { name: 'limit', value: 'Max 2000 per request', color: 'blue' }
            ].map((param) => (
              <div key={param.name} className="flex items-center gap-2 text-sm">
                <span className={`w-2 h-2 rounded-full bg-${param.color}-400`}></span>
                <code className="font-mono text-gray-700">{param.name}</code>
                <span className="text-gray-500">→</span>
                <span className="text-gray-600">{param.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Country reminder */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-800 mb-2">
          <Filter className="w-4 h-4 inline mr-1" />
          Country & Ad Type Rules
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium text-blue-800">EU Countries (DE, FR, IT, etc.)</p>
            <p className="text-blue-600">ad_type=ALL → All commercial ads ✓</p>
          </div>
          <div>
            <p className="font-medium text-blue-800">US & Other Countries</p>
            <p className="text-blue-600">ad_type=POLITICAL_AND_ISSUE_ADS only</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto bg-gray-50 min-h-screen">
      <div className="flex items-center gap-3 mb-2">
        <Target className="w-8 h-8 text-blue-600" />
        <h1 className="text-2xl font-bold text-gray-800">
          Filter by Page ID
        </h1>
      </div>
      <p className="text-gray-600 mb-6">
        Using <code className="bg-gray-200 px-2 py-0.5 rounded">search_page_ids</code> for precise advertiser targeting
      </p>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        {[
          { id: 'comparison', label: 'Comparison', icon: Zap },
          { id: 'findPageId', label: 'Find Page ID', icon: Search },
          { id: 'example', label: 'Example Query', icon: Target }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors
              ${activeTab === tab.id 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-gray-700'}`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {activeTab === 'comparison' && <ComparisonView />}
        {activeTab === 'findPageId' && <FindPageIdView />}
        {activeTab === 'example' && <ExampleQueryView />}
      </div>

      {/* Bottom CTA */}
      <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span className="font-semibold text-green-800">Ready to use!</span>
        </div>
        <p className="text-sm text-green-700 mt-1">
          The updated n8n workflow <code className="bg-green-100 px-1 rounded">meta_ad_library_by_page_id.json</code> 
          uses this approach. Import it and configure your Page ID.
        </p>
      </div>
    </div>
  );
}
