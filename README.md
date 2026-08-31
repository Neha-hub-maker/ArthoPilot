# ArthoPilot (অর্থপাইলট) - MVP

**ArthoPilot** is a simple, lightweight, bilingual (Bengali & English) web application that helps entrepreneurs and business owners in Bangladesh generate a personalized document checklist tailored to their business structure and regulatory status.

---

## 🚀 Key Features

1. **Instant Bilingual Switch (বাংলা / English)**: Toggle anytime between English and Bengali without losing progress or resetting answers.
2. **4-Step Streamlined Diagnostic Flow**:
   - **Step 1 (Entity Type)**: Sole Proprietorship (*একমালিকানা*), Partnership Firm (*অংশীদারি*), or Private Limited Company (*প্রাইভেট লিমিটেড*).
   - **Step 2 (Trade Licence)**: Active, Expired, or None.
   - **Step 3 (Tax/VAT)**: e-TIN & BIN, e-TIN only, or None/Unsure.
   - **Step 4 (Premises)**: Commercial rented, owned/home-based, or online/e-commerce.
3. **Smart Decision Engine with Source Verification**:
   - Every document requirement is marked in `script.js` with `// SOURCE NEEDED: [requirement name]` for easy auditing against official Bangladesh Bank, NBR, and RJSC guidelines.
   - Accurately mandates 13-digit BIN registration for Private Limited companies.
   - Highlights actionable alerts (e.g., missing Trade Licence warnings).
4. **High-Performance Interactive Checklist**:
   - Zero-flicker instant checkbox toggling with dedicated DOM state updates and scroll preservation.
   - Real-time "Readiness Progress" bar.
   - **Print / Save PDF**: Formatted clean print output for taking to the bank.
   - **Copy Checklist**: Formats a text/markdown checklist straight to the clipboard.
5. **Zero Dependencies / Pure Vanilla Stack**:
   - Built exclusively with semantic HTML5, modern responsive CSS3 (mobile-first), and vanilla ES6+ JavaScript.
   - Built-in `<noscript>` fallback for environments without active scripts.
   - Runs directly in any modern browser without servers or build tools.

---

## 📂 File Structure

```text
Arthopilot with Claude+Antiravity/
├── index.html       # Semantic HTML5 layout, wizard container & results views
├── style.css        # Clean, modern, responsive CSS with typography & print rules
├── script.js        # Bilingual dictionary, decision matrix & UI handlers
└── README.md        # Documentation and overview
```

---

## 🛠️ How to Run

1. Simply double-click `index.html` or open it with any web browser (Chrome, Edge, Firefox, Safari).
2. Or serve it with any local static HTTP server (e.g., Python `python -m http.server 8000` or VS Code Live Server).

---

## ⚖️ Source Verification Tags in Code

In `script.js`, all document requirements are annotated:
- `// SOURCE NEEDED: Valid Trade Licence (Sole Proprietorship)`
- `// SOURCE NEEDED: National ID / Passport of Proprietor`
- `// SOURCE NEEDED: Passport-size Photographs of Proprietor`
- `// SOURCE NEEDED: Nominee Photograph and NID Copy`
- `// SOURCE NEEDED: e-TIN Certificate of Proprietor`
- `// SOURCE NEEDED: Business Address Proof / Utility Bill`
- `// SOURCE NEEDED: Business Rubber Stamp / Seal`
- `// SOURCE NEEDED: Introducer Account Information`
- `// SOURCE NEEDED: Partnership Deed (Registered or Notarized on Stamp)`
- `// SOURCE NEEDED: Partners Resolution to Open and Operate Bank Account`
- `// SOURCE NEEDED: Certificate of Incorporation (RJSC)`
- `// SOURCE NEEDED: Certified Memorandum and Articles of Association (MoA & AoA)`
- `// SOURCE NEEDED: Certified Form XII (List of Directors)`
- `// SOURCE NEEDED: RJSC Form X / Schedule of Shareholders (Certified Copy)`
- `// SOURCE NEEDED: Board of Directors Resolution to Open Account and Nominate Signatories`
- `// SOURCE NEEDED: Company VAT / BIN Registration (13-digit)`
- *...and more.*
