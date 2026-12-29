# Cultiv8 API Contracts

This document defines the request/response shapes for the Cultiv8 API.

## 1. Crop Listings (Legacy/Simple)

### GET /api/listings

Fetches a list of all active crop listings.

**Response (200 OK):**

```json
[
  {
    "id": "uuid",
    "farmer_name": "String",
    "crop_name": "String",
    "quantity": "String",
    "price": "Number",
    "location": "String",
    "date_listed": "ISO8601 String"
  }
]
```

### POST /api/listings

Creates a new crop listing.

**Request Body:**

```json
{
  "crop_name": "String",
  "quantity": "String",
  "price": "Number",
  "location": "String",
  "description": "String"
}
```

---

## 2. Produce Listing – Data Contract (Core Model)

This section defines the unified data structure for all crop listings within the Cultiv8 ecosystem.

### JSON Example

```json
{
  "id": "uuid-v4-string",
  "farmer_id": "uuid-v4-string",
  "crop_name": "Sona Masuri Rice",
  "category": "Grains",
  "quantity": 500,
  "unit": "kg",
  "grade": "Grade A",
  "description": "Oraganically grown, sun-dried, and polished. Harvested last week.",
  "expected_price": 2500,
  "currency": "INR",
  "negotiable": true,
  "location": {
    "village": "Hampapura",
    "district": "Mysuru",
    "state": "Karnataka",
    "pincode": "571125"
  },
  "images": ["https://example.com/cdn/listing/123/img1.jpg"],
  "certification_tags": ["Organic", "FSSAI"],
  "status": "active",
  "created_at": "2024-03-24T10:30:00Z"
}
```

### Field Definitions

| Category     | Field                | Type      | Description                               | Required |
| :----------- | :------------------- | :-------- | :---------------------------------------- | :------- |
| **Identity** | `id`                 | UUID      | Unique identifier for the listing         | Yes      |
|              | `farmer_id`          | UUID      | Foreign key to the user (farmer)          | Yes      |
| **Produce**  | `crop_name`          | String    | Name of the produce (e.g., Wheat, Rice)   | Yes      |
|              | `category`           | String    | Broad category (e.g., Grains, Vegetables) | Yes      |
| **Quantity** | `quantity`           | Number    | Numeric amount available                  | Yes      |
|              | `unit`               | String    | Unit of measure (kg, quintal, ton)        | Yes      |
| **Quality**  | `grade`              | String    | Quality grade (Grade A, Grade B, etc.)    | No       |
|              | `description`        | String    | Detailed description of the produce       | No       |
| **Pricing**  | `expected_price`     | Number    | Farmer's asking price per unit            | Yes      |
|              | `currency`           | String    | ISO currency code (default: INR)          | Yes      |
|              | `negotiable`         | Boolean   | Whether the farmer is open to offers      | Yes      |
| **Location** | `location`           | Object    | Nested object for location details        | Yes      |
| **Media**    | `images`             | Array     | URLs to hosted images of the produce      | No       |
| **Trust**    | `certification_tags` | Array     | Tags like 'Organic', 'Export Quality'     | No       |
| **Status**   | `status`             | String    | 'active', 'sold', or 'expired'            | Yes      |
| **Metadata** | `created_at`         | ISOString | Timestamp of creation                     | Yes      |

---

## 4. Grain Market Price Record – Data Contract

This section defines the data structure for real-time and historical grain prices (Wheat, Paddy, etc.) across various mandis.

### JSON Example (Premium Sharbati Wheat)

```json
{
  "id": "mp-789",
  "report_date": "2024-03-24",
  "location": {
    "state": "Madhya Pradesh",
    "district": "Sehore",
    "market": "Sehore Mandi"
  },
  "commodity": {
    "name": "Wheat",
    "variety": "Sharbati",
    "grade": "Premium"
  },
  "prices": {
    "min": 2800,
    "max": 3200,
    "modal": 3050,
    "unit": "₹ per quintal"
  },
  "analytics": {
    "trend_direction": "UP",
    "trend_label": "Prices rising",
    "seven_day_avg": 2980
  }
}
```

### Field Definitions

| Category      | Field             | Type   | Description                                         | Required |
| :------------ | :---------------- | :----- | :-------------------------------------------------- | :------- |
| **Time**      | `report_date`     | String | Date of the price report (YYYY-MM-DD)               | Yes      |
| **Location**  | `location`        | Object | Nested state, district, and market (mandi) info     | Yes      |
| **Commodity** | `commodity`       | Object | Grain name, variety, and grade (e.g., FAQ, Premium) | Yes      |
| **Prices**    | `prices.modal`    | Number | Most frequent price recorded (₹ per quintal)        | Yes      |
|               | `prices.min/max`  | Number | Daily range (₹ per quintal)                         | Yes      |
| **Analytics** | `trend_direction` | String | UP (Rising), DOWN (Falling), or STABLE              | Yes      |
|               | `seven_day_avg`   | Number | Rolling average for context                         | Yes      |

---

---

## 5. Chat & Negotiation – Data Contract

This section defines the transactional chat system for one-to-one negotiation between farmers and buyers on specific grain listings.

### Chat Thread Structure

A chat thread represents an ongoing negotiation between one farmer and one buyer about a specific grain listing.

```json
{
  "id": "thread-123",
  "listing_id": "lst-001",
  "farmer_id": "frm-101",
  "buyer_id": "byr-501",
  "status": "OPEN",
  "created_at": "2024-03-24T10:00:00Z",
  "last_message_at": "2024-03-24T14:30:00Z"
}
```

**Thread Status Values:**

- `OPEN`: Active negotiation ongoing
- `DEAL_CLOSED`: Agreement reached, transaction finalized
- `EXPIRED`: Listing expired or no longer available

### Message Structure

Each message within a thread can be plain text or a price offer.

```json
{
  "id": "msg-7890",
  "thread_id": "thread-123",
  "sender_role": "BUYER",
  "message_type": "OFFER",
  "content": "Can you do ₹2,400 per quintal for 500kg?",
  "offered_price": 2400,
  "timestamp": "2024-03-24T14:30:00Z"
}
```

**Message Types:**

- `TEXT`: Regular text message (e.g., "Is this still available?")
- `OFFER`: Price negotiation with `offered_price` field (₹ per quintal)

**Sender Roles:**

- `FARMER`: The seller who created the listing
- `BUYER`: The interested buyer

### How Offers Work

1. Buyer views a grain listing (e.g., Wheat at ₹2,500/quintal)
2. Buyer sends an offer message: "Can you do ₹2,400?"
3. System stores `message_type: OFFER` with `offered_price: 2400`
4. Farmer receives notification and can accept or counter-offer
5. When deal agreed, farmer marks thread as `DEAL_CLOSED`

### Field Definitions

| Entity  | Field           | Type   | Description                                    | Required |
| :------ | :-------------- | :----- | :--------------------------------------------- | :------- |
| Thread  | `id`            | String | Unique thread identifier                       | Yes      |
|         | `listing_id`    | String | Reference to the grain listing being discussed | Yes      |
|         | `farmer_id`     | String | User ID of the farmer                          | Yes      |
|         | `buyer_id`      | String | User ID of the buyer                           | Yes      |
|         | `status`        | String | OPEN \| DEAL_CLOSED \| EXPIRED                 | Yes      |
| Message | `id`            | String | Unique message identifier                      | Yes      |
|         | `thread_id`     | String | Parent thread reference                        | Yes      |
|         | `sender_role`   | String | FARMER \| BUYER                                | Yes      |
|         | `message_type`  | String | TEXT \| OFFER                                  | Yes      |
|         | `content`       | String | Message text content                           | Yes      |
|         | `offered_price` | Number | Price offer in ₹/quintal (for OFFER type)      | No       |
|         | `timestamp`     | String | ISO8601 timestamp                              | Yes      |

---

---

## 6. Knowledge & Advisory Article – Data Contract

This section defines the structure for actionable farming knowledge articles specifically for grain farmers.

### Knowledge Article Structure

A knowledge article provides practical, grain-specific advice to help farmers make better decisions about storage, selling, and best practices.

```json
{
  "id": "ka-wheat-storage-001",
  "title": "Best Way to Store Wheat After Harvest",
  "summary": "Learn how to protect your wheat from moisture and pests during monsoon season",
  "grain": "Wheat",
  "category": "STORAGE",
  "content_text": "After harvesting wheat, dry it in the sun for 2-3 days until moisture is below 12%. Store in clean jute bags in a dry, well-ventilated room. Keep bags 6 inches away from walls to prevent dampness. Check weekly for signs of pests or moisture.",
  "content_type": "TEXT",
  "language": "en",
  "actionable_tip": "Dry wheat until grains break cleanly when you bite them. Store away from walls.",
  "last_updated": "2024-03-20T00:00:00Z"
}
```

### Article Categories (Farmer-Friendly)

| Category         | What It Covers                                         | Example Topics                                |
| :--------------- | :----------------------------------------------------- | :-------------------------------------------- |
| `STORAGE`        | How to store grain safely after harvest                | Drying methods, pest control, moisture tips   |
| `SELLING`        | When and how to sell grain for better prices           | Market timing, quality grading, negotiation   |
| `PRICE_TIMING`   | Understanding market price trends                      | Best months to sell, demand patterns          |
| `SCHEMES`        | Government schemes and subsidies for grain farmers     | MSP, crop insurance, Kisan Credit Card        |
| `BEST_PRACTICES` | Proven farming techniques to improve yield and quality | Seed selection, soil testing, organic methods |

### Multilingual Support

Cultiv8 supports knowledge in multiple Indian languages to ensure accessibility:

- `en` - English
- `hi` - Hindi (हिन्दी)
- `mr` - Marathi (मराठी)

Additional languages can be added as the platform grows.

### Field Definitions

| Field            | Type   | Description                                                      | Required |
| :--------------- | :----- | :--------------------------------------------------------------- | :------- |
| `id`             | String | Unique article identifier                                        | Yes      |
| `title`          | String | Clear, descriptive article title                                 | Yes      |
| `summary`        | String | One-line summary (helps farmers decide if relevant)              | Yes      |
| `grain`          | String | Wheat \| Paddy \| Maize \| Jowar \| Bajra \| Soybean \| Chickpea | Yes      |
| `category`       | String | Article category (see table above)                               | Yes      |
| `content_text`   | String | Main article content (simple, practical language)                | Yes      |
| `content_type`   | String | TEXT \| VIDEO \| AUDIO (for future multimedia)                   | Yes      |
| `language`       | String | ISO language code (en, hi, mr)                                   | Yes      |
| `actionable_tip` | String | 1-2 line quick takeaway (very simple)                            | Yes      |
| `last_updated`   | String | ISO8601 date (helps farmers trust content is current)            | Yes      |

### Why This Matters for Farmers

- **Grain-Specific**: Advice tailored to the exact crop they grow
- **Actionable**: No theory—only practical steps they can take today
- **Simple Language**: Written for farmers with basic education
- **Multilingual**: Accessible in their preferred language
- **Mobile-Friendly**: Short content suitable for low-end smartphones
- **Updated**: Farmers can trust the information is current

---

---

## 7. Trust, Ratings & Quality – Data Contract

This section defines the transaction-based trust system for farmer ratings and quality verification in the grain marketplace.

### Farmer Rating Structure

A farmer rating represents buyer feedback after a completed grain deal. Ratings are transaction-based and grain-specific.

```json
{
  "id": "rating-1001",
  "farmer_id": "frm-101",
  "buyer_id": "byr-501",
  "listing_id": "lst-001",
  "rating": 5,
  "review_text": "Excellent quality wheat, properly dried and clean. Delivery on time.",
  "grain": "Wheat",
  "deal_price": 2400,
  "created_at": "2024-03-25T10:00:00Z"
}
```

### Aggregated Trust Profile

A farmer trust profile summarizes reliability metrics computed from transaction history.

```json
{
  "farmer_id": "frm-101",
  "average_rating": 4.7,
  "total_reviews": 23,
  "verified_badges": [
    "VERIFIED_FARMER",
    "ON_TIME_DELIVERY",
    "QUALITY_CONSISTENT"
  ],
  "quality_tags": ["FAQ_GRADE", "CLEAN_STORAGE", "MOISTURE_TESTED"]
}
```

### Verified Badges

Badges are earned based on transaction history and farmer behavior:

| Badge Code           | Label              | Criteria                                  |
| :------------------- | :----------------- | :---------------------------------------- |
| `VERIFIED_FARMER`    | Verified Farmer    | Identity verified by platform             |
| `ON_TIME_DELIVERY`   | On-Time Delivery   | 90%+ deliveries on time (10+ deals)       |
| `QUALITY_CONSISTENT` | Consistent Quality | 4.5+ average rating across 15+ deals      |
| `RESPONSIVE`         | Quick Response     | Responds to buyer messages within 2 hours |
| `FAIR_PRICING`       | Fair Pricing       | Prices within 10% of market average       |

### Quality Tags

Quality tags are informational descriptors (not certifications) that help buyers assess grain quality.

| Tag Code                | Label                   | Description                                     |
| :---------------------- | :---------------------- | :---------------------------------------------- |
| `FAQ_GRADE`             | FAQ Grade               | Fair Average Quality (industry standard)        |
| `ORGANIC_SELF_DECLARED` | Organic (Self-Declared) | Farmer declares organic farming (not certified) |
| `MOISTURE_TESTED`       | Moisture Tested         | Moisture content verified before storage        |
| `CLEAN_STORAGE`         | Clean Storage           | Stored in clean, pest-free conditions           |
| `FRESH_HARVEST`         | Fresh Harvest           | Harvested within last 30 days                   |
| `PREMIUM_GRADE`         | Premium Grade           | Superior quality grains (buyer-verified)        |

**Important**: Tags are descriptive only, not legal certifications. They represent farmer declarations and buyer feedback.

### Field Definitions

| Entity        | Field             | Type    | Description                            | Required |
| :------------ | :---------------- | :------ | :------------------------------------- | :------- |
| Rating        | `id`              | String  | Unique rating identifier               | Yes      |
|               | `farmer_id`       | String  | Farmer being rated                     | Yes      |
|               | `buyer_id`        | String  | Buyer providing rating                 | Yes      |
|               | `listing_id`      | String  | Completed deal reference               | Yes      |
|               | `rating`          | Integer | 1 to 5 stars                           | Yes      |
|               | `review_text`     | String  | Optional buyer comment (max 500 chars) | No       |
|               | `grain`           | String  | Grain type for this deal               | Yes      |
|               | `deal_price`      | Number  | Final agreed price (₹/quintal)         | Yes      |
| Trust Profile | `farmer_id`       | String  | Farmer identifier                      | Yes      |
|               | `average_rating`  | Number  | Average of all ratings (1-5)           | Yes      |
|               | `total_reviews`   | Integer | Count of completed deal ratings        | Yes      |
|               | `verified_badges` | Array   | List of earned badge codes             | Yes      |
|               | `quality_tags`    | Array   | List of quality tag codes              | Yes      |

### How Trust Helps Buyers

- **Transaction History**: See how many deals farmer has completed
- **Quality Signal**: Average rating indicates reliability
- **Specific Feedback**: Read what other buyers experienced
- **Risk Reduction**: Badges and tags reduce uncertainty
- **Price Context**: Know if price was fair for similar deals

### Why This Design

- **Deal-Based**: Trust earned through actual transactions, not social metrics
- **Grain-Specific**: Quality matters vary by crop
- **Simple**: Easy for farmers to understand and improve
- **Transparent**: Buyers see exactly what others experienced
- **Non-Authoritative Tags**: Avoids legal liability while providing useful signals

---

## 8. Authentication (Future)

### POST /api/auth/register

Registers a new user (Farmer or Buyer).

### POST /api/auth/login

Authenticates a user and returns a session token.
