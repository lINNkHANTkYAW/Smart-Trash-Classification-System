import { WasteCategory } from "../types";

export const translations = {
  en: {
    appTitle: "EcoSort",
    appSubtitle: "Smart AI Waste Classification",
    cameraError: "Could not access camera.",
    cameraPermission: "Camera permission denied. Please allow access to scan items.",
    cameraNotFound: "No camera device found.",
    retryCamera: "Retry Camera",
    capture: "Capture",
    analyzing: "Analyzing...",
    recyclingTip: "Disposal Tip",
    scanAnother: "Scan Another Item",
    recentScans: "Recent Scans",
    pointCamera: "Point camera at trash item and tap the button to classify.",
    unknownError: "An unexpected error occurred",
    categories: {
      [WasteCategory.PLASTIC]: "Plastic",
      [WasteCategory.METAL]: "Metal",
      [WasteCategory.PAPER]: "Paper",
      [WasteCategory.ORGANIC]: "Organic",
      [WasteCategory.GLASS]: "Glass",
      [WasteCategory.ELECTRONIC]: "Electronic",
      [WasteCategory.TRASH]: "Trash"
    }
  },
  my: {
    appTitle: "EcoSort",
    appSubtitle: "စမတ် အမှိုက် ခွဲခြားခြင်း စနစ်",
    cameraError: "ကင်မရာ အသုံးပြု၍ မရပါ",
    cameraPermission: "ကင်မရာ ခွင့်ပြုချက် ငြင်းပယ်ထားသည်။ ကျေးဇူးပြု၍ ခွင့်ပြုပေးပါ။",
    cameraNotFound: "ကင်မရာ မတွေ့ရှိပါ",
    retryCamera: "ကင်မရာ ပြန်ကြိုးစားပါ",
    capture: "ဓာတ်ပုံရိုက်မည်",
    analyzing: "ဆန်းစစ်နေပါသည်...",
    recyclingTip: "စွန့်ပစ်နည်း အကြံပြုချက်",
    scanAnother: "နောက်ထပ် ပစ္စည်းတစ်ခု စကင်ဖတ်ပါ",
    recentScans: "လတ်တလော စကင်ဖတ်မှုများ",
    pointCamera: "အမှိုက်ပစ္စည်းကို ကင်မရာချိန်ပြီး ခွဲခြားရန် ခလုတ်နှိပ်ပါ။",
    unknownError: "မမျှော်လင့်ထားသော အမှားတစ်ခု ဖြစ်ပွားခဲ့သည်",
    categories: {
      [WasteCategory.PLASTIC]: "ပလပ်စတစ်",
      [WasteCategory.METAL]: "သတ္တု",
      [WasteCategory.PAPER]: "စက္ကူ",
      [WasteCategory.ORGANIC]: "အော်ဂဲနစ် (ဆွေးမြေ့လွယ်)",
      [WasteCategory.GLASS]: "ဖန်",
      [WasteCategory.ELECTRONIC]: "အီလက်ထရွန်းနစ်",
      [WasteCategory.TRASH]: "အမှိုက်"
    }
  }
};
