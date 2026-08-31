/**
 * ArthoPilot MVP - Core Application Script
 * Bilingual Smart Document Checklist Navigator for Bangladeshi Businesses
 */

// =============================================================================
// 1. DATA & I18N LOCALIZATION DICTIONARY
// =============================================================================

const I18N = {
  bn: {
    appTagline: "স্মার্ট ডকুমেন্ট নেভিগেটর",
    stepLabel: "প্রশ্ন {current} / {total}",
    btnBack: "পিছনে",
    btnNext: "পরবর্তী",
    btnSeeChecklist: "চেকলিস্ট দেখুন",
    btnRestart: "পুনরায় শুরু করুন",
    btnPrint: "প্রিন্ট / PDF সেভ করুন",
    btnCopy: "চেকলিস্ট কপি করুন",
    toastCopied: "চেকলিস্ট সফলভাবে ক্লিপবোর্ডে কপি করা হয়েছে!",
    readinessTitle: "প্রস্তুতির অগ্রগতি",
    readinessCounter: "{ready} / {total} প্রস্তুত ({percent}%)",
    statusReady: "ডকুমেন্ট তালিকা প্রস্তুত",
    resultMainTitle: "ব্যবসা ব্যাংক অ্যাকাউন্ট খোলার চেকলিস্ট",
    resultSubtitle: "আপনার উত্তরের ভিত্তিতে ব্যাংক অ্যাকাউন্ট খোলার জন্য প্রয়োজনীয় কাগজপত্রের তালিকা:",
    badgeMandatory: "আবশ্যক",
    badgeConditional: "শর্তসাপেক্ষ",
    comingSoonBadge: "শীঘ্রই আসছে",
    disclaimer: "সতর্কীকরণ: এই চেকলিস্টটি বাংলাদেশ ব্যাংক এবং বিভিন্ন বাণিজ্যিক ব্যাংকের সাধারণ নীতিমালার ভিত্তিতে তৈরি। নির্দিষ্ট ব্যাংকের শাখাভেদে অতিরিক্ত কিছু কাগজপত্র চাইতে পারে। এছাড়াও ব্যাংক তাদের নিজস্ব 'অ্যাকাউন্ট ওপেনিং ফর্ম' এবং 'সিগনেচার কার্ড' প্রদান করবে, যা ব্যাংক কর্মকর্তার উপস্থিতিতে পূরণ ও স্বাক্ষর করতে হবে।",

    // Categories
    catIdentity: "১. সত্ত্বা ও মূল ব্যবসায়িক ডকুমেন্টস",
    catTaxAddress: "২. কর, ভ্যাট ও ঠিকানার প্রমাণ",
    catBankingSignatory: "৩. ব্যাংক ও পরিচালনাসংক্রান্ত ডকুমেন্টস",

    // Entity types for badge
    entitySole: "একমালিকানা ব্যবসা (Sole Proprietorship)",
    entityPartnership: "অংশীদারি ব্যবসা (Partnership)",
    entityCompany: "প্রাইভেট লিমিটেড কোম্পানি (Private Ltd)",

    // Warning Alerts
    warningTradeLicenceMissingTitle: "জরুরি সতর্কতা: ট্রেড লাইসেন্স বাধ্যতামূলক",
    warningTradeLicenceMissingDesc: "বাংলাদেশ ব্যাংকের নিয়ম অনুযায়ী বৈধ ও হালনাগাদ ট্রেড লাইসেন্স ছাড়া কোনো বাণিজ্যিক ব্যাংক ব্যবসায়িক অ্যাকাউন্ট খুলতে পারবে না। প্রথমে আপনার সংশ্লিষ্ট সিটি কর্পোরেশন, পৌরসভা বা ইউনিয়ন পরিষদ থেকে ট্রেড লাইসেন্স সংগ্রহ করুন।",
    warningTradeLicenceExpiredTitle: "সতর্কতা: মেয়াদোত্তীর্ণ ট্রেড লাইসেন্স নবায়ন প্রয়োজন",
    warningTradeLicenceExpiredDesc: "ব্যাংক অ্যাকাউন্ট খোলার জন্য চলতি অর্থবছরের হালনাগাদ ট্রেড লাইসেন্স প্রয়োজন হবে। পুরানো লাইসেন্স থাকলে তা নবায়ন করে নিন।",
    warningTinMissingTitle: "পরামর্শ: ই-টিন (e-TIN) সংগ্রহ করুন",
    warningTinMissingDesc: "ব্যবসায়িক লেনদেন ও ব্যাংক হিসাবের জন্য ই-টিন সার্টিফিকেট আবশ্যক। আপনি খুব সহজেই NBR এর ওয়েবসাইটে বিনামূল্যে কয়েক মিনিটের মধ্যে ই-টিন তৈরি করে নিতে পারেন।"
  },
  en: {
    appTagline: "Smart Business Document Navigator",
    stepLabel: "Question {current} of {total}",
    btnBack: "Back",
    btnNext: "Next",
    btnSeeChecklist: "View Checklist",
    btnRestart: "Start Over",
    btnPrint: "Print / Save PDF",
    btnCopy: "Copy Checklist",
    toastCopied: "Checklist copied to clipboard successfully!",
    readinessTitle: "Readiness Progress",
    readinessCounter: "{ready} of {total} ready ({percent}%)",
    statusReady: "Document Checklist Ready",
    resultMainTitle: "Checklist for Opening a Business Bank Account",
    resultSubtitle: "Based on your responses, here is the exact list of documents required by banks in Bangladesh:",
    badgeMandatory: "Mandatory",
    badgeConditional: "Conditional",
    comingSoonBadge: "Coming Soon",
    disclaimer: "Disclaimer: This checklist is based on standard Bangladesh Bank regulations and commercial banking practices. Requirements may slightly vary depending on the specific bank branch. The bank will also provide their own Account Opening Form and Signature Card(s) which must be filled and signed in front of a bank officer.",

    // Categories
    catIdentity: "1. Core Entity & Business Registration",
    catTaxAddress: "2. Tax, VAT & Business Address Proof",
    catBankingSignatory: "3. Banking Operations & Signatories",

    // Entity types for badge
    entitySole: "Sole Proprietorship",
    entityPartnership: "Partnership Firm",
    entityCompany: "Private Limited Company",

    // Warning Alerts
    warningTradeLicenceMissingTitle: "Action Required: Trade Licence is Mandatory",
    warningTradeLicenceMissingDesc: "Under Bangladesh Bank regulations, commercial banks cannot open a business account without a valid Trade Licence. Please obtain a Trade Licence from your City Corporation, Municipality, or Union Parishad first.",
    warningTradeLicenceExpiredTitle: "Notice: Trade Licence Renewal Required",
    warningTradeLicenceExpiredDesc: "Banks require the trade licence to be up-to-date for the current fiscal year. Please renew your expired licence before visiting the branch.",
    warningTinMissingTitle: "Recommendation: Obtain an e-TIN",
    warningTinMissingDesc: "An e-TIN certificate is mandatory for commercial banking accounts. You can register and download an e-TIN instantly for free on the NBR website."
  }
};

// =============================================================================
// 2. QUESTIONNAIRE DEFINITION (5 Simple Questions)
// =============================================================================

const QUESTIONS = [
  {
    id: "q1_objective",
    title: {
      bn: "আপনি বর্তমানে কী করতে চাচ্ছেন?",
      en: "What are you trying to do right now?"
    },
    desc: {
      bn: "আপনার বর্তমান লক্ষ্য নির্বাচন করুন",
      en: "Select your current business objective"
    },
    options: [
      {
        value: "open_bank_account",
        label: {
          bn: "ব্যবসায়িক ব্যাংক অ্যাকাউন্ট খোলা",
          en: "Open a Business Bank Account"
        },
        subtext: {
          bn: "কারেন্ট / চলতি হিসাব খোলার প্রয়োজনীয় চেকলিস্ট",
          en: "Get the complete checklist to open a current/business account"
        },
        disabled: false
      },
      {
        value: "rjsc_registration",
        label: {
          bn: "কোম্পানি বা পার্টনারশিপ নিবন্ধন (RJSC)",
          en: "Register with RJSC"
        },
        subtext: {
          bn: "যৌথমূলধন কোম্পানি ও ফার্মসমূহের পরিদপ্তর থেকে নিবন্ধন",
          en: "Incorporate a Private Limited company or register a firm"
        },
        disabled: true // Coming soon per prompt requirement
      },
      {
        value: "file_taxes_vat",
        label: {
          bn: "ট্যাক্স ও ভ্যাট সংক্রান্ত কাগজপত্র প্রস্তুত",
          en: "Tax & VAT Filing Setup"
        },
        subtext: {
          bn: "e-TIN, রিটার্ন দাখিল ও BIN নিবন্ধন প্রক্রিয়া",
          en: "Obtain e-TIN, BIN and prepare documents for tax filing"
        },
        disabled: true // Coming soon per prompt requirement
      }
    ]
  },
  {
    id: "q2_entity_type",
    title: {
      bn: "আপনার ব্যবসার ধরন বা কাঠামো কী?",
      en: "What is your business structure?"
    },
    desc: {
      bn: "আপনার ব্যবসার আইনি ধরন নির্বাচন করুন",
      en: "Select the legal form of your business entity"
    },
    options: [
      {
        value: "sole_proprietorship",
        label: {
          bn: "একমালিকানা ব্যবসা (Sole Proprietorship)",
          en: "Sole Proprietorship / Sole Trader"
        },
        subtext: {
          bn: "একক মালিকানাধীন ব্যবসা প্রতিষ্ঠান বা দোকান",
          en: "Owned and operated by an individual"
        },
        disabled: false
      },
      {
        value: "partnership",
        label: {
          bn: "অংশীদারি ব্যবসা (Partnership Firm)",
          en: "Partnership Firm"
        },
        subtext: {
          bn: "দুই বা ততোধিক অংশীদার দ্বারা চুক্তিভিত্তিক পরিচালিত",
          en: "Jointly owned by two or more partners under a deed"
        },
        disabled: false
      },
      {
        value: "private_limited",
        label: {
          bn: "প্রাইভেট লিমিটেড কোম্পানি (Private Ltd)",
          en: "Private Limited Company (Ltd)"
        },
        subtext: {
          bn: "RJSC থেকে ইনকর্পোরেটেড ও শেয়ারহোল্ডারভিত্তিক কোম্পানি",
          en: "Incorporated with RJSC under Company Act 1994"
        },
        disabled: false
      }
    ]
  },
  {
    id: "q3_trade_licence",
    title: {
      bn: "আপনার কি বৈধ ট্রেড লাইসেন্স আছে?",
      en: "Do you have a valid Trade Licence?"
    },
    desc: {
      bn: "সিটি কর্পোরেশন, পৌরসভা বা ইউনিয়ন পরিষদ কর্তৃক প্রদত্ত",
      en: "Issued by City Corporation, Municipality, or Union Parishad"
    },
    options: [
      {
        value: "valid",
        label: {
          bn: "হ্যাঁ, হালনাগাদ ও কার্যকর ট্রেড লাইসেন্স আছে",
          en: "Yes, I have an active & valid Trade Licence"
        },
        subtext: {
          bn: "চলতি অর্থবছরের নবায়নকৃত লাইসেন্স প্রস্তুত রয়েছে",
          en: "Renewed for the current financial year"
        },
        disabled: false
      },
      {
        value: "expired",
        label: {
          bn: "আছে, তবে মেয়াদ শেষ হয়েছে (নবায়ন দরকার)",
          en: "Yes, but it is expired (needs renewal)"
        },
        subtext: {
          bn: "পূর্বের লাইসেন্স আছে কিন্তু বর্তমান অর্থবছরে নবায়ন করা হয়নি",
          en: "Have a previous licence that needs recent renewal"
        },
        disabled: false
      },
      {
        value: "none",
        label: {
          bn: "না, এখনো ট্রেড লাইসেন্স নেই",
          en: "No, I do not have a Trade Licence yet"
        },
        subtext: {
          bn: "ট্রেড লাইসেন্সের জন্য এখনো আবেদন করা হয়নি",
          en: "Have not applied for a Trade Licence yet"
        },
        disabled: false
      }
    ]
  },
  {
    id: "q4_tax_vat",
    title: {
      bn: "আপনার ট্যাক্স (e-TIN) এবং ভ্যাট (BIN) এর অবস্থা কী?",
      en: "What is your Tax (e-TIN) and VAT (BIN) status?"
    },
    desc: {
      bn: "জাতীয় রাজস্ব বোর্ড (NBR) নিবন্ধন সংক্রান্ত তথ্য",
      en: "National Board of Revenue (NBR) registration details"
    },
    options: [
      {
        value: "tin_and_bin",
        label: {
          bn: "e-TIN এবং ভ্যাট (BIN) দুটোই আছে",
          en: "I have both e-TIN and 13-digit BIN / VAT Certificate"
        },
        subtext: {
          bn: "টিন ও ১৩ সংখ্যার বিজনেস আইডেন্টিফিকেশন নাম্বার রয়েছে",
          en: "Fully registered with NBR for Income Tax and VAT"
        },
        disabled: false
      },
      {
        value: "tin_only",
        label: {
          bn: "শুধু e-TIN সার্টিফিকেট আছে (ভ্যাট/BIN নেই)",
          en: "I have an e-TIN certificate only (No VAT/BIN yet)"
        },
        subtext: {
          bn: "ব্যক্তিগত বা প্রতিষ্ঠানের ১২ সংখ্যার ই-টিন আছে",
          en: "Have 12-digit Taxpayer Identification Number"
        },
        disabled: false
      },
      {
        value: "none",
        label: {
          bn: "কোনোটিই নেই / নিশ্চিত নই",
          en: "Neither / Not sure"
        },
        subtext: {
          bn: "এখনো ই-টিন বা ভ্যাট সার্টিফিকেট তৈরি করা হয়নি",
          en: "Have not registered with NBR yet"
        },
        disabled: false
      }
    ]
  },
  {
    id: "q5_premises",
    title: {
      bn: "আপনার ব্যবসায়িক কার্যালয় বা স্থানের ধরন কী?",
      en: "What is the status of your business location / premises?"
    },
    desc: {
      bn: "ব্যাংক যাচাইয়ের জন্য ঠিকানার প্রমাণপত্র সংক্রান্ত",
      en: "Relevant for address verification and rental deed requirements"
    },
    options: [
      {
        value: "commercial_rented",
        label: {
          bn: "বাণিজ্যিক ভাড়া করা অফিস / দোকান (ভাড়া চুক্তিপত্র আছে)",
          en: "Rented Commercial Office / Shop (with Rental Agreement)"
        },
        subtext: {
          bn: "মালিকের সাথে নন-জুডিশিয়াল স্ট্যাম্পে ভাড়ার চুক্তিপত্র রয়েছে",
          en: "Rental agreement signed on non-judicial stamp"
        },
        disabled: false
      },
      {
        value: "owned_or_home",
        label: {
          bn: "নিজস্ব সম্পত্তি / বাসা থেকে পরিচালিত ব্যবসা",
          en: "Owned Property / Home-based Operation"
        },
        subtext: {
          bn: "নিজের জমাবন্দী/দলিল বা আবাসিক ঠিকানায় পরিচালিত",
          en: "Operating from owned premises or home address"
        },
        disabled: false
      },
      {
        value: "online_only",
        label: {
          bn: "অনলাইন / ফেসবুক ভিত্তিক (নির্দিষ্ট বাণিজ্যিক দোকান নেই)",
          en: "Online / E-commerce (No physical commercial outlet)"
        },
        subtext: {
          bn: "হোম অফিস বা ভার্চুয়াল প্ল্যাটফর্মে পরিচালিত ব্যবসা",
          en: "Home-office or virtual operations"
        },
        disabled: false
      }
    ]
  }
];

// =============================================================================
// 3. DECISION MATRIX & DOCUMENT REQUIREMENTS
// Each document is marked with // SOURCE NEEDED: [requirement name]
// for standard Bangladesh Bank, NBR, and RJSC compliance auditing.
// =============================================================================

function generateChecklistData(answers, lang) {
  const entity = answers.q2_entity_type || "sole_proprietorship";
  const tradeLicenceStatus = answers.q3_trade_licence || "valid";
  const taxStatus = answers.q4_tax_vat || "tin_only";
  const premises = answers.q5_premises || "commercial_rented";

  const alerts = [];
  const groups = [];

  // ---------------------------------------------------------------------------
  // Check Critical Pre-requisite Alerts
  // ---------------------------------------------------------------------------
  if (tradeLicenceStatus === "none") {
    alerts.push({
      type: "danger",
      title: I18N[lang].warningTradeLicenceMissingTitle,
      desc: I18N[lang].warningTradeLicenceMissingDesc
    });
  } else if (tradeLicenceStatus === "expired") {
    alerts.push({
      type: "warning",
      title: I18N[lang].warningTradeLicenceExpiredTitle,
      desc: I18N[lang].warningTradeLicenceExpiredDesc
    });
  }

  if (taxStatus === "none") {
    alerts.push({
      type: "warning",
      title: I18N[lang].warningTinMissingTitle,
      desc: I18N[lang].warningTinMissingDesc
    });
  }

  // ---------------------------------------------------------------------------
  // Category 1: Entity & Core Business Documents
  // ---------------------------------------------------------------------------
  const cat1Items = [];

  if (entity === "sole_proprietorship") {
    // // SOURCE NEEDED: Valid Trade Licence (Sole Proprietorship)
    cat1Items.push({
      id: "doc_trade_licence_sole",
      name: {
        bn: "হালনাগাদ ট্রেড লাইসেন্স (আসল ও ফটোকপি)",
        en: "Valid Trade Licence (Original & Photocopy)"
      },
      note: {
        bn: "সংশ্লিষ্ট সিটি কর্পোরেশন / পৌরসভা / ইউনিয়ন পরিষদ থেকে প্রতিষ্ঠানের নামে ইস্যুকৃত। চলতি অর্থবছরের হতে হবে।",
        en: "Issued in the trade name by City Corporation / Municipality / Union Parishad for current FY."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: National ID / Passport of Proprietor
    cat1Items.push({
      id: "doc_proprietor_nid",
      name: {
        bn: "স্বত্বাধিকারীর জাতীয় পরিচয়পত্র (NID) বা স্মার্ট কার্ড / পাসপোর্ট",
        en: "National ID (Smart NID) / Passport of the Proprietor"
      },
      note: {
        bn: "মূল কপি ভেরিফিকেশনের জন্য সাথে রাখতে হবে এবং সত্যায়িত ফটোকপি জমা দিতে হবে।",
        en: "Photocopy with original for bank officer verification."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Passport-size Photographs of Proprietor
    cat1Items.push({
      id: "doc_proprietor_photo",
      name: {
        bn: "স্বত্বাধিকারীর পাসপোর্ট সাইজের রঙিন ছবি (২ কপি)",
        en: "Passport-size Photographs of the Proprietor (2 copies)"
      },
      note: {
        bn: "সম্প্রতি তোলা রঙিন ছবি। জমা দেওয়ার সময় অ্যাকাউন্ট পরিচয়দানকারী (Introducer) বা ব্যাংক কর্মকর্তা দ্বারা সত্যায়িত হতে হবে।",
        en: "Recent color photographs. Must be attested by the account introducer or bank officer at the time of submission."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Nominee Photograph and NID Copy
    cat1Items.push({
      id: "doc_nominee_info",
      name: {
        bn: "মনোনীত ব্যক্তির (Nominee) ছবি (১ কপি) ও NID ফটোকপি",
        en: "Nominee Photograph (1 copy) and NID Photocopy"
      },
      note: {
        bn: "স্বত্বাধিকারী কর্তৃক পেছনের অংশে সত্যায়িত হতে হবে।",
        en: "Duly attested on the back by the account proprietor."
      },
      mandatory: true
    });

  } else if (entity === "partnership") {
    // // SOURCE NEEDED: Valid Trade Licence in Partnership Firm Name
    cat1Items.push({
      id: "doc_trade_licence_partnership",
      name: {
        bn: "অংশীদারি প্রতিষ্ঠানের নামে হালনাগাদ ট্রেড লাইসেন্স",
        en: "Valid Trade Licence in the Partnership Firm's Name"
      },
      note: {
        bn: "প্রতিষ্ঠানের নামে সংশ্লিষ্ট স্থানীয় কর্তৃপক্ষ থেকে ইস্যুকৃত।",
        en: "Issued in the firm's commercial name."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Partnership Deed (Registered or Notarized on Stamp)
    cat1Items.push({
      id: "doc_partnership_deed",
      name: {
        bn: "অংশীদারি চুক্তিপত্র (Partnership Deed - নোটারাইজড বা নিবন্ধিত)",
        en: "Partnership Deed (Notarized or RJSC Registered)"
      },
      note: {
        bn: "নন-জুডিশিয়াল স্ট্যাম্পে স্বাক্ষরিত ও নোটারী পাবলিক বা RJSC নিবন্ধিত অংশীদারি দলিলের মূল ও সত্যায়িত কপি।",
        en: "Original and attested copy of the Partnership Deed on non-judicial stamp."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: National ID / Passport of All Partners
    cat1Items.push({
      id: "doc_partners_nid",
      name: {
        bn: "সকল অংশীদারের জাতীয় পরিচয়পত্র (NID) / পাসপোর্টের ফটোকপি",
        en: "NID / Passport Photocopies of All Partners"
      },
      note: {
        bn: "চুক্তিপত্রে নাম থাকা প্রতিটি অংশীদারের NID ফটোকপি লাগবে।",
        en: "Required for every partner listed in the partnership deed."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Passport-size Photographs of All Partners & Signatories
    cat1Items.push({
      id: "doc_partners_photo",
      name: {
        bn: "সকল অংশীদার ও স্বাক্ষরকারীদের পাসপোর্ট সাইজের ছবি (প্রতিজনের ২ কপি)",
        en: "Passport-size Photographs of All Partners & Signatories (2 copies each)"
      },
      note: {
        bn: "প্রতিটি অংশীদার এবং যারা অ্যাকাউন্ট পরিচালনা করবেন তাদের ছবি। জমা দেওয়ার সময় অ্যাকাউন্ট পরিচয়দানকারী বা ব্যাংক কর্মকর্তা দ্বারা সত্যায়িত হতে হবে।",
        en: "Recent color photographs of each partner and authorized operator. Must be attested by the account introducer or bank officer at the time of submission."
      },
      mandatory: true
    });

  } else if (entity === "private_limited") {
    // // SOURCE NEEDED: Certificate of Incorporation (RJSC)
    cat1Items.push({
      id: "doc_incorporation_cert",
      name: {
        bn: "ইনকর্পোরেশন সার্টিফিকেট (RJSC Certificate of Incorporation)",
        en: "Certificate of Incorporation (RJSC)"
      },
      note: {
        bn: "যৌথমূলধন কোম্পানি ও ফার্মসমূহের পরিদপ্তর (RJSC) কর্তৃক প্রদত্ত মূল সনদের সত্যায়িত কপি।",
        en: "Certified true copy issued by the Registrar of Joint Stock Companies and Firms."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Certified Memorandum and Articles of Association (MoA & AoA)
    cat1Items.push({
      id: "doc_moa_aoa",
      name: {
        bn: "সংঘস্মারক ও সংঘবিধি (Certified Copy of MoA & AoA)",
        en: "Memorandum & Articles of Association (Certified MoA & AoA)"
      },
      note: {
        bn: "RJSC কর্তৃক সার্টিফাইড সত্য অনুলিপি। ব্যাংকিং ধারা সংবলিত থাকতে হবে।",
        en: "Certified true copy from RJSC containing company objects and banking clauses."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Certified Form XII (List of Directors)
    cat1Items.push({
      id: "doc_form_xii",
      name: {
        bn: "RJSC ফরম ১২ (পরিচালকদের তালিকা / Certified Form XII)",
        en: "RJSC Form XII (Certified List of Directors)"
      },
      note: {
        bn: "RJSC কর্তৃক হালনাগাদ সার্টিফাইড পরিচালকদের তালিকা।",
        en: "Certified list of current company directors issued by RJSC."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: RJSC Form X / Schedule of Shareholders (Certified Copy)
    cat1Items.push({
      id: "doc_form_x",
      name: {
        bn: "RJSC ফরম ১০ / শেয়ারহোল্ডারদের তালিকা (Certified Form X)",
        en: "RJSC Form X / Schedule of Shareholders (Certified Copy)"
      },
      note: {
        bn: "কোম্পানির বর্তমান শেয়ারহোল্ডিং কাঠামো ও মালিকানা নিশ্চিতকরণের জন্য RJSC কর্তৃক সার্টিফাইড অনুলিপি।",
        en: "Certified copy showing the current shareholding structure of the company, issued by RJSC."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Valid Trade Licence in Company Registered Name
    cat1Items.push({
      id: "doc_trade_licence_company",
      name: {
        bn: "কোম্পানির নিবন্ধিত নামে হালনাগাদ ট্রেড লাইসেন্স",
        en: "Valid Trade Licence in the Company's Registered Name"
      },
      note: {
        bn: "কোম্পানির বর্তমান অর্থবছরের ট্রেড লাইসেন্স।",
        en: "Trade licence matching the incorporated company name."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: National ID / Passport of All Directors & Signatories
    cat1Items.push({
      id: "doc_directors_nid",
      name: {
        bn: "সকল পরিচালক এবং হিসাব পরিচালনাকারীদের NID / পাসপোর্ট কপি",
        en: "NID / Passport of All Directors and Account Signatories"
      },
      note: {
        bn: "চেয়ারম্যান, এমডি, পরিচালক এবং অনুমোদিত স্বাক্ষরকারীদের এনআইডি।",
        en: "Smart NID or passport copies for all board members and signatories."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Photographs of Directors & Authorized Signatories
    cat1Items.push({
      id: "doc_directors_photo",
      name: {
        bn: "পরিচালক ও স্বাক্ষরকারীদের পাসপোর্ট সাইজের ছবি (২ কপি করে)",
        en: "Passport-size Photographs of Directors & Signatories (2 copies each)"
      },
      note: {
        bn: "পরিচালক ও হিসাব পরিচালনাকারীদের ছবি। জমা দেওয়ার সময় অ্যাকাউন্ট পরিচয়দানকারী বা ব্যাংক কর্মকর্তা দ্বারা সত্যায়িত হতে হবে।",
        en: "Recent color photographs of directors and signatories. Must be attested by the account introducer or bank officer at the time of submission."
      },
      mandatory: true
    });
  }

  groups.push({
    title: I18N[lang].catIdentity,
    items: cat1Items
  });

  // ---------------------------------------------------------------------------
  // Category 2: Tax, VAT & Business Address Proof
  // ---------------------------------------------------------------------------
  const cat2Items = [];

  if (entity === "sole_proprietorship") {
    // // SOURCE NEEDED: e-TIN Certificate of Proprietor
    cat2Items.push({
      id: "doc_tin_proprietor",
      name: {
        bn: "স্বত্বাধিকারীর ১২ সংখ্যার ই-টিন (e-TIN) সার্টিফিকেট",
        en: "Proprietor's 12-digit e-TIN Certificate"
      },
      note: {
        bn: "জাতীয় রাজস্ব বোর্ড (NBR) থেকে ডাউনলোডকৃত ই-টিন কপি।",
        en: "Downloaded from the official NBR tax portal."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: VAT / BIN Registration Certificate (If applicable)
    if (taxStatus === "tin_and_bin") {
      cat2Items.push({
        id: "doc_vat_bin_sole",
        name: {
          bn: "১৩ সংখ্যার ভ্যাট / বিআইএন (BIN/VAT) নিবন্ধন সনদ",
          en: "13-digit VAT / BIN Registration Certificate"
        },
        note: {
          bn: "যেসব ব্যবসায় ভ্যাট নিবন্ধন প্রযোজ্য তাদের জন্য।",
          en: "Required if your business is registered for VAT."
        },
        mandatory: false
      });
    }

    // // SOURCE NEEDED: Business Address Proof / Utility Bill
    cat2Items.push({
      id: "doc_address_proof_sole",
      name: {
        bn: premises === "commercial_rented"
          ? "বাণিজ্যিক ভাড়ার চুক্তিপত্র ও সাম্প্রতিক ইউটিলিটি বিলের কপি"
          : "ব্যবসার ঠিকানার প্রমাণ (ইউটিলিটি বিল / হোল্ডিং ট্যাক্স রসিদ)",
        en: premises === "commercial_rented"
          ? "Commercial Rental Agreement & Recent Utility Bill Copy"
          : "Proof of Business Address (Utility Bill / Holding Tax Receipt)"
      },
      note: {
        bn: premises === "commercial_rented"
          ? "দোকান/অফিসের ৩০০ টাকার স্ট্যাম্পে ভাড়ার চুক্তি এবং বিদ্যুৎ/গ্যাস বিল।"
          : "ঠিকানা যাচাইয়ের জন্য গ্যাস, বিদ্যুৎ বা পানির সাম্প্রতিক বিলের কপি।",
        en: premises === "commercial_rented"
          ? "Commercial rental agreement on stamp paper and recent electricity/utility bill."
          : "Recent utility bill (electricity, gas, or water) for location verification."
      },
      mandatory: true
    });

  } else if (entity === "partnership") {
    // // SOURCE NEEDED: e-TIN Certificate of Partnership Firm
    cat2Items.push({
      id: "doc_tin_firm",
      name: {
        bn: "অংশীদারি প্রতিষ্ঠানের নামে e-TIN সার্টিফিকেট",
        en: "e-TIN Certificate in the Partnership Firm's Name"
      },
      note: {
        bn: "ফার্মের নামে এনবিআর থেকে ইস্যুকৃত ১২ সংখ্যার ই-টিন।",
        en: "12-digit e-TIN registered specifically in the firm's name."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Personal e-TIN of Individual Partners
    cat2Items.push({
      id: "doc_tin_partners_individual",
      name: {
        bn: "অংশীদারদের ব্যক্তিগত ই-টিন সার্টিফিকেট (e-TIN)",
        en: "Personal e-TIN Certificates of Individual Partners"
      },
      note: {
        bn: "ব্যাংক নীতি অনুযায়ী সকল বা ব্যবস্থাপনা অংশীদারের ব্যক্তিগত টিন সনদ।",
        en: "Personal e-TINs for all partners / managing partner."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Partnership VAT / BIN Registration Certificate
    if (taxStatus === "tin_and_bin") {
      cat2Items.push({
        id: "doc_vat_bin_partnership",
        name: {
          bn: "অংশীদারি ফার্মের ১৩ সংখ্যার ভ্যাট (BIN) সনদ",
          en: "13-digit VAT / BIN Certificate of Partnership Firm"
        },
        note: {
          bn: "ভ্যাট সার্কেল অফিস বা অনলাইন থেকে প্রাপ্ত সনদ।",
          en: "Business Identification Number issued by Customs, Excise & VAT."
        },
        mandatory: false
      });
    }

    // // SOURCE NEEDED: Partnership Business Address Proof
    cat2Items.push({
      id: "doc_address_proof_partnership",
      name: {
        bn: "ফার্মের অফিস ঠিকানার প্রমাণ (ভাড়া চুক্তি ও ইউটিলিটি বিল)",
        en: "Partnership Office Address Proof (Rental Deed & Utility Bill)"
      },
      note: {
        bn: "অফিসের ভাড়ার চুক্তিপত্র এবং প্রতিষ্ঠানের ঠিকানার বিদ্যুৎ/টেলিফোন বিল।",
        en: "Rental agreement for office premises and copy of recent utility bill."
      },
      mandatory: true
    });

  } else if (entity === "private_limited") {
    // // SOURCE NEEDED: Company e-TIN Certificate
    cat2Items.push({
      id: "doc_tin_company",
      name: {
        bn: "কোম্পানির প্রাতিষ্ঠানিক e-TIN সার্টিফিকেট",
        en: "Company's Corporate e-TIN Certificate"
      },
      note: {
        bn: "কোম্পানির নিবন্ধিত নামে এনবিআর থেকে প্রাপ্ত ই-টিন।",
        en: "Corporate e-TIN issued by NBR in the company's registered name."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Company VAT / BIN Registration (13-digit)
    cat2Items.push({
      id: "doc_bin_company",
      name: {
        bn: "কোম্পানির ১৩ সংখ্যার ভ্যাট / বিআইএন সনদ (BIN Certificate)",
        en: "Company's 13-digit VAT / BIN Certificate"
      },
      note: {
        bn: "কোম্পানির ব্যবসায়িক কার্যক্রম ও কর ভ্যাট সনদের কপি।",
        en: "Business Identification Number (BIN) under VAT Online System."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Registered Office Address Proof
    cat2Items.push({
      id: "doc_address_proof_company",
      name: {
        bn: "কোম্পানির নিবন্ধিত প্রধান কার্যালয়ের ঠিকানার প্রমাণ ও ইউটিলিটি বিল",
        en: "Registered Office Address Proof & Utility Bill"
      },
      note: {
        bn: "ভাড়া চুক্তিপত্র / বাণিজ্যিক স্পেসের দলিল এবং বিদ্যুৎ বা গ্যাস বিলের কপি।",
        en: "Commercial lease/tenancy agreement and latest utility invoice."
      },
      mandatory: true
    });
  }

  groups.push({
    title: I18N[lang].catTaxAddress,
    items: cat2Items
  });

  // ---------------------------------------------------------------------------
  // Category 3: Banking Operations, Resolutions & Signatories
  // ---------------------------------------------------------------------------
  const cat3Items = [];

  if (entity === "sole_proprietorship") {
    // // SOURCE NEEDED: Business Rubber Stamp / Seal
    cat3Items.push({
      id: "doc_seal_sole",
      name: {
        bn: "প্রতিষ্ঠানের সিলমোহর (Rubber Stamp / Seal)",
        en: "Business Rubber Stamp / Seal"
      },
      note: {
        bn: "ট্রেড লাইসেন্স অনুযায়ী ব্যবসায়ের নাম সংবলিত রাবার সিল (স্বত্বাধিকারী স্বাক্ষরের জন্য)।",
        en: "Custom rubber stamp bearing enterprise name and 'Proprietor' title."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Introducer Account Information
    cat3Items.push({
      id: "doc_introducer_sole",
      name: {
        bn: "ব্যাংক হিসাব পরিচয়দানকারী (Introducer - যদি ব্যাংক চেয়ে থাকে)",
        en: "Account Introducer (If mandated by the specific branch)"
      },
      note: {
        bn: "ঐ ব্যাংকের বিদ্যমান কোনো সম্মানিত হিসাবধারী কর্তৃক পরিচয়দান ও স্বাক্ষর (অনেক আধুনিক শাখায় বায়োমেট্রিক NID যাচাইয়ের কারণে এটি শিথিল থাকে)। পরিচয়দানকারী লাগবে কি না তা নিশ্চিত করতে আগে থেকেই আপনার নির্দিষ্ট ব্যাংক শাখায় ফোন করে জেনে নিন।",
        en: "An existing active account holder of the branch to introduce the applicant (many modern branches have relaxed this due to biometric NID verification). Call your specific branch beforehand to confirm if an introducer is required."
      },
      mandatory: false
    });

    // // SOURCE NEEDED: Initial Account Opening Deposit
    cat3Items.push({
      id: "doc_initial_deposit_sole",
      name: {
        bn: "অ্যাকাউন্ট খোলার প্রাথমিক জমা টাকা (Initial Deposit)",
        en: "Initial Account Opening Deposit"
      },
      note: {
        bn: "ব্যাংক ভেদে চলতি হিসাব খোলার ন্যূনতম জমা (সাধারণত ১,০০০ থেকে ৫,০০০ টাকা)।",
        en: "Minimum balance required to open a current account (varies by bank)."
      },
      mandatory: true
    });

  } else if (entity === "partnership") {
    // // SOURCE NEEDED: Partners Resolution to Open and Operate Bank Account
    cat3Items.push({
      id: "doc_resolution_partnership",
      name: {
        bn: "অ্যাকাউন্ট খোলার অংশীদারদের রেজুলেশন / সম্মতিপত্র (Partners' Resolution)",
        en: "Partners' Resolution to Open & Operate Bank Account"
      },
      note: {
        bn: "ফার্মের অফিসিয়াল প্যাডে সকল অংশীদারের স্বাক্ষরসহ ব্যাংক হিসাব খোলা ও পরিচালনার ক্ষমতাপ্রাপ্ত ব্যক্তির নির্দেশনা।",
        en: "Signed by all partners on firm letterhead specifying authorized signatories."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Partnership Firm Seal / Stamp
    cat3Items.push({
      id: "doc_seal_partnership",
      name: {
        bn: "অংশীদারি প্রতিষ্ঠানের অফিসিয়াল সিলমোহর (Seal/Stamp)",
        en: "Official Partnership Firm Seal / Rubber Stamp"
      },
      note: {
        bn: "অংশীদারি প্রতিষ্ঠানের নাম ও 'Managing Partner / Partner' সংবলিত সিল।",
        en: "Rubber stamp bearing the firm name and partner titles."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Partnership Initial Deposit
    cat3Items.push({
      id: "doc_initial_deposit_partnership",
      name: {
        bn: "প্রাথমিক জমা টাকা (Initial Opening Balance)",
        en: "Initial Account Opening Deposit"
      },
      note: {
        bn: "ফার্মের চলতি হিসাব খোলার জন্য নির্ধারিত প্রারম্ভিক জমা।",
        en: "Initial deposit for current account opening."
      },
      mandatory: true
    });

  } else if (entity === "private_limited") {
    // // SOURCE NEEDED: Board of Directors Resolution to Open Account and Nominate Signatories
    cat3Items.push({
      id: "doc_board_resolution_company",
      name: {
        bn: "পরিচালনা পর্ষদের বোর্ড রেজুলেশন (Board Resolution on Letterhead)",
        en: "Board of Directors Resolution on Official Letterhead"
      },
      note: {
        bn: "ব্যাংক হিসাব খোলার সিদ্ধান্ত, নির্দিষ্ট ব্যাংক ও শাখার নাম, এবং হিসাব পরিচালনাকারী ব্যক্তিদের নাম ও স্বাক্ষরের ক্ষমতা স্পষ্টভাবে উল্লেখপূর্বক চেয়ারম্যান ও এমডি কর্তৃক স্বাক্ষরিত মূল রেজুলেশন।",
        en: "Certified extract of board minutes signed by Chairman/MD nominating authorized signatories and operating instructions (Singly / Jointly)."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Official Company Seal
    cat3Items.push({
      id: "doc_seal_company",
      name: {
        bn: "কোম্পানির অফিশিয়াল সিলমোহর ও গোল সিল (Company Common Seal)",
        en: "Official Company Round Seal / Common Seal"
      },
      note: {
        bn: "কোম্পানির নামসংবলিত গোল সিল এবং পদবীযুক্ত রাবার স্ট্যাম্প (MD / Director / Chairman)।",
        en: "Official round seal of the company and rubber stamps for signatories."
      },
      mandatory: true
    });

    // // SOURCE NEEDED: Company Initial Deposit
    cat3Items.push({
      id: "doc_initial_deposit_company",
      name: {
        bn: "কোম্পানি হিসাবের প্রাথমিক জমা (Initial Deposit)",
        en: "Initial Account Deposit"
      },
      note: {
        bn: "লিমিটেড কোম্পানির চলতি হিসাব খোলার জন্য ব্যাংক নির্ধারিত প্রারম্ভিক জমা।",
        en: "Standard minimum opening deposit for corporate current account."
      },
      mandatory: true
    });
  }

  groups.push({
    title: I18N[lang].catBankingSignatory,
    items: cat3Items
  });

  return { alerts, groups, entity };
}

// =============================================================================
// 4. APPLICATION STATE & DOM REFERENCES
// =============================================================================

const state = {
  currentLang: "bn",
  currentStepIndex: 1, // Start at entity type (Q2), skipping pre-answered Q1
  answers: {
    q1_objective: "open_bank_account", // Pre-selected as primary flow
    q2_entity_type: null,
    q3_trade_licence: null,
    q4_tax_vat: null,
    q5_premises: null
  },
  checkedItems: new Set()
};

// DOM Element Selectors
const elements = {
  btnBn: document.getElementById("btn-bn"),
  btnEn: document.getElementById("btn-en"),
  brandTagline: document.getElementById("brand-tagline"),
  wizardSection: document.getElementById("wizard-section"),
  resultsSection: document.getElementById("results-section"),
  stepLabel: document.getElementById("step-label"),
  stepPercent: document.getElementById("step-percent"),
  progressFill: document.getElementById("progress-fill"),
  questionTitle: document.getElementById("question-title"),
  questionDesc: document.getElementById("question-desc"),
  optionsContainer: document.getElementById("options-container"),
  btnBack: document.getElementById("btn-back"),
  btnBackText: document.getElementById("btn-back-text"),
  btnNext: document.getElementById("btn-next"),
  btnNextText: document.getElementById("btn-next-text"),

  // Results elements
  resultStatusBadge: document.getElementById("result-status-badge"),
  resultEntityBadge: document.getElementById("result-entity-badge"),
  resultMainTitle: document.getElementById("result-main-title"),
  resultSubtitle: document.getElementById("result-subtitle"),
  readinessTitle: document.getElementById("readiness-title"),
  readinessCounter: document.getElementById("readiness-counter"),
  readinessFill: document.getElementById("readiness-fill"),
  alertsContainer: document.getElementById("alerts-container"),
  checklistContainer: document.getElementById("checklist-container"),
  btnPrint: document.getElementById("btn-print"),
  btnPrintText: document.getElementById("btn-print-text"),
  btnCopy: document.getElementById("btn-copy"),
  btnCopyText: document.getElementById("btn-copy-text"),
  btnRestart: document.getElementById("btn-restart"),
  btnRestartText: document.getElementById("btn-restart-text"),
  disclaimerText: document.getElementById("disclaimer-text"),
  toast: document.getElementById("toast")
};

// =============================================================================
// 5. HELPER FUNCTIONS
// =============================================================================

function toBengaliNumerals(num) {
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return num.toString().replace(/\d/g, d => bnDigits[parseInt(d, 10)]);
}

function formatNumber(num, lang) {
  return lang === "bn" ? toBengaliNumerals(num) : num.toString();
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2800);
}

// =============================================================================
// 6. RENDER QUESTION WIZARD STEP
// =============================================================================

function renderCurrentStep() {
  const currentQ = QUESTIONS[state.currentStepIndex];
  const lang = state.currentLang;
  const currentStepNum = state.currentStepIndex;
  const totalSteps = QUESTIONS.length - 1; // 4 active questions
  const percent = Math.round((currentStepNum / totalSteps) * 100);

  // Update Stepper Progress
  elements.stepLabel.textContent = I18N[lang].stepLabel
    .replace("{current}", formatNumber(currentStepNum, lang))
    .replace("{total}", formatNumber(totalSteps, lang));
  elements.stepPercent.textContent = `${formatNumber(percent, lang)}%`;
  elements.progressFill.style.width = `${percent}%`;

  // Update Question text
  elements.questionTitle.textContent = currentQ.title[lang];
  elements.questionDesc.textContent = currentQ.desc[lang];

  // Render Options
  elements.optionsContainer.innerHTML = "";
  const selectedValue = state.answers[currentQ.id];

  currentQ.options.forEach(opt => {
    const card = document.createElement("div");
    card.className = `option-card ${opt.disabled ? "disabled" : ""} ${selectedValue === opt.value ? "selected" : ""}`;
    card.setAttribute("role", "radio");
    card.setAttribute("aria-checked", selectedValue === opt.value ? "true" : "false");

    if (opt.disabled) {
      card.setAttribute("aria-disabled", "true");
    }

    card.innerHTML = `
      <div class="option-radio-indicator"></div>
      <div class="option-content">
        <div class="option-label">
          <span>${opt.label[lang]}</span>
          ${opt.disabled ? `<span class="badge-coming-soon">${I18N[lang].comingSoonBadge}</span>` : ""}
        </div>
        <div class="option-subtext">${opt.subtext[lang]}</div>
      </div>
    `;

    if (!opt.disabled) {
      card.addEventListener("click", () => {
        selectOption(currentQ.id, opt.value);
      });
    }

    elements.optionsContainer.appendChild(card);
  });

  // Update Button States
  elements.btnBack.disabled = state.currentStepIndex === 1;
  elements.btnBackText.textContent = I18N[lang].btnBack;

  const isAnswered = Boolean(state.answers[currentQ.id]);
  elements.btnNext.disabled = !isAnswered;

  if (state.currentStepIndex === QUESTIONS.length - 1) {
    elements.btnNextText.textContent = I18N[lang].btnSeeChecklist;
  } else {
    elements.btnNextText.textContent = I18N[lang].btnNext;
  }
}

function selectOption(questionId, value) {
  state.answers[questionId] = value;
  renderCurrentStep();
}

function handleNext() {
  if (state.currentStepIndex < QUESTIONS.length - 1) {
    state.currentStepIndex++;
    renderCurrentStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    showResults();
  }
}

function handleBack() {
  if (state.currentStepIndex > 1) {
    state.currentStepIndex--;
    renderCurrentStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function restartApp() {
  state.currentStepIndex = 1; // Start at entity type (Q2), skipping pre-answered Q1
  state.answers = {
    q1_objective: "open_bank_account",
    q2_entity_type: null,
    q3_trade_licence: null,
    q4_tax_vat: null,
    q5_premises: null
  };
  state.checkedItems.clear();

  elements.resultsSection.style.display = "none";
  elements.wizardSection.style.display = "block";
  renderCurrentStep();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =============================================================================
// 7. RENDER RESULTS & INTERACTIVE CHECKLIST
// =============================================================================

function showResults() {
  elements.wizardSection.style.display = "none";
  elements.resultsSection.style.display = "block";
  renderResultsContent();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderResultsContent() {
  const lang = state.currentLang;
  const checklistData = generateChecklistData(state.answers, lang);

  // Static strings
  elements.resultStatusBadge.textContent = I18N[lang].statusReady;
  elements.resultMainTitle.textContent = I18N[lang].resultMainTitle;
  elements.resultSubtitle.textContent = I18N[lang].resultSubtitle;
  elements.readinessTitle.textContent = I18N[lang].readinessTitle;
  elements.btnPrintText.textContent = I18N[lang].btnPrint;
  elements.btnCopyText.textContent = I18N[lang].btnCopy;
  elements.btnRestartText.textContent = I18N[lang].btnRestart;
  elements.disclaimerText.innerHTML = `<strong>${lang === "bn" ? "সতর্কীকরণ:" : "Disclaimer:"}</strong> ${I18N[lang].disclaimer}`;

  // Entity badge text
  let entityBadgeKey = "entitySole";
  if (checklistData.entity === "partnership") entityBadgeKey = "entityPartnership";
  if (checklistData.entity === "private_limited") entityBadgeKey = "entityCompany";
  elements.resultEntityBadge.textContent = I18N[lang][entityBadgeKey];

  // Render Alerts
  elements.alertsContainer.innerHTML = "";
  checklistData.alerts.forEach(alert => {
    const alertDiv = document.createElement("div");
    alertDiv.className = `alert-banner alert-${alert.type}`;
    alertDiv.innerHTML = `
      <div class="alert-icon">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <div class="alert-content">
        <h4>${alert.title}</h4>
        <p>${alert.desc}</p>
      </div>
    `;
    elements.alertsContainer.appendChild(alertDiv);
  });

  // Render Checklist Groups
  elements.checklistContainer.innerHTML = "";
  let totalItemsCount = 0;

  checklistData.groups.forEach(group => {
    const groupCard = document.createElement("div");
    groupCard.className = "checklist-group";

    const header = document.createElement("div");
    header.className = "group-header";
    header.innerHTML = `
      <h3 class="group-title">${group.title}</h3>
      <span class="group-count-badge">${formatNumber(group.items.length, lang)}</span>
    `;
    groupCard.appendChild(header);

    const list = document.createElement("div");
    list.className = "checklist-items-list";

    group.items.forEach(item => {
      totalItemsCount++;
      const isChecked = state.checkedItems.has(item.id);

      const itemRow = document.createElement("div");
      itemRow.className = `checklist-item ${isChecked ? "checked" : ""}`;
      itemRow.setAttribute("data-id", item.id);

      const badgeText = item.mandatory ? I18N[lang].badgeMandatory : I18N[lang].badgeConditional;
      const badgeClass = item.mandatory ? "badge-mandatory" : "badge-conditional";

      itemRow.innerHTML = `
        <div class="item-checkbox" role="checkbox" aria-checked="${isChecked ? "true" : "false"}"></div>
        <div class="item-content">
          <div class="item-title-row">
            <span class="item-name">${item.name[lang]}</span>
            <span class="item-badge ${badgeClass}">${badgeText}</span>
          </div>
          <div class="item-note">${item.note[lang]}</div>
        </div>
      `;

      itemRow.addEventListener("click", () => {
        toggleCheckItem(item.id);
      });

      list.appendChild(itemRow);
    });

    groupCard.appendChild(list);
    elements.checklistContainer.appendChild(groupCard);
  });

  updateReadinessCounter(totalItemsCount);
}

function toggleCheckItem(itemId) {
  if (state.checkedItems.has(itemId)) {
    state.checkedItems.delete(itemId);
  } else {
    state.checkedItems.add(itemId);
  }
  const itemEl = document.querySelector(`[data-id="${itemId}"]`);
  if (itemEl) {
    const isChecked = state.checkedItems.has(itemId);
    itemEl.classList.toggle("checked", isChecked);
    itemEl.querySelector(".item-checkbox")
          .setAttribute("aria-checked", isChecked ? "true" : "false");
  }
  const total = document.querySelectorAll(".checklist-item").length;
  updateReadinessCounter(total);
}

function updateReadinessCounter(total) {
  const ready = state.checkedItems.size;
  const lang = state.currentLang;
  const percent = total > 0 ? Math.round((ready / total) * 100) : 0;

  elements.readinessCounter.textContent = I18N[lang].readinessCounter
    .replace("{ready}", formatNumber(ready, lang))
    .replace("{total}", formatNumber(total, lang))
    .replace("{percent}", formatNumber(percent, lang));

  elements.readinessFill.style.width = `${percent}%`;
}

// =============================================================================
// 8. COPY CHECKLIST & PRINT HANDLERS
// =============================================================================

function copyChecklistToClipboard() {
  const lang = state.currentLang;
  const data = generateChecklistData(state.answers, lang);
  let text = `📋 ArthoPilot - ${I18N[lang].resultMainTitle}\n`;
  text += `🏛️ ${I18N[lang].entitySole.split("(")[0].trim()}: ${elements.resultEntityBadge.textContent}\n`;
  text += `--------------------------------------------------\n\n`;

  data.groups.forEach(group => {
    text += `📁 ${group.title}\n`;
    group.items.forEach(item => {
      const status = state.checkedItems.has(item.id) ? "[x]" : "[ ]";
      const tag = item.mandatory ? `(${I18N[lang].badgeMandatory})` : `(${I18N[lang].badgeConditional})`;
      text += `${status} ${item.name[lang]} ${tag}\n   ↳ ${item.note[lang]}\n`;
    });
    text += "\n";
  });

  text += `--------------------------------------------------\n`;
  text += `ℹ️ ${I18N[lang].disclaimer}\n`;

  navigator.clipboard.writeText(text).then(() => {
    showToast(I18N[lang].toastCopied);
  }).catch(() => {
    // Fallback for older browsers
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    showToast(I18N[lang].toastCopied);
  });
}

function printChecklist() {
  window.print();
}

// =============================================================================
// 9. LANGUAGE SWITCHING & INITIALIZATION
// =============================================================================

function setLanguage(lang) {
  state.currentLang = lang;
  document.documentElement.lang = lang;

  if (lang === "bn") {
    elements.btnBn.classList.add("active");
    elements.btnEn.classList.remove("active");
  } else {
    elements.btnEn.classList.add("active");
    elements.btnBn.classList.remove("active");
  }

  elements.brandTagline.textContent = I18N[lang].appTagline;

  // Re-render whichever view is active
  if (elements.resultsSection.style.display === "block") {
    renderResultsContent();
  } else {
    renderCurrentStep();
  }
}

// Event Listeners
elements.btnBn.addEventListener("click", () => setLanguage("bn"));
elements.btnEn.addEventListener("click", () => setLanguage("en"));
elements.btnNext.addEventListener("click", handleNext);
elements.btnBack.addEventListener("click", handleBack);
elements.btnRestart.addEventListener("click", restartApp);
elements.btnCopy.addEventListener("click", copyChecklistToClipboard);
elements.btnPrint.addEventListener("click", printChecklist);

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  renderCurrentStep();
});
