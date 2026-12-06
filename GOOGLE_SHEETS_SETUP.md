# Google Sheets Form Integration Setup (Zero Backend Required)

All 4 website forms (**Become a Seller**, **Business Partnerships**, **Investor Relations**, and **Contact Us**) automatically send their data to your Google Sheet once you deploy a free Google Apps Script Web App and paste its URL into Vercel (or `src/config/company.ts`).

---

## Step 1 — Create Your Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a new spreadsheet (e.g. **TD Vithani Website Submissions**).
2. In the top menu, click **Extensions → Apps Script**.

---

## Step 2 — Paste This Apps Script (`Code.gs`)

Delete any existing code in `Code.gs` and paste the script below:

```javascript
const SHEET_CONFIG = {
  seller_application: {
    tabName: "Seller_Applications",
    headers: [
      "Reference ID",
      "Submitted At",
      "Full Name",
      "Email",
      "Mobile Number",
      "WhatsApp Number",
      "City",
      "State",
      "Country",
      "Seller Type",
      "Business Name",
      "GST Number",
      "Business Address",
      "Existing Website",
      "Social Profile",
      "Currently Sells",
      "Current Channels",
      "Interested Categories",
      "Monthly Capacity",
      "Preferred Channels",
      "Interested Brands",
      "Interested Products",
      "Partnership Type",
      "Additional Message",
    ],
    mapRow: (d) => [
      d.referenceId || "",
      d.submittedAt || new Date().toISOString(),
      d.fullName || "",
      d.email || "",
      d.mobileNumber || "",
      d.whatsappNumber || "",
      d.city || "",
      d.state || "",
      d.country || "",
      d.sellerType || "",
      d.businessName || "",
      d.gstNumber || "",
      d.businessAddress || "",
      d.existingWebsite || "",
      d.socialProfile || "",
      d.currentlySells || "",
      d.currentSellingChannels || "",
      d.interestedCategories || "",
      d.estimatedMonthlyCapacity || "",
      d.preferredSellingChannels || "",
      d.interestedBrands || "",
      d.interestedProducts || "",
      d.partnershipType || "",
      d.additionalMessage || "",
    ],
  },
  business_partnership: {
    tabName: "Business_Partnerships",
    headers: [
      "Reference ID",
      "Submitted At",
      "Full Name",
      "Company Name",
      "Email",
      "Phone",
      "Partner Type",
      "City / Region",
      "Message",
    ],
    mapRow: (d) => [
      d.referenceId || "",
      d.submittedAt || new Date().toISOString(),
      d.fullName || "",
      d.companyName || "",
      d.email || "",
      d.phone || "",
      d.partnerType || "",
      d.cityRegion || "",
      d.message || "",
    ],
  },
  investor_enquiry: {
    tabName: "Investor_Enquiries",
    headers: [
      "Reference ID",
      "Submitted At",
      "Full Name",
      "Firm Name",
      "Email",
      "Phone",
      "Enquiry Focus",
      "Message",
    ],
    mapRow: (d) => [
      d.referenceId || "",
      d.submittedAt || new Date().toISOString(),
      d.fullName || "",
      d.firmName || "",
      d.email || "",
      d.phone || "",
      d.enquiryFocus || "",
      d.message || "",
    ],
  },
  contact_enquiry: {
    tabName: "Contact_Enquiries",
    headers: [
      "Reference ID",
      "Submitted At",
      "Full Name",
      "Email",
      "Phone",
      "Category",
      "Organization",
      "Message",
    ],
    mapRow: (d) => [
      d.referenceId || "",
      d.submittedAt || new Date().toISOString(),
      d.fullName || "",
      d.email || "",
      d.phone || "",
      d.category || "",
      d.organization || "",
      d.message || "",
    ],
  },
};

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const cfg = SHEET_CONFIG[data.formType];

    if (!cfg) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Unknown formType" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(cfg.tabName);
    if (!sheet) {
      sheet = ss.insertSheet(cfg.tabName);
      sheet.appendRow(cfg.headers);
      sheet.getRange(1, 1, 1, cfg.headers.length).setFontWeight("bold");
    } else if (sheet.getLastRow() === 0) {
      sheet.appendRow(cfg.headers);
    }

    sheet.appendRow(cfg.mapRow(data));

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, referenceId: data.referenceId || "" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

---

## Step 3 — Deploy as a Web App
1. Click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** → choose **Web app**.
3. Set:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Click **Deploy**, authorize the script when prompted, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

---

## Step 4 — Connect to Your Website & Vercel
Choose **either** option:

- **Option A — Vercel Environment Variable (Recommended):**
  1. In Vercel → **Project Settings → Environment Variables**, add:
     - **Name:** `VITE_GOOGLE_SHEETS_WEBHOOK_URL`
     - **Value:** `https://script.google.com/macros/s/.../exec`
  2. Redeploy your Vercel project.

- **Option B — Direct in Code (`src/config/company.ts`):**
  1. Open `src/config/company.ts` and paste the URL in `integrations.googleSheetWebAppUrl`.
  2. Commit and push to GitHub.
