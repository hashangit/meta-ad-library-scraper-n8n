# Meta Ad Library - Filter by Page ID

This workflow fetches ads from specific advertisers using their Facebook Page ID, eliminating noise from keyword searches.

## Why Use Page ID Instead of Search Terms?

| Approach | Pros | Cons |
|----------|------|------|
| `search_terms` | Easy to start | Returns ads from ANY page matching keyword |
| `search_page_ids` | **Precise targeting** | Need to find Page ID first |

**Result**: Zero noise. Only ads from your target advertiser.

---

## Quick Start

### 1. Find the Page ID

**Method A - From Ad Library URL (Easiest):**
1. Go to [facebook.com/ads/library](https://www.facebook.com/ads/library)
2. Search for the advertiser
3. Click "See all ads"
4. Look at URL for `view_all_page_id=XXXXXXXX`

**Method B - Use Lookup Tool:**
- [lookup-id.com](https://lookup-id.com)
- [findidfb.com](https://findidfb.com)

### 2. Configure the Workflow

In the **Configuration** node, set:

```json
{
  "pageIds": "434174436675167",       // ← Your target Page ID
  "country": "DE",                     // ← ISO country code
  "adType": "ALL",                     // ← ALL (EU) or POLITICAL_AND_ISSUE_ADS
  "adActiveStatus": "ALL",             // ← ALL, ACTIVE, or INACTIVE
  "maxAds": 100,
  "accessToken": "EAAxxxxxxx..."       // ← Your User Access Token
}
```

### 3. Run the Workflow

Click "Execute Workflow" and get clean, filtered results.

---

## Parameter Reference

| Parameter | Required | Format | Notes |
|-----------|----------|--------|-------|
| `search_page_ids` | ✅ | `123456` or `123456,789012` | Comma-separated for multiple |
| `ad_reached_countries` | ✅ | `DE`, `US`, `FR`, etc. | ISO country code |
| `ad_type` | ⚠️ | `ALL` or `POLITICAL_AND_ISSUE_ADS` | `ALL` only works in EU |
| `ad_active_status` | ⚠️ | `ALL`, `ACTIVE`, `INACTIVE` | Default is ACTIVE only! |
| `access_token` | ✅ | User token (EAA...) | Must have ads_read permission |
| `limit` | Optional | 1-2000 | Default 25, max 2000 |

---

## Country Rules

| Region | ad_type | What You Get |
|--------|---------|--------------|
| **EU** (DE, FR, IT, ES, etc.) | `ALL` | ✅ All commercial + political ads |
| **US** | `POLITICAL_AND_ISSUE_ADS` | Political/issue ads only |
| **Brazil** | Limited scope | Political ads with restrictions |

---

## Multiple Pages

To fetch ads from multiple advertisers in one request:

```
pageIds: "434174436675167,80379486838,15087023444"
```

---

## Example Page IDs (for testing)

| Brand | Page ID | Works In |
|-------|---------|----------|
| Apple | `434174436675167` | EU, US (political only) |
| Nike | `15087023444` | EU, US (political only) |
| Coca-Cola | `40796308305` | EU, US (political only) |

---

## Troubleshooting

### "No ads found"

1. ✅ Check `ad_active_status=ALL` (default only shows active)
2. ✅ Verify Page ID is correct
3. ✅ For US: Ensure page runs political/issue ads
4. ✅ Try an EU country like `DE` to see all ad types

### "OAuthException"

1. ✅ Token must be USER type (not APP)
2. ✅ Token must have `ads_read` permission
3. ✅ Complete identity verification at facebook.com/ID

---

## Output Fields

Each ad returned includes:

- **id** - Unique ad identifier
- **pageId** / **pageName** - Advertiser info
- **createdAt** / **startedAt** / **stoppedAt** - Timing
- **bodies** - Ad copy text (array)
- **linkTitles** / **linkDescriptions** - Link preview content
- **impressions** - Range: `{ lower, upper }`
- **spend** - Range: `{ lower, upper }`
- **platforms** - FACEBOOK, INSTAGRAM, etc.
- **snapshotUrl** - Link to view ad creative
- **adLibraryUrl** - Direct link in Ad Library

---

## Files Included

- `meta_ad_library_by_page_id.json` - n8n workflow (import this)
- `page_id_guide.jsx` - Interactive visual guide
- `README.md` - This documentation
