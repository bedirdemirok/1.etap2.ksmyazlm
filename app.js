function safeBtoaUtf8(str) {
  const bytes = new TextEncoder().encode(String(str ?? ""));
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return window.btoa(bin);
}

// Password hashing function for encrypted login
function hashPassword(password) {
  // Simple but effective hash using salting for demonstration
  // In production, use proper cryptographic libraries (bcrypt, argon2, etc.)
  const salt = "esentepe-salt-2026";
  const textToHash = salt + password;
  let hash = 0;
  for (let i = 0; i < textToHash.length; i++) {
    const char = textToHash.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  // Return as base64 for readability
  return safeBtoaUtf8(String.fromCharCode.apply(null, new Uint16Array([hash % 65536, (hash >> 16) % 65536, hash % 65536])));
}

const navButtons = document?.querySelectorAll(".nav-link");
const views = document?.querySelectorAll(".view");
const breadcrumbCurrent = document.querySelector("#breadcrumbCurrent");
const menuToggle = document.querySelector("#menuToggle");
const sidebar = document.querySelector("#sidebar");
const loginGate = document.querySelector("#loginGate");
const appShell = document.querySelector("#appShell");
const loginPanelTitle = document.querySelector("#loginPanelTitle");
const loginRoleButtons = document.querySelector("#loginRoleButtons");
const loginFormPanel = document.querySelector("#loginFormPanel");
const ownerLoginForm = document.querySelector("#ownerLoginForm");
const staffLoginForm = document.querySelector("#staffLoginForm");
const ownerLoginFeedback = document.querySelector("#ownerLoginFeedback");
const staffLoginFeedback = document.querySelector("#staffLoginFeedback");
const showStaffLoginButton = document.querySelector("#showStaffLogin");
const showOwnerLoginButton = document.querySelector("#showOwnerLogin");
const backToLoginChoicesButton = document.querySelector("#backToLoginChoices");
const currentSessionLabel = document.querySelector("#currentSessionLabel");
const logoutButton = document.querySelector("#logoutBtn");
const sidebarLabel = document.querySelector("#sidebarLabel");
const overviewGreeting = document.querySelector("#overviewGreeting");

const viewNames = {
  overview: "Ana sayfa",
  owners: "Hak sahipleri",
  settlement: "Uzlaşma hesabım",
  "cash-only": "Nakit uzlaşması",
  "manual-calculator": "Konut hesaplama",
  preferences: "Konut tercihi",
  "preference-results": "Tercih sonuçları",
  documents: "Belgelerim",
  updates: "Proje duyuruları"
};

const ownerAllowedViews = new Set(["overview", "manual-calculator", "preferences", "documents", "updates"]);
const demoSessionStorageKey = "esentepe-demo-session";
const demoPersonnelCredentials = {
  username: "bedir",
  password: hashPassword("demirok")
};
const ownersStorageKey = "esentepe-hak-sahipleri";
const ownerFormPanel = document.querySelector("#ownerFormPanel");
const ownerForm = document.querySelector("#ownerForm");
const ownerList = document.querySelector("#ownerList");
const holdingList = document.querySelector("#holdingList");
const ownerFeedback = document.querySelector("#ownerFeedback");
const heirsSection = document.querySelector("#heirsSection");
const heirList = document.querySelector("#heirList");
const parcelList = document.querySelector("#parcelList");
const deceasedInput = ownerForm && ownerForm.elements ? ownerForm.elements.deceased : null;
const calculationSettingsKey = "esentepe-hakediş-settings";
const calculationSettingsPanel = document.querySelector("#calculationSettingsPanel");
const calculationSettingsForm = document.querySelector("#calculationSettingsForm");
const calculationFeedback = document.querySelector("#calculationFeedback");
const ownerSearchForm = document.querySelector("#ownerSearchForm");
const ownerSearchInput = document.querySelector("#ownerSearchInput");
const ownerSearchResults = document.querySelector("#ownerSearchResults");
const selectedOwnerDetail = document.querySelector("#selectedOwnerDetail");
const propertySearchForm = document.querySelector("#propertySearchForm");
const propertySearchInput = document.querySelector("#propertySearchInput");
const propertySearchResults = document.querySelector("#propertySearchResults");
const selectedPropertyDetail = document.querySelector("#selectedPropertyDetail");
const cashOnlySummary = document.querySelector("#cashOnlySummary");
const cashOnlyList = document.querySelector("#cashOnlyList");
const manualHousingForm = document.querySelector("#manualHousingForm");
const manualHousingAreaInput = document.querySelector("#manualHousingArea");
const manualHousingResults = document.querySelector("#manualHousingResults");
const preferenceSearchForm = document.querySelector("#preferenceSearchForm");
const preferenceSearchInput = document.querySelector("#preferenceSearchInput");
const preferenceSearchResults = document.querySelector("#preferenceSearchResults");
const selectedPreferenceOwner = document.querySelector("#selectedPreferenceOwner");
const preferenceFeedback = document.querySelector("#preferenceFeedback");
const preferenceInventorySummary = document.querySelector("#preferenceInventorySummary");
const preferenceAdaResults = document.querySelector("#preferenceAdaResults");
const preferenceRecordsElement = document.querySelector("#preferenceRecords");
const preferenceRecordCount = document.querySelector("#preferenceRecordCount");
const settlementEligibilityPanel = document.querySelector("#settlementEligibility");
const projectImageInput = document.querySelector("#projectImageInput");
const projectGallery = document.querySelector("#projectGallery");
const projectGalleryFeedback = document.querySelector("#projectGalleryFeedback");
const projectGalleryDatabaseName = "esentepe-project-gallery";
const preferenceStorageKey = "esentepe-housing-preferences";
const excelImportKey = "esentepe-excel-imported";
const excelFileName = "hak sahibi listesi.xlsx";
// Excel dosyasındaki tüm hak sahibi verileri buraya Python ile gömülür.
// Dosya: excel_to_json.py ile üretilen JavaScript dizisini buraya yapıştırın.
// Bu sayede sayfa file:/// olarak açıldığında da sunucuya ihtiyaç duymadan
// Excel verileri otomatik yüklenir.
// Excel dosyasindan otomatik uretilen hak sahibi verileri
// Dosya: hak sahibi listesi.xlsx
// Toplam kayit: 258
const EXCEL_EMBEDDED_OWNERS = [
  {
    "id": "excel-4",
    "firstName": "MEHMET",
    "lastName": "TUNCA",
    "fatherName": "SALİH",
    "identityNumber": "56428482638",
    "landArea": 119.35,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 119.35,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-5",
    "firstName": "MAHMUT",
    "lastName": "İNAN",
    "fatherName": "VEYSEL",
    "identityNumber": "24538986926",
    "landArea": 140.39,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 140.39,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-6",
    "firstName": "HAMDİ",
    "lastName": "KILIÇ",
    "fatherName": "ŞÜKRÜ",
    "identityNumber": "28402850054",
    "landArea": 104.01,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 104.01,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-7",
    "firstName": "HİLMİ",
    "lastName": "ELMAS",
    "fatherName": "KAZİM",
    "identityNumber": "66853133296",
    "landArea": 113.67,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 113.67,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-8",
    "firstName": "SÜLEYMAN",
    "lastName": "NEBİOĞLU",
    "fatherName": "BEKİR",
    "identityNumber": "27433882928",
    "landArea": 70.49,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 70.49,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-9",
    "firstName": "NAZİFE",
    "lastName": "GAYIRAN",
    "fatherName": "MUSTAFA",
    "identityNumber": "12386950442",
    "landArea": 12.96,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 12.96,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-10",
    "firstName": "HATİCE",
    "lastName": "AKPUNAR",
    "fatherName": "MUSTAFA",
    "identityNumber": "27250896290",
    "landArea": 12.96,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 12.96,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-11",
    "firstName": "SEVDA",
    "lastName": "EFE",
    "fatherName": "MUSTAFA",
    "identityNumber": "40816438116",
    "landArea": 12.96,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 12.96,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-12",
    "firstName": "NURİYE",
    "lastName": "NEBİOĞLU",
    "fatherName": "YAKUP",
    "identityNumber": "27373884990",
    "landArea": 70.49,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 70.49,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-13",
    "firstName": "HASAN",
    "lastName": "ÖZKARTAL",
    "fatherName": "ALİ",
    "identityNumber": "17696215748",
    "landArea": 64.8,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 64.8,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-14",
    "firstName": "MUSTAFA",
    "lastName": "TAN",
    "fatherName": "ADİL",
    "identityNumber": "13556353674",
    "landArea": 197.23,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 197.23,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-15",
    "firstName": "BEKİR",
    "lastName": "DEMİR",
    "fatherName": "AHMET",
    "identityNumber": "43189356964",
    "landArea": 22.73,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 22.73,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-16",
    "firstName": "ALİ",
    "lastName": "ÇAĞLAYAN",
    "fatherName": "ALİ",
    "identityNumber": "45121292590",
    "landArea": 530.84,
    "constructionArea": 275.0,
    "buildingCode": "E4",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E4",
        "landArea": 530.84,
        "constructionArea": 275.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-17",
    "firstName": "MURAT",
    "lastName": "ALKAMA",
    "fatherName": "AHMET",
    "identityNumber": "21149092244",
    "landArea": 530.84,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 530.84,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-18",
    "firstName": "AHMET",
    "lastName": "BEYAZ",
    "fatherName": "YUSUF",
    "identityNumber": "47392215766",
    "landArea": 117.64,
    "constructionArea": 115.0,
    "buildingCode": "E11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E11",
        "landArea": 117.64,
        "constructionArea": 115.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-19",
    "firstName": "SEYFİ",
    "lastName": "ÇAĞLAYAN",
    "fatherName": "ALİ",
    "identityNumber": "45118292664",
    "landArea": 713.86,
    "constructionArea": 115.0,
    "buildingCode": "E5",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E5",
        "landArea": 713.86,
        "constructionArea": 115.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-20",
    "firstName": "SEYFİ",
    "lastName": "ÇAĞLAYAN",
    "fatherName": "ALİ",
    "identityNumber": "45118292664",
    "landArea": 0.0,
    "constructionArea": 35.0,
    "buildingCode": "E6",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E6",
        "landArea": 0.0,
        "constructionArea": 35.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-21",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 501.09,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 501.09,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-22",
    "firstName": "SEVDİYE",
    "lastName": "GÖZÜBEK",
    "fatherName": "MEHMET ALİ",
    "identityNumber": "44815311760",
    "landArea": 71.475,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 71.475,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-23",
    "firstName": "HASAN",
    "lastName": "GÖZÜBEK",
    "fatherName": "ABDURRAHMAN",
    "identityNumber": "44854310458",
    "landArea": 30.6321,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 30.6321,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-24",
    "firstName": "AHMET",
    "lastName": "GÖZÜBEK",
    "fatherName": "ABDURRAHMAN",
    "identityNumber": "44863310166",
    "landArea": 30.6321,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 30.6321,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-25",
    "firstName": "RECEP",
    "lastName": "GÖZÜBEK",
    "fatherName": "ABDURRAHMAN",
    "identityNumber": "44860310220",
    "landArea": 30.6321,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 30.6321,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-26",
    "firstName": "ZEYNEP",
    "lastName": "SOLMAZ",
    "fatherName": "ABDURRAHMAN",
    "identityNumber": "23324027294",
    "landArea": 30.6321,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 30.6321,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-27",
    "firstName": "MUHTEREM",
    "lastName": "GÖZÜBEK",
    "fatherName": "ABDURRAHMAN",
    "identityNumber": "44806312042",
    "landArea": 30.6321,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 30.6321,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-28",
    "firstName": "SÜMEYYA",
    "lastName": "SÜRÜCÜ",
    "fatherName": "ABDURRAHMAN",
    "identityNumber": "44800312260",
    "landArea": 30.6321,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 30.6321,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-29",
    "firstName": "NEBİ",
    "lastName": "GÖZÜBEK",
    "fatherName": "ABDURRAHMAN",
    "identityNumber": "44776313094",
    "landArea": 30.6321,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 30.6321,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-30",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 64.79,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 64.79,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-31",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 64.79,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 64.79,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-32",
    "firstName": "KARANFİL",
    "lastName": "ÖZKARTAL",
    "fatherName": "İLYAS",
    "identityNumber": "17687216020",
    "landArea": 5.4,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 5.4,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-33",
    "firstName": "SEYCAN",
    "lastName": "ÖZKARTAL",
    "fatherName": "İLYAS",
    "identityNumber": "17666216768",
    "landArea": 5.4,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 5.4,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-34",
    "firstName": "ELİFE",
    "lastName": "ERKAN",
    "fatherName": "İLYAS",
    "identityNumber": "20426124708",
    "landArea": 5.4,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 5.4,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-35",
    "firstName": "GÜLLER",
    "lastName": "ÇİÇEKDAL",
    "fatherName": "AHMET",
    "identityNumber": "55039071774",
    "landArea": 2.7,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 2.7,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-36",
    "firstName": "HAYDAR",
    "lastName": "ÖZKARTAL",
    "fatherName": "AHMET",
    "identityNumber": "17684216184",
    "landArea": 2.7,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 2.7,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-37",
    "firstName": "MUSTAFA",
    "lastName": "ÖZKARTAL",
    "fatherName": "AHMET",
    "identityNumber": "17678216312",
    "landArea": 2.7,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 2.7,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-38",
    "firstName": "MEDET",
    "lastName": "ÖZKARTAL",
    "fatherName": "AHMET",
    "identityNumber": "17657217040",
    "landArea": 2.7,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 2.7,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-39",
    "firstName": "SELVİ",
    "lastName": "KIVRAKDAL",
    "fatherName": "AHMET",
    "identityNumber": "17672216530",
    "landArea": 2.7,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 2.7,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-40",
    "firstName": "ENDEM",
    "lastName": "SARPDAĞ",
    "fatherName": "AHMET",
    "identityNumber": "26617918392",
    "landArea": 2.7,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 2.7,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-41",
    "firstName": "HASAN",
    "lastName": "ÖZKARTAL",
    "fatherName": "ALİ",
    "identityNumber": "17696215748",
    "landArea": 32.4,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 32.4,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-42",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 897.92,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 897.92,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-43",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 146.63,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 146.63,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-44",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 263.72,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 263.72,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-45",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 256.9,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 256.9,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-46",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 517.19,
    "constructionArea": 0.0,
    "buildingCode": "A6840",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6840",
        "landArea": 517.19,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-47",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 605.3,
    "constructionArea": 0.0,
    "buildingCode": "A6841",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6841",
        "landArea": 605.3,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6841",
        "parcel": "1",
        "totalArea": 9588.95
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-48",
    "firstName": "SİDAŞ EMLAK OTOMOTİV NAKLİYE İNŞAAT TAAHHÜT PETROL ÜRÜNLERİ TURİZM REKLAM ORGANİZASYON TEKSTİL DAYANIKLI TÜKETİM MALLARI TARIM HAYVANCILIK MADENCİLİK GIDA TEMİZLİK SAĞLIK İMALAT İTHALAT İHRACAT TİCARET VE SANAYİ ANONİM ŞİRKETİ",
    "lastName": "EMLAK",
    "fatherName": "7700010777",
    "identityNumber": "",
    "landArea": 8374.6238,
    "constructionArea": 0.0,
    "buildingCode": "A6841",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6841",
        "landArea": 8374.6238,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6841",
        "parcel": "1",
        "totalArea": 9588.95
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-49",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 587.7125,
    "constructionArea": 0.0,
    "buildingCode": "A6841",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6841",
        "landArea": 587.7125,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6841",
        "parcel": "1",
        "totalArea": 9588.95
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-50",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 21.3138,
    "constructionArea": 0.0,
    "buildingCode": "A6841",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6841",
        "landArea": 21.3138,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6841",
        "parcel": "1",
        "totalArea": 9588.95
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-51",
    "firstName": "OSMAN",
    "lastName": "ARSLAN",
    "fatherName": "HASAN",
    "identityNumber": "14042329500",
    "landArea": 113.68,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 113.68,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-52",
    "firstName": "HAMDİ",
    "lastName": "ARSLAN",
    "fatherName": "İSMAİL",
    "identityNumber": "13976331788",
    "landArea": 113.68,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 113.68,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-53",
    "firstName": "AHMET",
    "lastName": "YILDIRIM",
    "fatherName": "MUSTAFA",
    "identityNumber": "37546546358",
    "landArea": 113.67,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 113.67,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-54",
    "firstName": "ADIGÜZEL",
    "lastName": "GÜLMEZ",
    "fatherName": "HASAN",
    "identityNumber": "51421083172",
    "landArea": 326.13,
    "constructionArea": 165.0,
    "buildingCode": "E390",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E390",
        "landArea": 326.13,
        "constructionArea": 165.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-55",
    "firstName": "İBRAHİM",
    "lastName": "ŞAHİN",
    "fatherName": "ABBAS",
    "identityNumber": "52561605156",
    "landArea": 568.36,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 568.36,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-56",
    "firstName": "MURŞİT",
    "lastName": "AYVALI",
    "fatherName": "MEHMET",
    "identityNumber": "52540597366",
    "landArea": 113.67,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 113.67,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-57",
    "firstName": "YÜKSEL",
    "lastName": "BAŞYURT",
    "fatherName": "YADİGAR",
    "identityNumber": "39205872006",
    "landArea": 568.35,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 568.35,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-58",
    "firstName": "ZEHRA",
    "lastName": "YEL",
    "fatherName": "ALİ",
    "identityNumber": "34675648632",
    "landArea": 66.3575,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 66.3575,
        "constructionArea": 0.0,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-59",
    "firstName": "SEMİHA",
    "lastName": "YEL",
    "fatherName": "ZEKİ",
    "identityNumber": "34645649652",
    "landArea": 66.3575,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 66.3575,
        "constructionArea": 0.0,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-60",
    "firstName": "TUNÇAY",
    "lastName": "YEL",
    "fatherName": "ZEKİ",
    "identityNumber": "34672648796",
    "landArea": 66.3575,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 66.3575,
        "constructionArea": 0.0,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-61",
    "firstName": "ELİF NİSA",
    "lastName": "YEL",
    "fatherName": "ZEKİ",
    "identityNumber": "11060434100",
    "landArea": 66.3575,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 66.3575,
        "constructionArea": 0.0,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-62",
    "firstName": "SALİH",
    "lastName": "ŞAHİN",
    "fatherName": "İBRAHİM",
    "identityNumber": "43540354288",
    "landArea": 107.99,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 107.99,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-63",
    "firstName": "CEMAL",
    "lastName": "AYAS",
    "fatherName": "SELİM",
    "identityNumber": "46186256244",
    "landArea": 411.49,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 411.49,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-64",
    "firstName": "TURAN",
    "lastName": "YAZICI",
    "fatherName": "HACI ALİ",
    "identityNumber": "49903133798",
    "landArea": 65.36,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 65.36,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-65",
    "firstName": "HASAN",
    "lastName": "YAZICI",
    "fatherName": "TURAN",
    "identityNumber": "49891134166",
    "landArea": 65.36,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 65.36,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-66",
    "firstName": "BEDİR",
    "lastName": "TAŞ",
    "fatherName": "İSMAİL",
    "identityNumber": "16697242074",
    "landArea": 21.8456,
    "constructionArea": 25.5,
    "buildingCode": "E136",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E136",
        "landArea": 21.8456,
        "constructionArea": 25.5,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-67",
    "firstName": "EMİNE",
    "lastName": "ÖZEN",
    "fatherName": "İSMAİL",
    "identityNumber": "52132067130",
    "landArea": 21.8456,
    "constructionArea": 25.5,
    "buildingCode": "E136",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E136",
        "landArea": 21.8456,
        "constructionArea": 25.5,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-68",
    "firstName": "KEZİBAN",
    "lastName": "TAŞ",
    "fatherName": "İSMAİL",
    "identityNumber": "16724241186",
    "landArea": 29.1275,
    "constructionArea": 34.0,
    "buildingCode": "E136",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E136",
        "landArea": 29.1275,
        "constructionArea": 34.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-69",
    "firstName": "KORAY",
    "lastName": "TAŞ",
    "fatherName": "İSMAİL",
    "identityNumber": "16691242292",
    "landArea": 21.8456,
    "constructionArea": 25.5,
    "buildingCode": "E136",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E136",
        "landArea": 21.8456,
        "constructionArea": 25.5,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-70",
    "firstName": "RAMAZAN",
    "lastName": "TAŞ",
    "fatherName": "İSMAİL",
    "identityNumber": "16703241824",
    "landArea": 21.8456,
    "constructionArea": 25.5,
    "buildingCode": "E136",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E136",
        "landArea": 21.8456,
        "constructionArea": 25.5,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-71",
    "firstName": "CENGİZ",
    "lastName": "TUTAL",
    "fatherName": "AHMET TURAN",
    "identityNumber": "21539087454",
    "landArea": 32.325,
    "constructionArea": 28.5,
    "buildingCode": "E132",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E132",
        "landArea": 32.325,
        "constructionArea": 28.5,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-72",
    "firstName": "CENNET",
    "lastName": "TUTAL",
    "fatherName": "FEYZULLAH",
    "identityNumber": "21566086598",
    "landArea": 32.325,
    "constructionArea": 28.5,
    "buildingCode": "E132",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E132",
        "landArea": 32.325,
        "constructionArea": 28.5,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-73",
    "firstName": "FARUK",
    "lastName": "TUTAL",
    "fatherName": "AHMET TURAN",
    "identityNumber": "21542087380",
    "landArea": 32.325,
    "constructionArea": 28.5,
    "buildingCode": "E132",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E132",
        "landArea": 32.325,
        "constructionArea": 28.5,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-74",
    "firstName": "HATİCE",
    "lastName": "TUTAL",
    "fatherName": "AHMET TURAN",
    "identityNumber": "21545087226",
    "landArea": 32.325,
    "constructionArea": 28.5,
    "buildingCode": "E132",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E132",
        "landArea": 32.325,
        "constructionArea": 28.5,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-75",
    "firstName": "İBRAHİM",
    "lastName": "TUTAL",
    "fatherName": "AHMET TURAN",
    "identityNumber": "21548087162",
    "landArea": 32.325,
    "constructionArea": 28.5,
    "buildingCode": "E132",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E132",
        "landArea": 32.325,
        "constructionArea": 28.5,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-76",
    "firstName": "MUHLİS",
    "lastName": "TUTAL",
    "fatherName": "AHMET TURAN",
    "identityNumber": "21560086716",
    "landArea": 32.325,
    "constructionArea": 28.5,
    "buildingCode": "E132",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E132",
        "landArea": 32.325,
        "constructionArea": 28.5,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-77",
    "firstName": "ORHAN",
    "lastName": "TUTAL",
    "fatherName": "AHMET TURAN",
    "identityNumber": "21563086652",
    "landArea": 32.325,
    "constructionArea": 28.5,
    "buildingCode": "E132",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E132",
        "landArea": 32.325,
        "constructionArea": 28.5,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-78",
    "firstName": "YÜKSEL",
    "lastName": "TUTAL",
    "fatherName": "AHMET TURAN",
    "identityNumber": "21551087098",
    "landArea": 32.325,
    "constructionArea": 28.5,
    "buildingCode": "E132",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E132",
        "landArea": 32.325,
        "constructionArea": 28.5,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-79",
    "firstName": "MEHMET",
    "lastName": "KESKİN",
    "fatherName": "HÜSEYİN",
    "identityNumber": "30562785848",
    "landArea": 146.07,
    "constructionArea": 110.0,
    "buildingCode": "E408",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E408",
        "landArea": 146.07,
        "constructionArea": 110.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-80",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "2",
    "landArea": 316.9,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 316.9,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-81",
    "firstName": "NURİYE",
    "lastName": "SÖZEN",
    "fatherName": "ALİ",
    "identityNumber": "69949029312",
    "landArea": 35.1,
    "constructionArea": 51.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 35.1,
        "constructionArea": 51.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-82",
    "firstName": "ADEM",
    "lastName": "SÖZEN",
    "fatherName": "ZİYA",
    "identityNumber": "69946029476",
    "landArea": 11.7,
    "constructionArea": 17.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 11.7,
        "constructionArea": 17.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-83",
    "firstName": "KÜRŞAT",
    "lastName": "SÖZEN",
    "fatherName": "ZİYA",
    "identityNumber": "69889031352",
    "landArea": 11.7,
    "constructionArea": 17.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 11.7,
        "constructionArea": 17.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-84",
    "firstName": "HATİCE",
    "lastName": "SÖZEN",
    "fatherName": "ZİYA",
    "identityNumber": "69886031416",
    "landArea": 11.7,
    "constructionArea": 17.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 11.7,
        "constructionArea": 17.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-85",
    "firstName": "YASİN",
    "lastName": "SÖZEN",
    "fatherName": "ZİYA",
    "identityNumber": "69856032436",
    "landArea": 11.7,
    "constructionArea": 17.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 11.7,
        "constructionArea": 17.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-86",
    "firstName": "FADİME",
    "lastName": "GÜNEŞ",
    "fatherName": "ZİYA",
    "identityNumber": "21182091228",
    "landArea": 11.7,
    "constructionArea": 17.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 11.7,
        "constructionArea": 17.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-87",
    "firstName": "HÜSNA",
    "lastName": "AŞIK",
    "fatherName": "ZİYA",
    "identityNumber": "69895031124",
    "landArea": 11.7,
    "constructionArea": 17.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 11.7,
        "constructionArea": 17.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-88",
    "firstName": "DERYA",
    "lastName": "ŞAHİN",
    "fatherName": "ZİYA",
    "identityNumber": "69892031288",
    "landArea": 11.7,
    "constructionArea": 17.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 11.7,
        "constructionArea": 17.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-89",
    "firstName": "YUSUF",
    "lastName": "SÖZEN",
    "fatherName": "ZİYA",
    "identityNumber": "69943029530",
    "landArea": 11.7,
    "constructionArea": 17.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 11.7,
        "constructionArea": 17.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-90",
    "firstName": "FATMA",
    "lastName": "SÖZEN",
    "fatherName": "ZİYA",
    "identityNumber": "41932398896",
    "landArea": 11.7,
    "constructionArea": 17.0,
    "buildingCode": "E403",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E403",
        "landArea": 11.7,
        "constructionArea": 17.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-91",
    "firstName": "EMİN",
    "lastName": "KESKİN",
    "fatherName": "ŞAKİR",
    "identityNumber": "17951207372",
    "landArea": 164.0,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 164.0,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-92",
    "firstName": "TANIL",
    "lastName": "BERBER",
    "fatherName": "MİKDAT",
    "identityNumber": "37121136936",
    "landArea": 83.24,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 83.24,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-93",
    "firstName": "ABDULGAZİ",
    "lastName": "AYAZ",
    "fatherName": "GAZİ",
    "identityNumber": "19073168814",
    "landArea": 168.82,
    "constructionArea": 105.0,
    "buildingCode": "E411",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E411",
        "landArea": 168.82,
        "constructionArea": 105.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-94",
    "firstName": "ŞABAN",
    "lastName": "GÜZEL",
    "fatherName": "MEMET",
    "identityNumber": "33688674836",
    "landArea": 86.11,
    "constructionArea": 59.5,
    "buildingCode": "E398",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E398",
        "landArea": 86.11,
        "constructionArea": 59.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-95",
    "firstName": "SAMİRE",
    "lastName": "GÜZEL",
    "fatherName": "OSMAN",
    "identityNumber": "33622677084",
    "landArea": 86.11,
    "constructionArea": 59.5,
    "buildingCode": "E398",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E398",
        "landArea": 86.11,
        "constructionArea": 59.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-96",
    "firstName": "HASAN",
    "lastName": "YILDIZ",
    "fatherName": "AHMET",
    "identityNumber": "36187598726",
    "landArea": 84.405,
    "constructionArea": 52.5,
    "buildingCode": "E400",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E400",
        "landArea": 84.405,
        "constructionArea": 52.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-97",
    "firstName": "SELMA",
    "lastName": "YILDIZ",
    "fatherName": "MEHMET",
    "identityNumber": "36103601516",
    "landArea": 84.405,
    "constructionArea": 52.5,
    "buildingCode": "E400",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E400",
        "landArea": 84.405,
        "constructionArea": 52.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-98",
    "firstName": "DURSUN",
    "lastName": "KAYA",
    "fatherName": "VEYSEL",
    "identityNumber": "39374048660",
    "landArea": 170.5,
    "constructionArea": 300.0,
    "buildingCode": "E418",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E418",
        "landArea": 170.5,
        "constructionArea": 300.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-99",
    "firstName": "SALİM",
    "lastName": "DELİBAŞ",
    "fatherName": "YAKUP",
    "identityNumber": "40351453544",
    "landArea": 64.5,
    "constructionArea": 229.0,
    "buildingCode": "E399",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E399",
        "landArea": 64.5,
        "constructionArea": 229.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-100",
    "firstName": "MUHARREM",
    "lastName": "DELİBAŞ",
    "fatherName": "YAKUP",
    "identityNumber": "40357453326",
    "landArea": 64.5,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 64.5,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-101",
    "firstName": "İSMAİL",
    "lastName": "ÇAŞKURLU",
    "fatherName": "AHMET",
    "identityNumber": "50782103130",
    "landArea": 210.29,
    "constructionArea": 126.0,
    "buildingCode": "E395",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E395",
        "landArea": 210.29,
        "constructionArea": 126.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-102",
    "firstName": "FATMA",
    "lastName": "KARGI",
    "fatherName": "MEMET",
    "identityNumber": "17387219086",
    "landArea": 52.6463,
    "constructionArea": 118.5,
    "buildingCode": "E413",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E413",
        "landArea": 52.6463,
        "constructionArea": 118.5,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-103",
    "firstName": "HALİME",
    "lastName": "ÇAĞIRAN",
    "fatherName": "HACI",
    "identityNumber": "17393218868",
    "landArea": 17.5487,
    "constructionArea": 39.5,
    "buildingCode": "E413",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E413",
        "landArea": 17.5487,
        "constructionArea": 39.5,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-104",
    "firstName": "MESUT",
    "lastName": "GÖRÜR",
    "fatherName": "MECİT",
    "identityNumber": "44566329762",
    "landArea": 17.5487,
    "constructionArea": 39.5,
    "buildingCode": "E413",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E413",
        "landArea": 17.5487,
        "constructionArea": 39.5,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-105",
    "firstName": "SALİHA",
    "lastName": "DARICI",
    "fatherName": "HACI",
    "identityNumber": "17384219140",
    "landArea": 17.5487,
    "constructionArea": 39.5,
    "buildingCode": "E413",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E413",
        "landArea": 17.5487,
        "constructionArea": 39.5,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-106",
    "firstName": "SİNAN",
    "lastName": "KARGI",
    "fatherName": "HACI",
    "identityNumber": "17396218704",
    "landArea": 17.5487,
    "constructionArea": 39.5,
    "buildingCode": "E413",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E413",
        "landArea": 17.5487,
        "constructionArea": 39.5,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-107",
    "firstName": "ŞULE",
    "lastName": "UĞUR",
    "fatherName": "HACI",
    "identityNumber": "60925332730",
    "landArea": 17.5487,
    "constructionArea": 39.5,
    "buildingCode": "E413",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E413",
        "landArea": 17.5487,
        "constructionArea": 39.5,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-108",
    "firstName": "DURAN",
    "lastName": "ARSLAN",
    "fatherName": "MUSTAFA",
    "identityNumber": "20576111542",
    "landArea": 284.18,
    "constructionArea": 125.0,
    "buildingCode": "E138",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E138",
        "landArea": 284.18,
        "constructionArea": 125.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-109",
    "firstName": "MUSTAFA",
    "lastName": "KEKEÇOĞLU",
    "fatherName": "TURAN",
    "identityNumber": "16694240912",
    "landArea": 85.19,
    "constructionArea": 31.41,
    "buildingCode": "E139",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E139",
        "landArea": 85.19,
        "constructionArea": 31.41,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-110",
    "firstName": "COŞKUN",
    "lastName": "KEKEÇOĞLU",
    "fatherName": "MUSTAFA",
    "identityNumber": "16562245360",
    "landArea": 112.0,
    "constructionArea": 41.295,
    "buildingCode": "E139",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E139",
        "landArea": 112.0,
        "constructionArea": 41.295,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-111",
    "firstName": "YASİN",
    "lastName": "KEKEÇOĞLU",
    "fatherName": "MUSTAFA",
    "identityNumber": "16547245880",
    "landArea": 112.0,
    "constructionArea": 41.295,
    "buildingCode": "E139",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E139",
        "landArea": 112.0,
        "constructionArea": 41.295,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-112",
    "firstName": "NURAY",
    "lastName": "YELGEDİK",
    "fatherName": "ASLAN",
    "identityNumber": "33200072478",
    "landArea": 28.4175,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 28.4175,
        "constructionArea": 0.0,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-113",
    "firstName": "FADİK",
    "lastName": "BOZKURT",
    "fatherName": "ASLAN",
    "identityNumber": "45145300608",
    "landArea": 28.4175,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 28.4175,
        "constructionArea": 0.0,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-114",
    "firstName": "ALİ",
    "lastName": "ŞAHİN",
    "fatherName": "ASLAN",
    "identityNumber": "11879409436",
    "landArea": 28.4175,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 28.4175,
        "constructionArea": 0.0,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-115",
    "firstName": "İSMAİL",
    "lastName": "ŞAHİN",
    "fatherName": "ASLAN",
    "identityNumber": "11897408862",
    "landArea": 28.4175,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 28.4175,
        "constructionArea": 0.0,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-116",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 111.36,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 111.36,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-117",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 1893.22,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 1893.22,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-118",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 845.16,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 845.16,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-119",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 119.36,
    "constructionArea": 0.0,
    "buildingCode": "A6842",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6842",
        "landArea": 119.36,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6842",
        "parcel": "1",
        "totalArea": 8895.06
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-120",
    "firstName": "MUSTAFA",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 4200.0,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 4200.0,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-121",
    "firstName": "AHMET",
    "lastName": "YAZICI",
    "fatherName": "HACI MUSTAFA",
    "identityNumber": "50137125992",
    "landArea": 106.565,
    "constructionArea": 255.99,
    "buildingCode": "E352_1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E352_1",
        "landArea": 106.565,
        "constructionArea": 255.99,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-122",
    "firstName": "AHMET",
    "lastName": "YAZICI",
    "fatherName": "HACI MUSTAFA",
    "identityNumber": "50137125992",
    "landArea": 106.565,
    "constructionArea": 387.01,
    "buildingCode": "E352",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E352",
        "landArea": 106.565,
        "constructionArea": 387.01,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-123",
    "firstName": "AHMET",
    "lastName": "GÜLSEVER",
    "fatherName": "RIZA",
    "identityNumber": "39301487746",
    "landArea": 0.87,
    "constructionArea": 105.0,
    "buildingCode": "E160",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E160",
        "landArea": 0.87,
        "constructionArea": 105.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-124",
    "firstName": "ALİME",
    "lastName": "",
    "fatherName": "HÜSEYİN",
    "identityNumber": "",
    "landArea": 437.67,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 437.67,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-125",
    "firstName": "BEKİR",
    "lastName": "EKER",
    "fatherName": "MEMET",
    "identityNumber": "",
    "landArea": 29.74,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 29.74,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-126",
    "firstName": "EYYUP",
    "lastName": "YILDIZ",
    "fatherName": "ABDULLAH",
    "identityNumber": "",
    "landArea": 29.74,
    "constructionArea": 120.0,
    "buildingCode": "E902",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E902",
        "landArea": 29.74,
        "constructionArea": 120.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-127",
    "firstName": "HATİCE",
    "lastName": "YÜKSEKTEPE",
    "fatherName": "KAZIM",
    "identityNumber": "11138424330",
    "landArea": 29.74,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 29.74,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-128",
    "firstName": "HÜSEYİN",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 291.78,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 291.78,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-129",
    "firstName": "HATİCE",
    "lastName": "ÇİĞDEM",
    "fatherName": "AHMET",
    "identityNumber": "11573412510",
    "landArea": 7.435,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 7.435,
        "constructionArea": 0.0,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-130",
    "firstName": "MURAT",
    "lastName": "ÇİĞDEM",
    "fatherName": "HÜSEYİN",
    "identityNumber": "11543413530",
    "landArea": 7.435,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 7.435,
        "constructionArea": 0.0,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-131",
    "firstName": "BEKİR",
    "lastName": "ÇİĞDEM",
    "fatherName": "HÜSEYİN",
    "identityNumber": "11540413694",
    "landArea": 7.435,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 7.435,
        "constructionArea": 0.0,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-132",
    "firstName": "MERYEM",
    "lastName": "ÇİĞDEM",
    "fatherName": "HÜSEYİN",
    "identityNumber": "11510414614",
    "landArea": 7.435,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 7.435,
        "constructionArea": 0.0,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-133",
    "firstName": "MEHMET",
    "lastName": "ALUÇ",
    "fatherName": "HÜSEYİN",
    "identityNumber": "22058070330",
    "landArea": 29.74,
    "constructionArea": 94.0,
    "buildingCode": "E387",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E387",
        "landArea": 29.74,
        "constructionArea": 94.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-134",
    "firstName": "MEMET",
    "lastName": "ŞEKER",
    "fatherName": "İBRAHİM",
    "identityNumber": "14348319328",
    "landArea": 29.74,
    "constructionArea": 120.0,
    "buildingCode": "E343",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E343",
        "landArea": 29.74,
        "constructionArea": 120.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-135",
    "firstName": "YUNÜS",
    "lastName": "SAĞIR",
    "fatherName": "İBRAHİM",
    "identityNumber": "39280488710",
    "landArea": 52.6,
    "constructionArea": 108.0,
    "buildingCode": "E340",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E340",
        "landArea": 52.6,
        "constructionArea": 108.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-136",
    "firstName": "KAYA MEHMET",
    "lastName": "GELÖZ",
    "fatherName": "NİYAZİ",
    "identityNumber": "17906201882",
    "landArea": 109.175,
    "constructionArea": 67.5,
    "buildingCode": "E345",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E345",
        "landArea": 109.175,
        "constructionArea": 67.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-137",
    "firstName": "MURAT",
    "lastName": "GELÖZ",
    "fatherName": "NİYAZİ",
    "identityNumber": "17903201946",
    "landArea": 109.175,
    "constructionArea": 67.5,
    "buildingCode": "E345",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E345",
        "landArea": 109.175,
        "constructionArea": 67.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-138",
    "firstName": "YUNUS",
    "lastName": "YUVACI",
    "fatherName": "MUHLİS",
    "identityNumber": "31453749758",
    "landArea": 118.97,
    "constructionArea": 87.0,
    "buildingCode": "E346",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E346",
        "landArea": 118.97,
        "constructionArea": 87.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-139",
    "firstName": "HASAN",
    "lastName": "KARAGÖZ",
    "fatherName": "MEMET",
    "identityNumber": "52708040758",
    "landArea": 29.75,
    "constructionArea": 98.0,
    "buildingCode": "E342",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E342",
        "landArea": 29.75,
        "constructionArea": 98.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-140",
    "firstName": "YUSUF",
    "lastName": "KURUÇAY",
    "fatherName": "İBRAHİM",
    "identityNumber": "21509080454",
    "landArea": 56.83,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 56.83,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-141",
    "firstName": "YUSUF",
    "lastName": "KURUÇAY",
    "fatherName": "İBRAHİM",
    "identityNumber": "21509080454",
    "landArea": 56.83,
    "constructionArea": 80.0,
    "buildingCode": "E134",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E134",
        "landArea": 56.83,
        "constructionArea": 80.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-142",
    "firstName": "FATMA",
    "lastName": "DEMİR",
    "fatherName": "MAHMUT",
    "identityNumber": "20759112670",
    "landArea": 147.77,
    "constructionArea": 90.0,
    "buildingCode": "E131",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E131",
        "landArea": 147.77,
        "constructionArea": 90.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-143",
    "firstName": "ÖMER",
    "lastName": "KURT",
    "fatherName": "HALİL",
    "identityNumber": "21758079100",
    "landArea": 113.67,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 113.67,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-144",
    "firstName": "KEMAL",
    "lastName": "TOY",
    "fatherName": "ABDULLAH",
    "identityNumber": "49411149700",
    "landArea": 125.04,
    "constructionArea": 101.0,
    "buildingCode": "E127",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E127",
        "landArea": 125.04,
        "constructionArea": 101.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-145",
    "firstName": "ALİ",
    "lastName": "TOY",
    "fatherName": "ABDULLAH",
    "identityNumber": "49414149646",
    "landArea": 125.04,
    "constructionArea": 101.0,
    "buildingCode": "E127",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E127",
        "landArea": 125.04,
        "constructionArea": 101.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-146",
    "firstName": "DÜRDANE",
    "lastName": "SAKARYA",
    "fatherName": "HÜSEYİN",
    "identityNumber": "34378651670",
    "landArea": 35.0975,
    "constructionArea": 51.5,
    "buildingCode": "E412",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E412",
        "landArea": 35.0975,
        "constructionArea": 51.5,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-147",
    "firstName": "BİLGE",
    "lastName": "SAKARYA",
    "fatherName": "ÇETİN",
    "identityNumber": "53758013686",
    "landArea": 26.3231,
    "constructionArea": 38.625,
    "buildingCode": "E412",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E412",
        "landArea": 26.3231,
        "constructionArea": 38.625,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-148",
    "firstName": "AHMET",
    "lastName": "SAKARYA",
    "fatherName": "ÇETİN",
    "identityNumber": "34360652234",
    "landArea": 26.3231,
    "constructionArea": 38.625,
    "buildingCode": "E412",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E412",
        "landArea": 26.3231,
        "constructionArea": 38.625,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-149",
    "firstName": "GÖZDE",
    "lastName": "SAKARYA",
    "fatherName": "ÇETİN",
    "identityNumber": "34321653546",
    "landArea": 26.3231,
    "constructionArea": 38.625,
    "buildingCode": "E412",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E412",
        "landArea": 26.3231,
        "constructionArea": 38.625,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-150",
    "firstName": "EMİN",
    "lastName": "SAKARYA",
    "fatherName": "ÇETİN",
    "identityNumber": "34342652818",
    "landArea": 26.3231,
    "constructionArea": 38.625,
    "buildingCode": "E412",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E412",
        "landArea": 26.3231,
        "constructionArea": 38.625,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-151",
    "firstName": "NAZMİYE",
    "lastName": "KÖSE",
    "fatherName": "MAHİR",
    "identityNumber": "16730241026",
    "landArea": 151.76,
    "constructionArea": 105.0,
    "buildingCode": "E405",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E405",
        "landArea": 151.76,
        "constructionArea": 105.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-152",
    "firstName": "MURAT",
    "lastName": "TAHTA",
    "fatherName": "HÜSEYİN",
    "identityNumber": "35752606880",
    "landArea": 140.38,
    "constructionArea": 71.0,
    "buildingCode": "E393",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E393",
        "landArea": 140.38,
        "constructionArea": 71.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-153",
    "firstName": "HÜSEYİN",
    "lastName": "TORUN",
    "fatherName": "YAKUP",
    "identityNumber": "43618894722",
    "landArea": 278.5,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 278.5,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-154",
    "firstName": "AHMET DURAN",
    "lastName": "TOKGÖZ",
    "fatherName": "CELAL",
    "identityNumber": "44905299732",
    "landArea": 275.08,
    "constructionArea": 196.0,
    "buildingCode": "E402",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E402",
        "landArea": 275.08,
        "constructionArea": 196.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-155",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "2",
    "landArea": 94.72,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 94.72,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-156",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "2",
    "landArea": 145.35,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 145.35,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-157",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "2",
    "landArea": 75.88,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 75.88,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-158",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "2",
    "landArea": 38.09,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 38.09,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-159",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "2",
    "landArea": 20.54,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 20.54,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-160",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "2",
    "landArea": 33.63,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 33.63,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-161",
    "firstName": "DÖNDÜ",
    "lastName": "DEMİR",
    "fatherName": "MEVLÜT",
    "identityNumber": "18071195068",
    "landArea": 32.6775,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 32.6775,
        "constructionArea": 0.0,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-162",
    "firstName": "MURAT",
    "lastName": "DEMİR",
    "fatherName": "TURAN",
    "identityNumber": "18062195350",
    "landArea": 24.5081,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 24.5081,
        "constructionArea": 0.0,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-163",
    "firstName": "FATMA",
    "lastName": "DEMİR",
    "fatherName": "TURAN",
    "identityNumber": "18056195588",
    "landArea": 24.5081,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 24.5081,
        "constructionArea": 0.0,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-164",
    "firstName": "GÜLSEREN DEMİR",
    "lastName": "KARAKILIÇ",
    "fatherName": "TURAN",
    "identityNumber": "18068195132",
    "landArea": 24.5081,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 24.5081,
        "constructionArea": 0.0,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-165",
    "firstName": "SONGÜL",
    "lastName": "ÖZTÜRK",
    "fatherName": "TURAN",
    "identityNumber": "18050195706",
    "landArea": 24.5081,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 24.5081,
        "constructionArea": 0.0,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-166",
    "firstName": "KEZİBAN",
    "lastName": "GÜLSEVER",
    "fatherName": "MAHMUT",
    "identityNumber": "39289488124",
    "landArea": 7.655,
    "constructionArea": 64.5,
    "buildingCode": "E341",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E341",
        "landArea": 7.655,
        "constructionArea": 64.5,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-167",
    "firstName": "MEHMET",
    "lastName": "GÜLSEVER",
    "fatherName": "HALİL İBRAHİM",
    "identityNumber": "39286488288",
    "landArea": 4.593,
    "constructionArea": 38.7,
    "buildingCode": "E341",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E341",
        "landArea": 4.593,
        "constructionArea": 38.7,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-168",
    "firstName": "GÜLTEKİN",
    "lastName": "GÜLSEVER",
    "fatherName": "HALİL İBRAHİM",
    "identityNumber": "39283488342",
    "landArea": 4.593,
    "constructionArea": 38.7,
    "buildingCode": "E341",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E341",
        "landArea": 4.593,
        "constructionArea": 38.7,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-169",
    "firstName": "OSMAN",
    "lastName": "GÜLSEVER",
    "fatherName": "HALİL İBRAHİM",
    "identityNumber": "39280488406",
    "landArea": 4.593,
    "constructionArea": 38.7,
    "buildingCode": "E341",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E341",
        "landArea": 4.593,
        "constructionArea": 38.7,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-170",
    "firstName": "ESME",
    "lastName": "KAYA",
    "fatherName": "HALİL İBRAHİM",
    "identityNumber": "15467281688",
    "landArea": 4.593,
    "constructionArea": 38.7,
    "buildingCode": "E341",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E341",
        "landArea": 4.593,
        "constructionArea": 38.7,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-171",
    "firstName": "SENEM",
    "lastName": "KUZUCU",
    "fatherName": "HALİL İBRAHİM",
    "identityNumber": "10310453816",
    "landArea": 4.593,
    "constructionArea": 38.7,
    "buildingCode": "E341",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E341",
        "landArea": 4.593,
        "constructionArea": 38.7,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-172",
    "firstName": "MEDİNE",
    "lastName": "YILMAZ",
    "fatherName": "ALİ",
    "identityNumber": "36592578016",
    "landArea": 35.0975,
    "constructionArea": 59.75,
    "buildingCode": "E394",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E394",
        "landArea": 35.0975,
        "constructionArea": 59.75,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-173",
    "firstName": "DÖNDÜ",
    "lastName": "SARI",
    "fatherName": "VAHİT",
    "identityNumber": "25708938530",
    "landArea": 17.5487,
    "constructionArea": 29.875,
    "buildingCode": "E394",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E394",
        "landArea": 17.5487,
        "constructionArea": 29.875,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-174",
    "firstName": "SONGÜL",
    "lastName": "KILIÇ",
    "fatherName": "VAHİT",
    "identityNumber": "25028529340",
    "landArea": 17.5487,
    "constructionArea": 29.875,
    "buildingCode": "E394",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E394",
        "landArea": 17.5487,
        "constructionArea": 29.875,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-175",
    "firstName": "MEVLÜDE",
    "lastName": "YERLİKAYA",
    "fatherName": "VAHİT",
    "identityNumber": "44140325890",
    "landArea": 17.5487,
    "constructionArea": 29.875,
    "buildingCode": "E394",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E394",
        "landArea": 17.5487,
        "constructionArea": 29.875,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-176",
    "firstName": "RAZİYE",
    "lastName": "ÖZTÜRK",
    "fatherName": "VAHİT",
    "identityNumber": "12308953124",
    "landArea": 17.5487,
    "constructionArea": 29.875,
    "buildingCode": "E394",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E394",
        "landArea": 17.5487,
        "constructionArea": 29.875,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-177",
    "firstName": "MURAT",
    "lastName": "YILMAZ",
    "fatherName": "VAHİT",
    "identityNumber": "36493581368",
    "landArea": 17.5487,
    "constructionArea": 29.875,
    "buildingCode": "E394",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E394",
        "landArea": 17.5487,
        "constructionArea": 29.875,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-178",
    "firstName": "ZEKERİYA",
    "lastName": "YILMAZ",
    "fatherName": "VAHİT",
    "identityNumber": "36517580544",
    "landArea": 17.5487,
    "constructionArea": 29.875,
    "buildingCode": "E394",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E394",
        "landArea": 17.5487,
        "constructionArea": 29.875,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-179",
    "firstName": "YETER",
    "lastName": "TOY",
    "fatherName": "AHMET",
    "identityNumber": "50086127290",
    "landArea": 26.942,
    "constructionArea": 22.2,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 26.942,
        "constructionArea": 22.2,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-180",
    "firstName": "AYŞE",
    "lastName": "ŞAHİN",
    "fatherName": "AHMET",
    "identityNumber": "36745572458",
    "landArea": 26.942,
    "constructionArea": 22.2,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 26.942,
        "constructionArea": 22.2,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-181",
    "firstName": "ŞERAFETTİN",
    "lastName": "ŞAHİN",
    "fatherName": "AHMET",
    "identityNumber": "36694574138",
    "landArea": 26.942,
    "constructionArea": 22.2,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 26.942,
        "constructionArea": 22.2,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-182",
    "firstName": "MURAT",
    "lastName": "ŞAHİN",
    "fatherName": "MEMET",
    "identityNumber": "36631576232",
    "landArea": 13.471,
    "constructionArea": 11.1,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 13.471,
        "constructionArea": 11.1,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-183",
    "firstName": "SELÇUK",
    "lastName": "ŞAHİN",
    "fatherName": "MEMET",
    "identityNumber": "36628576306",
    "landArea": 13.471,
    "constructionArea": 11.1,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 13.471,
        "constructionArea": 11.1,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-184",
    "firstName": "FADİME",
    "lastName": "ÇIBIKCI",
    "fatherName": "AHMET KEBİR",
    "identityNumber": "36451582734",
    "landArea": 2.9936,
    "constructionArea": 2.4667,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 2.9936,
        "constructionArea": 2.4667,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-185",
    "firstName": "ABDULLAH",
    "lastName": "YAZICI",
    "fatherName": "AHMET KEBİR",
    "identityNumber": "36460582442",
    "landArea": 2.9936,
    "constructionArea": 2.4667,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 2.9936,
        "constructionArea": 2.4667,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-186",
    "firstName": "ABDURRAHMAN",
    "lastName": "YAZICI",
    "fatherName": "AHMET KEBİR",
    "identityNumber": "36457582516",
    "landArea": 2.9936,
    "constructionArea": 2.4667,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 2.9936,
        "constructionArea": 2.4667,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-187",
    "firstName": "BİLAL",
    "lastName": "YAZICI",
    "fatherName": "AHMET KEBİR",
    "identityNumber": "36454582670",
    "landArea": 2.9936,
    "constructionArea": 2.4667,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 2.9936,
        "constructionArea": 2.4667,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-188",
    "firstName": "ESMA",
    "lastName": "YILMAZ",
    "fatherName": "AHMET KEBİR",
    "identityNumber": "36448582808",
    "landArea": 2.9936,
    "constructionArea": 2.4667,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 2.9936,
        "constructionArea": 2.4667,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-189",
    "firstName": "SÜLEYMAN",
    "lastName": "YAZICI",
    "fatherName": "AHMET KEBİR",
    "identityNumber": "24958966942",
    "landArea": 2.9936,
    "constructionArea": 2.4667,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 2.9936,
        "constructionArea": 2.4667,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-190",
    "firstName": "MAVİŞ",
    "lastName": "YAZICI",
    "fatherName": "AHMET KEBİR",
    "identityNumber": "36361585726",
    "landArea": 2.9936,
    "constructionArea": 2.4667,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 2.9936,
        "constructionArea": 2.4667,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-191",
    "firstName": "BEKİR",
    "lastName": "YAZICI",
    "fatherName": "AHMET KEBİR",
    "identityNumber": "36358585890",
    "landArea": 2.9936,
    "constructionArea": 2.4667,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 2.9936,
        "constructionArea": 2.4667,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-192",
    "firstName": "SERVET",
    "lastName": "YAZICI",
    "fatherName": "AHMET KEBİR",
    "identityNumber": "36355585954",
    "landArea": 2.9936,
    "constructionArea": 2.4667,
    "buildingCode": "E419",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E419",
        "landArea": 2.9936,
        "constructionArea": 2.4667,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-193",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 361.97,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 361.97,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-194",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 895.86,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 895.86,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-195",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 153.45,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 153.45,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-196",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 29.74,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 29.74,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-197",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 29.74,
    "constructionArea": 0.0,
    "buildingCode": "A6870",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6870",
        "landArea": 29.74,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6870",
        "parcel": "1",
        "totalArea": 9668.25
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-198",
    "firstName": "ŞEVKİ",
    "lastName": "UĞUR",
    "fatherName": "HACI İBRAHİM",
    "identityNumber": "70447015288",
    "landArea": 159.13,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 159.13,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-199",
    "firstName": "YAŞAR",
    "lastName": "GÜLEZ",
    "fatherName": "BEKİR",
    "identityNumber": "31462749084",
    "landArea": 113.67,
    "constructionArea": 100.0,
    "buildingCode": "E157",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E157",
        "landArea": 113.67,
        "constructionArea": 100.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-200",
    "firstName": "AZİZ",
    "lastName": "BUGUR",
    "fatherName": "MEVLÜT",
    "identityNumber": "22553046434",
    "landArea": 358.06,
    "constructionArea": 177.0,
    "buildingCode": "E167",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E167",
        "landArea": 358.06,
        "constructionArea": 177.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-201",
    "firstName": "ZEYCAN",
    "lastName": "ARI",
    "fatherName": "HAYDAR",
    "identityNumber": "22634606762",
    "landArea": 64.05,
    "constructionArea": 21.6,
    "buildingCode": "E287",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E287",
        "landArea": 64.05,
        "constructionArea": 21.6,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-202",
    "firstName": "ATİYE",
    "lastName": "YALÇIN",
    "fatherName": "MEMİŞ",
    "identityNumber": "24745980380",
    "landArea": 142.09,
    "constructionArea": 320.0,
    "buildingCode": "E923_1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E923_1",
        "landArea": 142.09,
        "constructionArea": 320.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-203",
    "firstName": "NURDAGÜL",
    "lastName": "ŞAHİNKAYA",
    "fatherName": "RIZA",
    "identityNumber": "43810338314",
    "landArea": 113.66,
    "constructionArea": 124.0,
    "buildingCode": "E164",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E164",
        "landArea": 113.66,
        "constructionArea": 124.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-204",
    "firstName": "NURDAGÜL",
    "lastName": "ŞAHİNKAYA",
    "fatherName": "RIZA",
    "identityNumber": "43810338314",
    "landArea": 138.67,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 138.67,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-205",
    "firstName": "İRFAN",
    "lastName": "ÇAĞIRAN",
    "fatherName": "HAYDAR",
    "identityNumber": "70138025466",
    "landArea": 114.9,
    "constructionArea": 21.0,
    "buildingCode": "1004",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1004",
        "landArea": 114.9,
        "constructionArea": 21.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-206",
    "firstName": "İRFAN",
    "lastName": "ÇAĞIRAN",
    "fatherName": "HAYDAR",
    "identityNumber": "70138025466",
    "landArea": 344.71,
    "constructionArea": 155.03,
    "buildingCode": "E287",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E287",
        "landArea": 344.71,
        "constructionArea": 155.03,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-207",
    "firstName": "İLYAS",
    "lastName": "ÇAĞIRAN",
    "fatherName": "HAYDAR",
    "identityNumber": "70162024664",
    "landArea": 217.45,
    "constructionArea": 122.25,
    "buildingCode": "E287",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E287",
        "landArea": 217.45,
        "constructionArea": 122.25,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-208",
    "firstName": "İLYAS",
    "lastName": "ÇAĞIRAN",
    "fatherName": "HAYDAR",
    "identityNumber": "70162024664",
    "landArea": 72.48,
    "constructionArea": 45.0,
    "buildingCode": "1003",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1003",
        "landArea": 72.48,
        "constructionArea": 45.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-209",
    "firstName": "İLYAS",
    "lastName": "ÇAĞIRAN",
    "fatherName": "HAYDAR",
    "identityNumber": "70162024664",
    "landArea": 72.48,
    "constructionArea": 90.0,
    "buildingCode": "E287_1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E287_1",
        "landArea": 72.48,
        "constructionArea": 90.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-210",
    "firstName": "FADİME",
    "lastName": "TORUN",
    "fatherName": "HAYDAR",
    "identityNumber": "70168024446",
    "landArea": 64.04,
    "constructionArea": 21.6,
    "buildingCode": "E287",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E287",
        "landArea": 64.04,
        "constructionArea": 21.6,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-211",
    "firstName": "EMİNE",
    "lastName": "ÇAĞIRAN",
    "fatherName": "MEHMET",
    "identityNumber": "70171024372",
    "landArea": 105.28,
    "constructionArea": 35.51,
    "buildingCode": "E287",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E287",
        "landArea": 105.28,
        "constructionArea": 35.51,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-212",
    "firstName": "HATİCE",
    "lastName": "İSANÇ",
    "fatherName": "OSMAN",
    "identityNumber": "50173126038",
    "landArea": 41.205,
    "constructionArea": 41.0,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 41.205,
        "constructionArea": 41.0,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-213",
    "firstName": "RECEP",
    "lastName": "İNANÇ",
    "fatherName": "ALİ",
    "identityNumber": "50236123912",
    "landArea": 7.0392,
    "constructionArea": 7.0042,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 7.0392,
        "constructionArea": 7.0042,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-214",
    "firstName": "TEYFİK",
    "lastName": "İSANÇ",
    "fatherName": "ALİ",
    "identityNumber": "50218124586",
    "landArea": 3.0045,
    "constructionArea": 2.9896,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 3.0045,
        "constructionArea": 2.9896,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-215",
    "firstName": "İBRAHİM",
    "lastName": "İSANÇ",
    "fatherName": "ALİ",
    "identityNumber": "50215124640",
    "landArea": 3.0045,
    "constructionArea": 2.9896,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 3.0045,
        "constructionArea": 2.9896,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-216",
    "firstName": "ŞABAN",
    "lastName": "İSANÇ",
    "fatherName": "ÖMER",
    "identityNumber": "50224124358",
    "landArea": 1.1732,
    "constructionArea": 1.1674,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.1732,
        "constructionArea": 1.1674,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-217",
    "firstName": "KADİR",
    "lastName": "İSANÇ",
    "fatherName": "ÖMER",
    "identityNumber": "50221124412",
    "landArea": 1.1732,
    "constructionArea": 1.1674,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.1732,
        "constructionArea": 1.1674,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-218",
    "firstName": "ADEM",
    "lastName": "İSANÇ",
    "fatherName": "ÖMER",
    "identityNumber": "50191125464",
    "landArea": 1.1732,
    "constructionArea": 1.1674,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.1732,
        "constructionArea": 1.1674,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-219",
    "firstName": "FATMA",
    "lastName": "ŞİMŞEK",
    "fatherName": "ÖMER",
    "identityNumber": "52306054904",
    "landArea": 1.1732,
    "constructionArea": 1.1674,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.1732,
        "constructionArea": 1.1674,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-220",
    "firstName": "MERVE",
    "lastName": "GÜL",
    "fatherName": "ÖMER",
    "identityNumber": "43492348052",
    "landArea": 1.1732,
    "constructionArea": 1.1674,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.1732,
        "constructionArea": 1.1674,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-221",
    "firstName": "RABİA",
    "lastName": "ÖREN",
    "fatherName": "ÖMER",
    "identityNumber": "25057962286",
    "landArea": 1.1732,
    "constructionArea": 1.1674,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.1732,
        "constructionArea": 1.1674,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-222",
    "firstName": "MUSTAFA",
    "lastName": "İNANÇ",
    "fatherName": "ABDULLAH",
    "identityNumber": "50230124120",
    "landArea": 1.7598,
    "constructionArea": 1.751,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.7598,
        "constructionArea": 1.751,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-223",
    "firstName": "DİLEK",
    "lastName": "İNANÇ",
    "fatherName": "ABDULLAH",
    "identityNumber": "37828534516",
    "landArea": 1.7598,
    "constructionArea": 1.751,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.7598,
        "constructionArea": 1.751,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-224",
    "firstName": "FATİH",
    "lastName": "İNANÇ",
    "fatherName": "ABDULLAH",
    "identityNumber": "50158126558",
    "landArea": 1.7598,
    "constructionArea": 1.751,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.7598,
        "constructionArea": 1.751,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-225",
    "firstName": "ŞERİFE",
    "lastName": "KOÇAK",
    "fatherName": "ABDULLAH",
    "identityNumber": "50536112340",
    "landArea": 1.7598,
    "constructionArea": 1.751,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 1.7598,
        "constructionArea": 1.751,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-226",
    "firstName": "AHMET",
    "lastName": "KAVAK",
    "fatherName": "KAYA TURAN",
    "identityNumber": "13745340232",
    "landArea": 3.5196,
    "constructionArea": 3.5021,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 3.5196,
        "constructionArea": 3.5021,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-227",
    "firstName": "TUĞBA",
    "lastName": "ATEŞ",
    "fatherName": "ALİ",
    "identityNumber": "13373352782",
    "landArea": 3.5196,
    "constructionArea": 3.5021,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 3.5196,
        "constructionArea": 3.5021,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-228",
    "firstName": "HASAN",
    "lastName": "İSANÇ",
    "fatherName": "ALİ",
    "identityNumber": "50239123858",
    "landArea": 7.0392,
    "constructionArea": 7.0042,
    "buildingCode": "E156",
    "participationNumber": "144724681",
    "interests": [
      {
        "buildingCode": "E156",
        "landArea": 7.0392,
        "constructionArea": 7.0042,
        "participationNumber": "144724681",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-229",
    "firstName": "ALİ MURAT",
    "lastName": "POLAT",
    "fatherName": "OSMAN",
    "identityNumber": "17396599346",
    "landArea": 26.142,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 26.142,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-230",
    "firstName": "GÜLSUN",
    "lastName": "SİNAN",
    "fatherName": "OSMAN",
    "identityNumber": "17378599920",
    "landArea": 26.142,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 26.142,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-231",
    "firstName": "ŞENGÜL",
    "lastName": "POLAT",
    "fatherName": "OSMAN",
    "identityNumber": "28607225732",
    "landArea": 26.142,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 26.142,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-232",
    "firstName": "SONGÜL",
    "lastName": "PEK",
    "fatherName": "OSMAN",
    "identityNumber": "17405599022",
    "landArea": 26.142,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 26.142,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-233",
    "firstName": "FADİME",
    "lastName": "GÜLYAZ",
    "fatherName": "OSMAN",
    "identityNumber": "17393599400",
    "landArea": 26.142,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 26.142,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-234",
    "firstName": "AİŞE",
    "lastName": "TEMİZ",
    "fatherName": "İBRAHİM",
    "identityNumber": "26215930918",
    "landArea": 25.4325,
    "constructionArea": 25.0,
    "buildingCode": "E155",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E155",
        "landArea": 25.4325,
        "constructionArea": 25.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-235",
    "firstName": "ÖMER",
    "lastName": "TEMİZ",
    "fatherName": "OSMAN",
    "identityNumber": "26203931354",
    "landArea": 10.8996,
    "constructionArea": 10.7143,
    "buildingCode": "E155",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E155",
        "landArea": 10.8996,
        "constructionArea": 10.7143,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-236",
    "firstName": "SULTAN",
    "lastName": "TEMİZ",
    "fatherName": "OSMAN",
    "identityNumber": "26194931678",
    "landArea": 10.8996,
    "constructionArea": 10.7143,
    "buildingCode": "E155",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E155",
        "landArea": 10.8996,
        "constructionArea": 10.7143,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-237",
    "firstName": "MUSTAFA",
    "lastName": "TEMİZ",
    "fatherName": "OSMAN",
    "identityNumber": "26188931806",
    "landArea": 10.8996,
    "constructionArea": 10.7143,
    "buildingCode": "E155",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E155",
        "landArea": 10.8996,
        "constructionArea": 10.7143,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-238",
    "firstName": "FATİH",
    "lastName": "TEMİZ",
    "fatherName": "OSMAN",
    "identityNumber": "26185931960",
    "landArea": 10.8996,
    "constructionArea": 10.7143,
    "buildingCode": "E155",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E155",
        "landArea": 10.8996,
        "constructionArea": 10.7143,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-239",
    "firstName": "ZİKRULLAH",
    "lastName": "TEMİZ",
    "fatherName": "OSMAN",
    "identityNumber": "26158932826",
    "landArea": 10.8996,
    "constructionArea": 10.7143,
    "buildingCode": "E155",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E155",
        "landArea": 10.8996,
        "constructionArea": 10.7143,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-240",
    "firstName": "ZELİHA",
    "lastName": "BULMUŞ",
    "fatherName": "OSMAN",
    "identityNumber": "25321960772",
    "landArea": 10.8996,
    "constructionArea": 10.7143,
    "buildingCode": "E155",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E155",
        "landArea": 10.8996,
        "constructionArea": 10.7143,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-241",
    "firstName": "ZEYNEP",
    "lastName": "ÇELEBİ",
    "fatherName": "OSMAN",
    "identityNumber": "26173932306",
    "landArea": 10.8996,
    "constructionArea": 10.7143,
    "buildingCode": "E155",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E155",
        "landArea": 10.8996,
        "constructionArea": 10.7143,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-242",
    "firstName": "TURAN",
    "lastName": "ERİNCİK",
    "fatherName": "AHMET",
    "identityNumber": "33535678314",
    "landArea": 683.72,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 683.72,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-243",
    "firstName": "YUSUF",
    "lastName": "ERYİĞİT",
    "fatherName": "AHMET",
    "identityNumber": "23588019332",
    "landArea": 175.05,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 175.05,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-244",
    "firstName": "REMZİ",
    "lastName": "COŞKUN",
    "fatherName": "ABDULLAH",
    "identityNumber": "17465216518",
    "landArea": 104.0,
    "constructionArea": 90.0,
    "buildingCode": "E117",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E117",
        "landArea": 104.0,
        "constructionArea": 90.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-245",
    "firstName": "DESTE",
    "lastName": "ŞAHİNBAY",
    "fatherName": "MEHMET",
    "identityNumber": "19595152490",
    "landArea": 115.95,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 115.95,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-246",
    "firstName": "İSMAİL",
    "lastName": "ŞAHİNBAY",
    "fatherName": "İBRAHİM",
    "identityNumber": "19646150710",
    "landArea": 81.85,
    "constructionArea": 236.0,
    "buildingCode": "E113",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E113",
        "landArea": 81.85,
        "constructionArea": 236.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-247",
    "firstName": "EYÜP",
    "lastName": "TURFAN",
    "fatherName": "OSMAN",
    "identityNumber": "31322319396",
    "landArea": 97.76,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 97.76,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-248",
    "firstName": "ŞERAFETTİN",
    "lastName": "TURFAN",
    "fatherName": "OSMAN",
    "identityNumber": "31325319232",
    "landArea": 89.8,
    "constructionArea": 68.0,
    "buildingCode": "E115",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E115",
        "landArea": 89.8,
        "constructionArea": 68.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-249",
    "firstName": "BEKİR",
    "lastName": "DEPECİ",
    "fatherName": "MAHMUT",
    "identityNumber": "43987331514",
    "landArea": 111.97,
    "constructionArea": 123.8,
    "buildingCode": "E118",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E118",
        "landArea": 111.97,
        "constructionArea": 123.8,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-250",
    "firstName": "DUDU",
    "lastName": "KÖSEOĞLU",
    "fatherName": "MAHMUT",
    "identityNumber": "48517188170",
    "landArea": 174.46,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 174.46,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-251",
    "firstName": "OSMAN",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "48706173062",
    "landArea": 12.1789,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 12.1789,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-252",
    "firstName": "MELİSA",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "22415051774",
    "landArea": 2.2835,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 2.2835,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-253",
    "firstName": "SAMİ",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "48709172918",
    "landArea": 12.1789,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 12.1789,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-254",
    "firstName": "SEVGİ",
    "lastName": "ÜLKER",
    "fatherName": "KASIM",
    "identityNumber": "48685173732",
    "landArea": 3.0447,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 3.0447,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-255",
    "firstName": "AYŞE",
    "lastName": "ÜLKER",
    "fatherName": "OSMAN",
    "identityNumber": "48718172626",
    "landArea": 28.4175,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 28.4175,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-256",
    "firstName": "ERTUĞRUL",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "48715172780",
    "landArea": 12.1789,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 12.1789,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-257",
    "firstName": "SULTAN",
    "lastName": "YILMAZ",
    "fatherName": "SALİH",
    "identityNumber": "36379585152",
    "landArea": 12.1789,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 12.1789,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-258",
    "firstName": "HÜLYA",
    "lastName": "KARADEMİR",
    "fatherName": "SALİH",
    "identityNumber": "28558846130",
    "landArea": 12.1789,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 12.1789,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-259",
    "firstName": "BİRCAN",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "47269220978",
    "landArea": 12.1789,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 12.1789,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-260",
    "firstName": "ÖMER RAHMAN",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "40453451882",
    "landArea": 2.2835,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 2.2835,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-261",
    "firstName": "HAMZA",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "34411654132",
    "landArea": 2.2835,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 2.2835,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-262",
    "firstName": "YUSUF TUFAN",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "10994433340",
    "landArea": 2.2835,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 2.2835,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-263",
    "firstName": "NESİBE",
    "lastName": "İSANÇ",
    "fatherName": "EMİN",
    "identityNumber": "50071129476",
    "landArea": 113.67,
    "constructionArea": 81.0,
    "buildingCode": "E114",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E114",
        "landArea": 113.67,
        "constructionArea": 81.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-264",
    "firstName": "HALİL",
    "lastName": "BAL",
    "fatherName": "GALİP",
    "identityNumber": "46384251676",
    "landArea": 0.1,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.1,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-265",
    "firstName": "GÜLÜSTAN",
    "lastName": "KIZILIRMAK",
    "fatherName": "SÜLEYMAN",
    "identityNumber": "41647416878",
    "landArea": 3.8917,
    "constructionArea": 12.3333,
    "buildingCode": "E18",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E18",
        "landArea": 3.8917,
        "constructionArea": 12.3333,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-266",
    "firstName": "NİYAZİ",
    "lastName": "AYDIN",
    "fatherName": "SÜLEYMAN",
    "identityNumber": "48505180360",
    "landArea": 3.8917,
    "constructionArea": 12.3333,
    "buildingCode": "E18",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E18",
        "landArea": 3.8917,
        "constructionArea": 12.3333,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-267",
    "firstName": "ERDAL",
    "lastName": "AYDIN",
    "fatherName": "SÜLEYMAN",
    "identityNumber": "48502180424",
    "landArea": 3.8917,
    "constructionArea": 12.3333,
    "buildingCode": "E18",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E18",
        "landArea": 3.8917,
        "constructionArea": 12.3333,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-268",
    "firstName": "GÜLENDAM",
    "lastName": "YAZICI",
    "fatherName": "SÜLEYMAN",
    "identityNumber": "50074128018",
    "landArea": 3.8917,
    "constructionArea": 12.3333,
    "buildingCode": "E18",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E18",
        "landArea": 3.8917,
        "constructionArea": 12.3333,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-269",
    "firstName": "LÜTFİ",
    "lastName": "AYDIN",
    "fatherName": "SÜLEYMAN",
    "identityNumber": "48481181184",
    "landArea": 3.8917,
    "constructionArea": 12.3333,
    "buildingCode": "E18",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E18",
        "landArea": 3.8917,
        "constructionArea": 12.3333,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-270",
    "firstName": "MUHSİN",
    "lastName": "AYDIN",
    "fatherName": "SÜLEYMAN",
    "identityNumber": "48466181604",
    "landArea": 3.8917,
    "constructionArea": 12.3333,
    "buildingCode": "E18",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E18",
        "landArea": 3.8917,
        "constructionArea": 12.3333,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-271",
    "firstName": "YAŞAR",
    "lastName": "GÜLEZ",
    "fatherName": "BEKİR",
    "identityNumber": "31462749084",
    "landArea": 32.72,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 32.72,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-272",
    "firstName": "HANİFE",
    "lastName": "TÜRKOĞLU",
    "fatherName": "MEMET",
    "identityNumber": "31183757252",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-273",
    "firstName": "GÜLFİRİZ",
    "lastName": "GÜLEZ",
    "fatherName": "MEMET",
    "identityNumber": "31246756284",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-274",
    "firstName": "AHMET TURAN",
    "lastName": "ÇELİK",
    "fatherName": "MEMET",
    "identityNumber": "47479222434",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-275",
    "firstName": "REŞAT",
    "lastName": "ÇELİK",
    "fatherName": "MEMET",
    "identityNumber": "47476222598",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-276",
    "firstName": "FARUK",
    "lastName": "ÇELİK",
    "fatherName": "MEMET",
    "identityNumber": "47464222944",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-277",
    "firstName": "FADİME",
    "lastName": "KAPACAK",
    "fatherName": "MEMET",
    "identityNumber": "47458223162",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-278",
    "firstName": "OSMAN",
    "lastName": "ÇELİK",
    "fatherName": "MEMET",
    "identityNumber": "47449223454",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-279",
    "firstName": "MERAL",
    "lastName": "ŞANLI",
    "fatherName": "MEMET",
    "identityNumber": "47443223672",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-280",
    "firstName": "HASAN",
    "lastName": "ÇELİK",
    "fatherName": "MEMET",
    "identityNumber": "47437223800",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-281",
    "firstName": "HARUN",
    "lastName": "ÇELİK",
    "fatherName": "MEMET",
    "identityNumber": "47434223964",
    "landArea": 0.179,
    "constructionArea": 12.1,
    "buildingCode": "E161",
    "participationNumber": "155194699",
    "interests": [
      {
        "buildingCode": "E161",
        "landArea": 0.179,
        "constructionArea": 12.1,
        "participationNumber": "155194699",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-282",
    "firstName": "OSMAN",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "48706173062",
    "landArea": 0.0504,
    "constructionArea": 5.0893,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0504,
        "constructionArea": 5.0893,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-283",
    "firstName": "MELİSA",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "22415051774",
    "landArea": 0.0094,
    "constructionArea": 0.9542,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0094,
        "constructionArea": 0.9542,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-284",
    "firstName": "SAMİ",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "48709172918",
    "landArea": 0.0504,
    "constructionArea": 5.0893,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0504,
        "constructionArea": 5.0893,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-285",
    "firstName": "SEVGİ",
    "lastName": "ÜLKER",
    "fatherName": "KASIM",
    "identityNumber": "48685173732",
    "landArea": 0.0126,
    "constructionArea": 1.2723,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0126,
        "constructionArea": 1.2723,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-286",
    "firstName": "AYŞE",
    "lastName": "ÜLKER",
    "fatherName": "OSMAN",
    "identityNumber": "48718172626",
    "landArea": 0.1175,
    "constructionArea": 11.875,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.1175,
        "constructionArea": 11.875,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-287",
    "firstName": "ERTUĞRUL",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "48715172780",
    "landArea": 0.0504,
    "constructionArea": 5.0893,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0504,
        "constructionArea": 5.0893,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-288",
    "firstName": "SULTAN",
    "lastName": "YILMAZ",
    "fatherName": "SALİH",
    "identityNumber": "36379585152",
    "landArea": 0.0504,
    "constructionArea": 5.0893,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0504,
        "constructionArea": 5.0893,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-289",
    "firstName": "HÜLYA",
    "lastName": "KARADEMİR",
    "fatherName": "SALİH",
    "identityNumber": "28558846130",
    "landArea": 0.0504,
    "constructionArea": 5.0893,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0504,
        "constructionArea": 5.0893,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-290",
    "firstName": "BİRCAN",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "47269220978",
    "landArea": 0.0504,
    "constructionArea": 5.0893,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0504,
        "constructionArea": 5.0893,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-291",
    "firstName": "ÖMER RAHMAN",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "40453451882",
    "landArea": 0.0094,
    "constructionArea": 0.9542,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0094,
        "constructionArea": 0.9542,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-292",
    "firstName": "HAMZA",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "34411654132",
    "landArea": 0.0094,
    "constructionArea": 0.9542,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0094,
        "constructionArea": 0.9542,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-293",
    "firstName": "YUSUF TUFAN",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "10994433340",
    "landArea": 0.0094,
    "constructionArea": 0.9542,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.0094,
        "constructionArea": 0.9542,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-294",
    "firstName": "ABDULLAH",
    "lastName": "ÜLKER",
    "fatherName": "OSMAN",
    "identityNumber": "48895166760",
    "landArea": 0.47,
    "constructionArea": 47.5,
    "buildingCode": "E158",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E158",
        "landArea": 0.47,
        "constructionArea": 47.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-295",
    "firstName": "ABDULLAH",
    "lastName": "ÜLKER",
    "fatherName": "OSMAN",
    "identityNumber": "48895166760",
    "landArea": 0.47,
    "constructionArea": 62.0,
    "buildingCode": "E159",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E159",
        "landArea": 0.47,
        "constructionArea": 62.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-296",
    "firstName": "OSMAN",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "48706173062",
    "landArea": 0.0504,
    "constructionArea": 6.6429,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0504,
        "constructionArea": 6.6429,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-297",
    "firstName": "MELİSA",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "22415051774",
    "landArea": 0.0094,
    "constructionArea": 1.2455,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0094,
        "constructionArea": 1.2455,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-298",
    "firstName": "SAMİ",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "48709172918",
    "landArea": 0.0504,
    "constructionArea": 6.6429,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0504,
        "constructionArea": 6.6429,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-299",
    "firstName": "SEVGİ",
    "lastName": "ÜLKER",
    "fatherName": "KASIM",
    "identityNumber": "48685173732",
    "landArea": 0.0126,
    "constructionArea": 1.6607,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0126,
        "constructionArea": 1.6607,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-300",
    "firstName": "AYŞE",
    "lastName": "ÜLKER",
    "fatherName": "OSMAN",
    "identityNumber": "48718172626",
    "landArea": 0.1175,
    "constructionArea": 15.5,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.1175,
        "constructionArea": 15.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-301",
    "firstName": "ERTUĞRUL",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "48715172780",
    "landArea": 0.0504,
    "constructionArea": 6.6429,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0504,
        "constructionArea": 6.6429,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-302",
    "firstName": "SULTAN",
    "lastName": "YILMAZ",
    "fatherName": "SALİH",
    "identityNumber": "36379585152",
    "landArea": 0.0504,
    "constructionArea": 6.6429,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0504,
        "constructionArea": 6.6429,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-303",
    "firstName": "HÜLYA",
    "lastName": "KARADEMİR",
    "fatherName": "SALİH",
    "identityNumber": "28558846130",
    "landArea": 0.0504,
    "constructionArea": 6.6429,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0504,
        "constructionArea": 6.6429,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-304",
    "firstName": "BİRCAN",
    "lastName": "ÜLKER",
    "fatherName": "SALİH",
    "identityNumber": "47269220978",
    "landArea": 0.0504,
    "constructionArea": 6.6429,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0504,
        "constructionArea": 6.6429,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-305",
    "firstName": "ÖMER RAHMAN",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "40453451882",
    "landArea": 0.0094,
    "constructionArea": 1.2455,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0094,
        "constructionArea": 1.2455,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-306",
    "firstName": "HAMZA",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "34411654132",
    "landArea": 0.0094,
    "constructionArea": 1.2455,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0094,
        "constructionArea": 1.2455,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-307",
    "firstName": "YUSUF TUFAN",
    "lastName": "ÜLKER",
    "fatherName": "BİROL",
    "identityNumber": "10994433340",
    "landArea": 0.0094,
    "constructionArea": 1.2455,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 0.0094,
        "constructionArea": 1.2455,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-308",
    "firstName": "HASAN",
    "lastName": "GÜLTEPE",
    "fatherName": "PEHLÜL",
    "identityNumber": "53110026446",
    "landArea": 184.72,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 184.72,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-309",
    "firstName": "GÜLLÜ",
    "lastName": "GÜLTEPE",
    "fatherName": "ALİ",
    "identityNumber": "53134025654",
    "landArea": 279.42,
    "constructionArea": 90.0,
    "buildingCode": "E109",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E109",
        "landArea": 279.42,
        "constructionArea": 90.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-310",
    "firstName": "MEHMET",
    "lastName": "ŞANLI",
    "fatherName": "MUSTAFA",
    "identityNumber": "11033428990",
    "landArea": 18.9433,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 18.9433,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-311",
    "firstName": "MURAT",
    "lastName": "ŞANLI",
    "fatherName": "MUSTAFA",
    "identityNumber": "26494878840",
    "landArea": 18.9433,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 18.9433,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-312",
    "firstName": "ESMA",
    "lastName": "EŞİYOK",
    "fatherName": "MUSTAFA",
    "identityNumber": "10949431742",
    "landArea": 18.9433,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 18.9433,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-313",
    "firstName": "ŞEYMA",
    "lastName": "ŞANLI KILIÇ",
    "fatherName": "MUSTAFA",
    "identityNumber": "39868469384",
    "landArea": 18.9433,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 18.9433,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-314",
    "firstName": "GÜLDANE",
    "lastName": "ŞANLI",
    "fatherName": "MUSTAFA",
    "identityNumber": "21782071682",
    "landArea": 18.9433,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 18.9433,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-315",
    "firstName": "FATMA",
    "lastName": "GÜLTEPE",
    "fatherName": "MUSTAFA",
    "identityNumber": "53023029374",
    "landArea": 18.9433,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 18.9433,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-316",
    "firstName": "NUH",
    "lastName": "KARADEMİR",
    "fatherName": "MUSTAFA",
    "identityNumber": "45151292706",
    "landArea": 66.31,
    "constructionArea": 100.0,
    "buildingCode": "E337",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E337",
        "landArea": 66.31,
        "constructionArea": 100.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-317",
    "firstName": "ŞÜKRÜ",
    "lastName": "KARADEMİR",
    "fatherName": "MUSTAFA",
    "identityNumber": "45154292642",
    "landArea": 66.31,
    "constructionArea": 100.0,
    "buildingCode": "E337",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E337",
        "landArea": 66.31,
        "constructionArea": 100.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-318",
    "firstName": "MEHMET",
    "lastName": "KARADEMİR",
    "fatherName": "MUSTAFA",
    "identityNumber": "45160292414",
    "landArea": 66.31,
    "constructionArea": 103.0,
    "buildingCode": "E336",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E336",
        "landArea": 66.31,
        "constructionArea": 103.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-319",
    "firstName": "YUSUF",
    "lastName": "ÇATALÇAM",
    "fatherName": "MUSTAFA",
    "identityNumber": "",
    "landArea": 176.18,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 176.18,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-320",
    "firstName": "MUSTAFA",
    "lastName": "GÜLER",
    "fatherName": "VEYSEL",
    "identityNumber": "20024129808",
    "landArea": 142.09,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 142.09,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-321",
    "firstName": "MAVİŞ",
    "lastName": "HERGÜNER",
    "fatherName": "HACI EYÜP",
    "identityNumber": "21656076362",
    "landArea": 18.1163,
    "constructionArea": 39.375,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 18.1163,
        "constructionArea": 39.375,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-322",
    "firstName": "ŞABAN",
    "lastName": "KARADAĞ",
    "fatherName": "HACI EYYUP",
    "identityNumber": "37111560284",
    "landArea": 18.1163,
    "constructionArea": 39.375,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 18.1163,
        "constructionArea": 39.375,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-323",
    "firstName": "FEYZİ",
    "lastName": "KARADAĞ",
    "fatherName": "HACI EYYUP",
    "identityNumber": "37108560358",
    "landArea": 18.1163,
    "constructionArea": 39.375,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 18.1163,
        "constructionArea": 39.375,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-324",
    "firstName": "KEZİBAN",
    "lastName": "ÇINAR",
    "fatherName": "HACI EYYUP",
    "identityNumber": "38125526440",
    "landArea": 18.1163,
    "constructionArea": 39.375,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 18.1163,
        "constructionArea": 39.375,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-325",
    "firstName": "ARİFE",
    "lastName": "ÇAKIR",
    "fatherName": "HACI EYYÜP",
    "identityNumber": "38539512602",
    "landArea": 18.1163,
    "constructionArea": 39.375,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 18.1163,
        "constructionArea": 39.375,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-326",
    "firstName": "DURAN",
    "lastName": "KARADAĞ",
    "fatherName": "HACI EYYUP",
    "identityNumber": "37078561300",
    "landArea": 18.1163,
    "constructionArea": 39.375,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 18.1163,
        "constructionArea": 39.375,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-327",
    "firstName": "İHSAN",
    "lastName": "KARADAĞ",
    "fatherName": "HACI EYYUP",
    "identityNumber": "37087561018",
    "landArea": 18.1163,
    "constructionArea": 39.375,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 18.1163,
        "constructionArea": 39.375,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-328",
    "firstName": "MUKADDES",
    "lastName": "YILMAZ",
    "fatherName": "HACI ALİ",
    "identityNumber": "37057562038",
    "landArea": 3.6799,
    "constructionArea": 7.875,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 3.6799,
        "constructionArea": 7.875,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-329",
    "firstName": "AYŞEGÜL",
    "lastName": "ÖCAL",
    "fatherName": "HACI ALİ",
    "identityNumber": "37042562548",
    "landArea": 3.6799,
    "constructionArea": 7.875,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 3.6799,
        "constructionArea": 7.875,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-330",
    "firstName": "MUHAMMED",
    "lastName": "KARADAĞ",
    "fatherName": "HACI ALİ",
    "identityNumber": "37003563850",
    "landArea": 3.6799,
    "constructionArea": 7.875,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 3.6799,
        "constructionArea": 7.875,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-331",
    "firstName": "ZEHRA",
    "lastName": "ATILGAN",
    "fatherName": "HACI ALİ",
    "identityNumber": "37030562994",
    "landArea": 3.6799,
    "constructionArea": 7.875,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 3.6799,
        "constructionArea": 7.875,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-332",
    "firstName": "HEDİYE",
    "lastName": "KARADAĞ",
    "fatherName": "OSMAN",
    "identityNumber": "37063561810",
    "landArea": 3.3968,
    "constructionArea": 7.875,
    "buildingCode": "E200",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E200",
        "landArea": 3.3968,
        "constructionArea": 7.875,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-333",
    "firstName": "NİYAZİ",
    "lastName": "ÖZDEMİR",
    "fatherName": "VEYSEL",
    "identityNumber": "25690941242",
    "landArea": 123.58,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 123.58,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-334",
    "firstName": "HİKMET",
    "lastName": "GÜLEÇYÜZ",
    "fatherName": "VEYSEL",
    "identityNumber": "15044294278",
    "landArea": 116.7,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 116.7,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-335",
    "firstName": "BEKİR",
    "lastName": "GÜLEÇYÜZ",
    "fatherName": "VEYSEL",
    "identityNumber": "15092292684",
    "landArea": 116.7,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 116.7,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-336",
    "firstName": "UĞUR",
    "lastName": "GÜLEÇYÜZ",
    "fatherName": "VEYSEL",
    "identityNumber": "15101292360",
    "landArea": 116.7,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 116.7,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-337",
    "firstName": "HÜSNE",
    "lastName": "ADA",
    "fatherName": "HACI İBRAHİM",
    "identityNumber": "12797371096",
    "landArea": 23.3325,
    "constructionArea": 39.5625,
    "buildingCode": "E50_1 , E50_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E50_1 , E50_2",
        "landArea": 23.3325,
        "constructionArea": 39.5625,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-338",
    "firstName": "MEVLÜDE",
    "lastName": "ŞİMŞEK",
    "fatherName": "HACI İBRAHİM",
    "identityNumber": "39208488822",
    "landArea": 23.3325,
    "constructionArea": 39.5625,
    "buildingCode": "E50_1 , E50_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E50_1 , E50_2",
        "landArea": 23.3325,
        "constructionArea": 39.5625,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-339",
    "firstName": "GÜLAY",
    "lastName": "HASDEMİR",
    "fatherName": "HACI İBRAHİM",
    "identityNumber": "18665741176",
    "landArea": 23.3325,
    "constructionArea": 39.5625,
    "buildingCode": "E50_1 , E50_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E50_1 , E50_2",
        "landArea": 23.3325,
        "constructionArea": 39.5625,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-340",
    "firstName": "FİLİZ",
    "lastName": "KAYA",
    "fatherName": "HACI İBRAHİM",
    "identityNumber": "34426650280",
    "landArea": 23.3325,
    "constructionArea": 39.5625,
    "buildingCode": "E50_1 , E50_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E50_1 , E50_2",
        "landArea": 23.3325,
        "constructionArea": 39.5625,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-341",
    "firstName": "MURAT",
    "lastName": "AYDIN",
    "fatherName": "HACI İBRAHİM",
    "identityNumber": "23162025360",
    "landArea": 23.3325,
    "constructionArea": 39.5625,
    "buildingCode": "E50_1 , E50_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E50_1 , E50_2",
        "landArea": 23.3325,
        "constructionArea": 39.5625,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-342",
    "firstName": "YAVUZ",
    "lastName": "AYDIN",
    "fatherName": "HACI İBRAHİM",
    "identityNumber": "23027029892",
    "landArea": 23.3325,
    "constructionArea": 39.5625,
    "buildingCode": "E50_1 , E50_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E50_1 , E50_2",
        "landArea": 23.3325,
        "constructionArea": 39.5625,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-343",
    "firstName": "FATİH",
    "lastName": "AYDIN",
    "fatherName": "HACI İBRAHİM",
    "identityNumber": "22976031550",
    "landArea": 23.3325,
    "constructionArea": 39.5625,
    "buildingCode": "E50_1 , E50_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E50_1 , E50_2",
        "landArea": 23.3325,
        "constructionArea": 39.5625,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-344",
    "firstName": "ZEYNEP",
    "lastName": "AYDIN",
    "fatherName": "ÖMER",
    "identityNumber": "23033029664",
    "landArea": 62.22,
    "constructionArea": 105.5,
    "buildingCode": "E50_1 , E50_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E50_1 , E50_2",
        "landArea": 62.22,
        "constructionArea": 105.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-345",
    "firstName": "ARZU",
    "lastName": "CENGİ",
    "fatherName": "HACI İBRAHİM",
    "identityNumber": "22877034834",
    "landArea": 23.3325,
    "constructionArea": 39.5625,
    "buildingCode": "E50_1 , E50_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E50_1 , E50_2",
        "landArea": 23.3325,
        "constructionArea": 39.5625,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-346",
    "firstName": "MUSTAFA",
    "lastName": "DEMİRKAYA",
    "fatherName": "DAVUT",
    "identityNumber": "32495280452",
    "landArea": 5.5329,
    "constructionArea": 15.4286,
    "buildingCode": "E108",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E108",
        "landArea": 5.5329,
        "constructionArea": 15.4286,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-347",
    "firstName": "ŞENGÜL",
    "lastName": "TOPAL",
    "fatherName": "DAVUT",
    "identityNumber": "32837269022",
    "landArea": 5.5329,
    "constructionArea": 15.4286,
    "buildingCode": "E108",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E108",
        "landArea": 5.5329,
        "constructionArea": 15.4286,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-348",
    "firstName": "AYŞE",
    "lastName": "ULUK",
    "fatherName": "DAVUT",
    "identityNumber": "10578010844",
    "landArea": 5.5329,
    "constructionArea": 15.4286,
    "buildingCode": "E108",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E108",
        "landArea": 5.5329,
        "constructionArea": 15.4286,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-349",
    "firstName": "YAVUZ",
    "lastName": "DEMİRKAYA",
    "fatherName": "DAVUT",
    "identityNumber": "32402283576",
    "landArea": 5.5329,
    "constructionArea": 15.4286,
    "buildingCode": "E108",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E108",
        "landArea": 5.5329,
        "constructionArea": 15.4286,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-350",
    "firstName": "MİNTAZ",
    "lastName": "DEMİRKAYA",
    "fatherName": "DAVUT",
    "identityNumber": "32405283412",
    "landArea": 5.5329,
    "constructionArea": 15.4286,
    "buildingCode": "E108",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E108",
        "landArea": 5.5329,
        "constructionArea": 15.4286,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-351",
    "firstName": "TEKİN",
    "lastName": "DEMİRKAYA",
    "fatherName": "DAVUT",
    "identityNumber": "32426282784",
    "landArea": 5.5329,
    "constructionArea": 15.4286,
    "buildingCode": "E108",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E108",
        "landArea": 5.5329,
        "constructionArea": 15.4286,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-352",
    "firstName": "ADNAN",
    "lastName": "DEMİRKAYA",
    "fatherName": "DAVUT",
    "identityNumber": "32468281318",
    "landArea": 5.5329,
    "constructionArea": 15.4286,
    "buildingCode": "E108",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E108",
        "landArea": 5.5329,
        "constructionArea": 15.4286,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-353",
    "firstName": "GÜLNAZ",
    "lastName": "GÜNEŞ",
    "fatherName": "HASAN",
    "identityNumber": "22619044480",
    "landArea": 11.1975,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 11.1975,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-354",
    "firstName": "DÖNE",
    "lastName": "ALCALI",
    "fatherName": "MEHMET",
    "identityNumber": "17867203116",
    "landArea": 4.1991,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 4.1991,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-355",
    "firstName": "SEVGİ",
    "lastName": "SAVAŞ",
    "fatherName": "MEHMET",
    "identityNumber": "20798102458",
    "landArea": 4.1991,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 4.1991,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-356",
    "firstName": "NECATİ",
    "lastName": "GÜNEŞ",
    "fatherName": "MEHMET",
    "identityNumber": "22616044544",
    "landArea": 4.1991,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 4.1991,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-357",
    "firstName": "SEYFETTİN",
    "lastName": "GÜNEŞ",
    "fatherName": "MEHMET",
    "identityNumber": "22613044608",
    "landArea": 4.1991,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 4.1991,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-358",
    "firstName": "NECMETTİN",
    "lastName": "GÜNEŞ",
    "fatherName": "MEHMET",
    "identityNumber": "22610044762",
    "landArea": 4.1991,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 4.1991,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-359",
    "firstName": "İSHAK",
    "lastName": "GÜNEŞ",
    "fatherName": "MEHMET",
    "identityNumber": "22607044836",
    "landArea": 4.1991,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 4.1991,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-360",
    "firstName": "HÜSEYİN",
    "lastName": "GÜNEŞ",
    "fatherName": "MEHMET",
    "identityNumber": "22604044990",
    "landArea": 4.1991,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 4.1991,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-361",
    "firstName": "IRAZ",
    "lastName": "KOÇAK",
    "fatherName": "MEHMET",
    "identityNumber": "50398116968",
    "landArea": 4.1991,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 4.1991,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-362",
    "firstName": "AYSEL",
    "lastName": "TİTİZ",
    "fatherName": "İBİŞ",
    "identityNumber": "38782512770",
    "landArea": 19.19,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 19.19,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-363",
    "firstName": "ADEM",
    "lastName": "DEVRİŞOĞLU",
    "fatherName": "ALİ",
    "identityNumber": "50830102290",
    "landArea": 4.7975,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 4.7975,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-364",
    "firstName": "GÜL NAZ",
    "lastName": "DEVRİŞOĞLU",
    "fatherName": "ADEM",
    "identityNumber": "10754442322",
    "landArea": 7.1963,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 7.1963,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-365",
    "firstName": "İLAYDA GÜLSEN",
    "lastName": "DURSUN",
    "fatherName": "ADEM",
    "identityNumber": "30106795494",
    "landArea": 7.1963,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 7.1963,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-366",
    "firstName": "SERVET",
    "lastName": "KÖSEOĞLU",
    "fatherName": "İBİŞ",
    "identityNumber": "48478189414",
    "landArea": 19.19,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 19.19,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-367",
    "firstName": "ZELİHA",
    "lastName": "YÜCEKAYA",
    "fatherName": "İBİŞ",
    "identityNumber": "48499188786",
    "landArea": 19.19,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 19.19,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-368",
    "firstName": "GÜLAY",
    "lastName": "YILMAZ",
    "fatherName": "İBİŞ",
    "identityNumber": "48463189924",
    "landArea": 19.19,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 19.19,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-369",
    "firstName": "DÖNDÜ",
    "lastName": "ÇAKIR",
    "fatherName": "İBİŞ",
    "identityNumber": "30011363030",
    "landArea": 19.19,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 19.19,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-370",
    "firstName": "KİRAZ",
    "lastName": "KILIÇ",
    "fatherName": "İBİŞ",
    "identityNumber": "18386183682",
    "landArea": 19.19,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 19.19,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-371",
    "firstName": "GÜLNAZ",
    "lastName": "BARDAK",
    "fatherName": "İBİŞ",
    "identityNumber": "16706241524",
    "landArea": 19.18,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 19.18,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-372",
    "firstName": "DUDU",
    "lastName": "KÖSEOĞLU",
    "fatherName": "MAHMUT",
    "identityNumber": "48517188170",
    "landArea": 51.16,
    "constructionArea": 194.66,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 51.16,
        "constructionArea": 194.66,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-373",
    "firstName": "KİRAZ",
    "lastName": "KILIÇ",
    "fatherName": "İBİŞ",
    "identityNumber": "18386183682",
    "landArea": 12.14,
    "constructionArea": 46.19,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 12.14,
        "constructionArea": 46.19,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-374",
    "firstName": "GÜLNAZ",
    "lastName": "BARDAK",
    "fatherName": "İBİŞ",
    "identityNumber": "16706241524",
    "landArea": 12.14,
    "constructionArea": 46.19,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 12.14,
        "constructionArea": 46.19,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-375",
    "firstName": "DÖNDÜ",
    "lastName": "ÇAKIR",
    "fatherName": "İBİŞ",
    "identityNumber": "30011363030",
    "landArea": 12.14,
    "constructionArea": 46.19,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 12.14,
        "constructionArea": 46.19,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-376",
    "firstName": "AYSEL",
    "lastName": "TİTİZ",
    "fatherName": "İBİŞ",
    "identityNumber": "38782512770",
    "landArea": 12.13,
    "constructionArea": 46.19,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 12.13,
        "constructionArea": 46.19,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-377",
    "firstName": "ZELİHA",
    "lastName": "YÜCEKAYA",
    "fatherName": "İBİŞ",
    "identityNumber": "48499188786",
    "landArea": 12.13,
    "constructionArea": 46.19,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 12.13,
        "constructionArea": 46.19,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-378",
    "firstName": "ADEM",
    "lastName": "DEVRİŞOĞLU",
    "fatherName": "ALİ",
    "identityNumber": "50830102290",
    "landArea": 3.0325,
    "constructionArea": 11.5475,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 3.0325,
        "constructionArea": 11.5475,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-379",
    "firstName": "GÜL NAZ",
    "lastName": "DEVRİŞOĞLU",
    "fatherName": "ADEM",
    "identityNumber": "10754442322",
    "landArea": 4.5488,
    "constructionArea": 17.3212,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 4.5488,
        "constructionArea": 17.3212,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-380",
    "firstName": "İLAYDA GÜLSEN",
    "lastName": "DURSUN",
    "fatherName": "ADEM",
    "identityNumber": "30106795494",
    "landArea": 4.5488,
    "constructionArea": 17.32,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 4.5488,
        "constructionArea": 17.32,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-381",
    "firstName": "SERVET",
    "lastName": "KÖSEOĞLU",
    "fatherName": "İBİŞ",
    "identityNumber": "48478189414",
    "landArea": 12.13,
    "constructionArea": 46.19,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 12.13,
        "constructionArea": 46.19,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-382",
    "firstName": "GÜLAY",
    "lastName": "YILMAZ",
    "fatherName": "İBİŞ",
    "identityNumber": "48463189924",
    "landArea": 12.13,
    "constructionArea": 46.19,
    "buildingCode": "E116",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E116",
        "landArea": 12.13,
        "constructionArea": 46.19,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-383",
    "firstName": "MUSTAFA",
    "lastName": "ÇİFTÇİ",
    "fatherName": "MEMET ALİ",
    "identityNumber": "35581611864",
    "landArea": 24.0,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 24.0,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-384",
    "firstName": "MUSTAFA",
    "lastName": "ÇİFTÇİ",
    "fatherName": "MEMET ALİ",
    "identityNumber": "35581611864",
    "landArea": 84.68,
    "constructionArea": 108.0,
    "buildingCode": "E47",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E47",
        "landArea": 84.68,
        "constructionArea": 108.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-385",
    "firstName": "ARİFE",
    "lastName": "BAL",
    "fatherName": "HASAN",
    "identityNumber": "46291254722",
    "landArea": 11.1525,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 11.1525,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-386",
    "firstName": "GALİP",
    "lastName": "BAL",
    "fatherName": "HÜSAMETTİN",
    "identityNumber": "46288254896",
    "landArea": 11.1525,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 11.1525,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-387",
    "firstName": "ALAADDİN",
    "lastName": "BAL",
    "fatherName": "HÜSAMETTİN",
    "identityNumber": "10823442352",
    "landArea": 11.1525,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 11.1525,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-388",
    "firstName": "FİKRİYE",
    "lastName": "GÜLSEVER",
    "fatherName": "HÜSAMETTİN",
    "identityNumber": "46273255396",
    "landArea": 11.1525,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 11.1525,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-389",
    "firstName": "FATMA",
    "lastName": "KARAGÖZ",
    "fatherName": "HÜSEYİN",
    "identityNumber": "30943766008",
    "landArea": 174.3825,
    "constructionArea": 22.75,
    "buildingCode": "E111",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E111",
        "landArea": 174.3825,
        "constructionArea": 22.75,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-390",
    "firstName": "NAZLI",
    "lastName": "DUMAN",
    "fatherName": "HASAN",
    "identityNumber": "33220690836",
    "landArea": 65.3934,
    "constructionArea": 8.5312,
    "buildingCode": "E111",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E111",
        "landArea": 65.3934,
        "constructionArea": 8.5312,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-391",
    "firstName": "DÖNDÜ",
    "lastName": "KARAGÖZ",
    "fatherName": "HASAN",
    "identityNumber": "18662173352",
    "landArea": 65.3934,
    "constructionArea": 8.5312,
    "buildingCode": "E111",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E111",
        "landArea": 65.3934,
        "constructionArea": 8.5312,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-392",
    "firstName": "ATİLLA",
    "lastName": "KARAGÖZ",
    "fatherName": "HASAN",
    "identityNumber": "30919766810",
    "landArea": 65.3934,
    "constructionArea": 8.5312,
    "buildingCode": "E111",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E111",
        "landArea": 65.3934,
        "constructionArea": 8.5312,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-393",
    "firstName": "MURAT",
    "lastName": "KARAGÖZ",
    "fatherName": "HASAN",
    "identityNumber": "30913767028",
    "landArea": 65.3934,
    "constructionArea": 8.5312,
    "buildingCode": "E111",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E111",
        "landArea": 65.3934,
        "constructionArea": 8.5312,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-394",
    "firstName": "MEHTAP",
    "lastName": "DOĞAN",
    "fatherName": "HASAN",
    "identityNumber": "22079061546",
    "landArea": 65.3934,
    "constructionArea": 8.5312,
    "buildingCode": "E111",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E111",
        "landArea": 65.3934,
        "constructionArea": 8.5312,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-395",
    "firstName": "SALİHA",
    "lastName": "KALAYCI",
    "fatherName": "HASAN",
    "identityNumber": "30886767926",
    "landArea": 65.3934,
    "constructionArea": 8.5312,
    "buildingCode": "E111",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E111",
        "landArea": 65.3934,
        "constructionArea": 8.5312,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-396",
    "firstName": "ÖZLEM",
    "lastName": "İÇELİ",
    "fatherName": "HASAN",
    "identityNumber": "30883768070",
    "landArea": 65.3934,
    "constructionArea": 8.5312,
    "buildingCode": "E111",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E111",
        "landArea": 65.3934,
        "constructionArea": 8.5312,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-397",
    "firstName": "ESMA",
    "lastName": "GÜREL",
    "fatherName": "HASAN",
    "identityNumber": "30859768882",
    "landArea": 65.3934,
    "constructionArea": 8.5312,
    "buildingCode": "E111",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E111",
        "landArea": 65.3934,
        "constructionArea": 8.5312,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-398",
    "firstName": "DUDU",
    "lastName": "CEBECİOĞLU",
    "fatherName": "GALİP",
    "identityNumber": "45154292888",
    "landArea": 0.0125,
    "constructionArea": 21.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0125,
        "constructionArea": 21.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-399",
    "firstName": "HASİBE",
    "lastName": "ÇİFCİ",
    "fatherName": "GALİP",
    "identityNumber": "41503414338",
    "landArea": 0.0125,
    "constructionArea": 21.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0125,
        "constructionArea": 21.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-400",
    "firstName": "SANİYE",
    "lastName": "KARABULUT",
    "fatherName": "GALİP",
    "identityNumber": "46153259308",
    "landArea": 0.0125,
    "constructionArea": 21.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0125,
        "constructionArea": 21.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-401",
    "firstName": "NAZİK",
    "lastName": "ÇAKIR",
    "fatherName": "GALİP",
    "identityNumber": "26155925128",
    "landArea": 0.0125,
    "constructionArea": 21.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0125,
        "constructionArea": 21.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-402",
    "firstName": "HAYRETTİN",
    "lastName": "BAL",
    "fatherName": "GALİP",
    "identityNumber": "46378251804",
    "landArea": 0.0125,
    "constructionArea": 21.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0125,
        "constructionArea": 21.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-403",
    "firstName": "ZEYNEL",
    "lastName": "BAL",
    "fatherName": "GALİP",
    "identityNumber": "46381251730",
    "landArea": 0.0125,
    "constructionArea": 21.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0125,
        "constructionArea": 21.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-404",
    "firstName": "HALİL",
    "lastName": "BAL",
    "fatherName": "GALİP",
    "identityNumber": "46384251676",
    "landArea": 0.0125,
    "constructionArea": 21.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0125,
        "constructionArea": 21.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-405",
    "firstName": "FİKRİYE",
    "lastName": "GÜLSEVER",
    "fatherName": "HÜSAMETTİN",
    "identityNumber": "46273255396",
    "landArea": 0.0042,
    "constructionArea": 7.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0042,
        "constructionArea": 7.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-406",
    "firstName": "ALAADDİN",
    "lastName": "BAL",
    "fatherName": "HÜSAMETTİN",
    "identityNumber": "10823442352",
    "landArea": 0.0042,
    "constructionArea": 7.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0042,
        "constructionArea": 7.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-407",
    "firstName": "GALİP",
    "lastName": "BAL",
    "fatherName": "HÜSAMETTİN",
    "identityNumber": "46288254896",
    "landArea": 0.0042,
    "constructionArea": 7.0,
    "buildingCode": "E338",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E338",
        "landArea": 0.0042,
        "constructionArea": 7.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-408",
    "firstName": "EMİNE",
    "lastName": "AYDIN",
    "fatherName": "AHMET YAŞAR",
    "identityNumber": "32095725902",
    "landArea": 334.1914,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 334.1914,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-409",
    "firstName": "SELMA",
    "lastName": "AKTAŞ",
    "fatherName": "AHMET YAŞAR",
    "identityNumber": "28757405008",
    "landArea": 334.1914,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 334.1914,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-410",
    "firstName": "KENAN",
    "lastName": "ÖZSEVİM",
    "fatherName": "ÖMER",
    "identityNumber": "10383172140",
    "landArea": 111.3971,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 111.3971,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-411",
    "firstName": "İLGEN",
    "lastName": "ÖZSEVİM",
    "fatherName": "ÖMER",
    "identityNumber": "64879354770",
    "landArea": 111.3971,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 111.3971,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-412",
    "firstName": "NERGİS",
    "lastName": "TURAN",
    "fatherName": "ÖMER",
    "identityNumber": "20279842330",
    "landArea": 111.3971,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 111.3971,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-413",
    "firstName": "BURCU",
    "lastName": "MOROĞLU",
    "fatherName": "REFİK",
    "identityNumber": "13139915664",
    "landArea": 111.3971,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 111.3971,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-414",
    "firstName": "ZEKİYE",
    "lastName": "MOROĞLU",
    "fatherName": "REFİK",
    "identityNumber": "33848229234",
    "landArea": 111.3971,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 111.3971,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-415",
    "firstName": "TUĞBA",
    "lastName": "KANGAL YILDIRIM",
    "fatherName": "REFİK",
    "identityNumber": "33686234612",
    "landArea": 111.3971,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 111.3971,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-416",
    "firstName": "CENGİZ",
    "lastName": "ÖZSEVİM",
    "fatherName": "İSMET",
    "identityNumber": "27478879686",
    "landArea": 111.3971,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 111.3971,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-417",
    "firstName": "İRFAN",
    "lastName": "ÖZSEVİM",
    "fatherName": "İSMET",
    "identityNumber": "27475879740",
    "landArea": 111.3971,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 111.3971,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-418",
    "firstName": "AHMET HALUK",
    "lastName": "ÖZSEVİM",
    "fatherName": "İSMET",
    "identityNumber": "27466880090",
    "landArea": 111.3971,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 111.3971,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-419",
    "firstName": "MÜMİNE",
    "lastName": "AĞKAŞ",
    "fatherName": "SEBAHATTİN",
    "identityNumber": "30715771674",
    "landArea": 66.8383,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 66.8383,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-420",
    "firstName": "ALİ",
    "lastName": "ÖZER",
    "fatherName": "SEBAHATTİN",
    "identityNumber": "30607776084",
    "landArea": 66.8383,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 66.8383,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-421",
    "firstName": "ÜMRAN",
    "lastName": "SOYAL",
    "fatherName": "SEBAHATTİN",
    "identityNumber": "42721372288",
    "landArea": 66.8383,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 66.8383,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-422",
    "firstName": "KÜBRA",
    "lastName": "ORBEYİ",
    "fatherName": "SEBAHATTİN",
    "identityNumber": "42490379266",
    "landArea": 66.8383,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 66.8383,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-423",
    "firstName": "MÜBERRA",
    "lastName": "EVCİ",
    "fatherName": "SEBAHATTİN",
    "identityNumber": "52885032980",
    "landArea": 66.8383,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 66.8383,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-424",
    "firstName": "NURHAN",
    "lastName": "ÖZSEVİM",
    "fatherName": "AYHAN",
    "identityNumber": "27445880738",
    "landArea": 83.5479,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 83.5479,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-425",
    "firstName": "GAMZE",
    "lastName": "BAYTEMÜR",
    "fatherName": "CEMİL",
    "identityNumber": "27418881694",
    "landArea": 125.3218,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 125.3218,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-426",
    "firstName": "TANER",
    "lastName": "ÖZSEVİM",
    "fatherName": "CEMİL",
    "identityNumber": "27430881238",
    "landArea": 125.3218,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 125.3218,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-427",
    "firstName": "SİDAŞ EMLAK OTOMOTİV NAKLİYE İNŞAAT TAAHHÜT PETROL ÜRÜNLERİ TURİZM REKLAM ORGANİZASYON TEKSTİL DAYANIKLI TÜKETİM MALLARI TARIM HAYVANCILIK MADENCİLİK GIDA TEMİZLİK SAĞLIK İMALAT İTHALAT İHRACAT TİCARET VE SANAYİ ANONİM ŞİRKETİ",
    "lastName": "",
    "fatherName": "7700010777",
    "identityNumber": "",
    "landArea": 122.12,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 122.12,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-428",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 569.87,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 569.87,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-429",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 93.21,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 93.21,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-430",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 227.35,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 227.35,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-431",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 59.47,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 59.47,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-432",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 41.93,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 41.93,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-433",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 166.14,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 166.14,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-434",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 609.02,
    "constructionArea": 0.0,
    "buildingCode": "A6871",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6871",
        "landArea": 609.02,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-435",
    "firstName": "GÜLER",
    "lastName": "KANAK",
    "fatherName": "ADİL",
    "identityNumber": "39541479518",
    "landArea": 11.722,
    "constructionArea": 9.1803,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 11.722,
        "constructionArea": 9.1803,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-436",
    "firstName": "GÜLER",
    "lastName": "KANAK",
    "fatherName": "ADİL",
    "identityNumber": "39541479518",
    "landArea": 10.623,
    "constructionArea": 8.3197,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 10.623,
        "constructionArea": 8.3197,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-437",
    "firstName": "HÜSAMETTİN",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "17708208430",
    "landArea": 11.722,
    "constructionArea": 9.1803,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 11.722,
        "constructionArea": 9.1803,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-438",
    "firstName": "HÜSAMETTİN",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "17708208430",
    "landArea": 10.623,
    "constructionArea": 8.3197,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 10.623,
        "constructionArea": 8.3197,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-439",
    "firstName": "SADETTİN",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "17705208594",
    "landArea": 11.722,
    "constructionArea": 9.1803,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 11.722,
        "constructionArea": 9.1803,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-440",
    "firstName": "SADETTİN",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "17705208594",
    "landArea": 10.623,
    "constructionArea": 8.3197,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 10.623,
        "constructionArea": 8.3197,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-441",
    "firstName": "TURAN",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "32980698410",
    "landArea": 10.623,
    "constructionArea": 8.3197,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 10.623,
        "constructionArea": 8.3197,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-442",
    "firstName": "TURAN",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "32980698410",
    "landArea": 11.722,
    "constructionArea": 9.1803,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 11.722,
        "constructionArea": 9.1803,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-443",
    "firstName": "TÜLAY",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "17702208658",
    "landArea": 35.1659,
    "constructionArea": 27.541,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 35.1659,
        "constructionArea": 27.541,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-444",
    "firstName": "TÜLAY",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "17702208658",
    "landArea": 31.8691,
    "constructionArea": 24.959,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 31.8691,
        "constructionArea": 24.959,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-445",
    "firstName": "ÜNAL",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "32968698876",
    "landArea": 11.722,
    "constructionArea": 9.1803,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 11.722,
        "constructionArea": 9.1803,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-446",
    "firstName": "ÜNAL",
    "lastName": "KARATEPE",
    "fatherName": "ADİL",
    "identityNumber": "32968698876",
    "landArea": 10.623,
    "constructionArea": 8.3197,
    "buildingCode": "E363",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E363",
        "landArea": 10.623,
        "constructionArea": 8.3197,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-447",
    "firstName": "AHMET",
    "lastName": "DOĞAN",
    "fatherName": "DURAN",
    "identityNumber": "44794311430",
    "landArea": 130.4569,
    "constructionArea": 44.44,
    "buildingCode": "E380",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E380",
        "landArea": 130.4569,
        "constructionArea": 44.44,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-448",
    "firstName": "SEDAT",
    "lastName": "DOĞAN",
    "fatherName": "DURAN",
    "identityNumber": "44758312688",
    "landArea": 130.4569,
    "constructionArea": 44.44,
    "buildingCode": "E380",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E380",
        "landArea": 130.4569,
        "constructionArea": 44.44,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-449",
    "firstName": "SERAP",
    "lastName": "YILMAZ",
    "fatherName": "DURAN",
    "identityNumber": "18230571580",
    "landArea": 130.4569,
    "constructionArea": 44.44,
    "buildingCode": "E380",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E380",
        "landArea": 130.4569,
        "constructionArea": 44.44,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-450",
    "firstName": "SERDAR",
    "lastName": "DOĞAN",
    "fatherName": "DURAN",
    "identityNumber": "44785311722",
    "landArea": 130.4569,
    "constructionArea": 44.44,
    "buildingCode": "E380",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E380",
        "landArea": 130.4569,
        "constructionArea": 44.44,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-451",
    "firstName": "TEMAM",
    "lastName": "DOĞAN",
    "fatherName": "VELİ",
    "identityNumber": "44797311376",
    "landArea": 173.9425,
    "constructionArea": 59.25,
    "buildingCode": "E380",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E380",
        "landArea": 173.9425,
        "constructionArea": 59.25,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-452",
    "firstName": "FATİH",
    "lastName": "ARSLAN",
    "fatherName": "İLYAS",
    "identityNumber": "47722207270",
    "landArea": 84.8775,
    "constructionArea": 7.25,
    "buildingCode": "E379",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E379",
        "landArea": 84.8775,
        "constructionArea": 7.25,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-453",
    "firstName": "HACER",
    "lastName": "AYDIN",
    "fatherName": "İLYAS",
    "identityNumber": "22940032798",
    "landArea": 84.8775,
    "constructionArea": 7.25,
    "buildingCode": "E379",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E379",
        "landArea": 84.8775,
        "constructionArea": 7.25,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-454",
    "firstName": "KÖLPERİ",
    "lastName": "ARSLAN",
    "fatherName": "KAZİM",
    "identityNumber": "47809204352",
    "landArea": 169.755,
    "constructionArea": 14.5,
    "buildingCode": "E379",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E379",
        "landArea": 169.755,
        "constructionArea": 14.5,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-455",
    "firstName": "LEYLA",
    "lastName": "ÖZDEMİR",
    "fatherName": "İLYAS",
    "identityNumber": "34087660734",
    "landArea": 84.8775,
    "constructionArea": 7.25,
    "buildingCode": "E379",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E379",
        "landArea": 84.8775,
        "constructionArea": 7.25,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-456",
    "firstName": "MESUT",
    "lastName": "ARSLAN",
    "fatherName": "İLYAS",
    "identityNumber": "47773205522",
    "landArea": 84.8775,
    "constructionArea": 7.25,
    "buildingCode": "E379",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E379",
        "landArea": 84.8775,
        "constructionArea": 7.25,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-457",
    "firstName": "REYHAN",
    "lastName": "KARACA",
    "fatherName": "İLYAS",
    "identityNumber": "47746206488",
    "landArea": 84.8775,
    "constructionArea": 7.25,
    "buildingCode": "E379",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E379",
        "landArea": 84.8775,
        "constructionArea": 7.25,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-458",
    "firstName": "ŞULE",
    "lastName": "GÜLEZ",
    "fatherName": "İLYAS",
    "identityNumber": "47695208168",
    "landArea": 84.8775,
    "constructionArea": 7.25,
    "buildingCode": "E379",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E379",
        "landArea": 84.8775,
        "constructionArea": 7.25,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-459",
    "firstName": "AYSEL",
    "lastName": "GEDİK",
    "fatherName": "ALİ",
    "identityNumber": "44227322422",
    "landArea": 31.395,
    "constructionArea": 0.0,
    "buildingCode": "A6846",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "A6846",
        "landArea": 31.395,
        "constructionArea": 0.0,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-460",
    "firstName": "ÇETİN",
    "lastName": "GEDİK",
    "fatherName": "ŞÜKRÜ",
    "identityNumber": "44212322932",
    "landArea": 26.1625,
    "constructionArea": 0.0,
    "buildingCode": "A6846",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "A6846",
        "landArea": 26.1625,
        "constructionArea": 0.0,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-461",
    "firstName": "DİLEK",
    "lastName": "GEMÜK",
    "fatherName": "ŞÜKRÜ",
    "identityNumber": "28033863294",
    "landArea": 26.1625,
    "constructionArea": 0.0,
    "buildingCode": "A6846",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "A6846",
        "landArea": 26.1625,
        "constructionArea": 0.0,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-462",
    "firstName": "TAHSİN",
    "lastName": "BÜYÜKPINAR",
    "fatherName": "HASAN",
    "identityNumber": "19127161198",
    "landArea": 40.81,
    "constructionArea": 132.5,
    "buildingCode": "E374",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E374",
        "landArea": 40.81,
        "constructionArea": 132.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-463",
    "firstName": "TEKİN",
    "lastName": "BÜYÜKPINAR",
    "fatherName": "HASAN",
    "identityNumber": "19130161024",
    "landArea": 40.81,
    "constructionArea": 132.5,
    "buildingCode": "E374",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E374",
        "landArea": 40.81,
        "constructionArea": 132.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-464",
    "firstName": "TURAN",
    "lastName": "SAĞIR",
    "fatherName": "İSMAİL",
    "identityNumber": "39256489512",
    "landArea": 162.01,
    "constructionArea": 56.0,
    "buildingCode": "E383",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E383",
        "landArea": 162.01,
        "constructionArea": 56.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-465",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "2",
    "landArea": 74.95,
    "constructionArea": 0.0,
    "buildingCode": "A6846",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6846",
        "landArea": 74.95,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-466",
    "firstName": "RÜSTEM",
    "lastName": "KARA",
    "fatherName": "İBRAHİM",
    "identityNumber": "47458215242",
    "landArea": 41.86,
    "constructionArea": 36.4738,
    "buildingCode": "E361",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E361",
        "landArea": 41.86,
        "constructionArea": 36.4738,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-467",
    "firstName": "RÜSTEM",
    "lastName": "KARA",
    "fatherName": "İBRAHİM",
    "identityNumber": "47458215242",
    "landArea": 56.84,
    "constructionArea": 49.5262,
    "buildingCode": "E361",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E361",
        "landArea": 56.84,
        "constructionArea": 49.5262,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-468",
    "firstName": "HİLAL",
    "lastName": "KARA",
    "fatherName": "ABDULKERİM",
    "identityNumber": "46153259230",
    "landArea": 41.86,
    "constructionArea": 36.4738,
    "buildingCode": "E361",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E361",
        "landArea": 41.86,
        "constructionArea": 36.4738,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-469",
    "firstName": "HİLAL",
    "lastName": "KARA",
    "fatherName": "ABDULKERİM",
    "identityNumber": "46153259230",
    "landArea": 56.84,
    "constructionArea": 49.5262,
    "buildingCode": "E361",
    "participationNumber": "5",
    "interests": [
      {
        "buildingCode": "E361",
        "landArea": 56.84,
        "constructionArea": 49.5262,
        "participationNumber": "5",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-470",
    "firstName": "ORHAN",
    "lastName": "KANDEMİR",
    "fatherName": "VEYSEL",
    "identityNumber": "26245920910",
    "landArea": 76.2,
    "constructionArea": 0.0,
    "buildingCode": "A6846",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6846",
        "landArea": 76.2,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-471",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 538.97,
    "constructionArea": 0.0,
    "buildingCode": "A6846",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6846",
        "landArea": 538.97,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-472",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 244.27,
    "constructionArea": 0.0,
    "buildingCode": "A6846",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6846",
        "landArea": 244.27,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-473",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 17.93,
    "constructionArea": 0.0,
    "buildingCode": "A6846",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6846",
        "landArea": 17.93,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-474",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 44.6,
    "constructionArea": 0.0,
    "buildingCode": "A6846",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6846",
        "landArea": 44.6,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-475",
    "firstName": "HASAN",
    "lastName": "ŞİMŞEK",
    "fatherName": "ZEYNEL",
    "identityNumber": "20846655028",
    "landArea": 22.7367,
    "constructionArea": 22.0,
    "buildingCode": "E381",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E381",
        "landArea": 22.7367,
        "constructionArea": 22.0,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-476",
    "firstName": "HANIM",
    "lastName": "GÜRSOY",
    "fatherName": "ZEYNEL",
    "identityNumber": "27770424294",
    "landArea": 22.7367,
    "constructionArea": 22.0,
    "buildingCode": "E381",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E381",
        "landArea": 22.7367,
        "constructionArea": 22.0,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-477",
    "firstName": "ASİYE",
    "lastName": "GÜRSOY",
    "fatherName": "ZEYNEL",
    "identityNumber": "27788423630",
    "landArea": 22.7367,
    "constructionArea": 22.0,
    "buildingCode": "E381",
    "participationNumber": "6",
    "interests": [
      {
        "buildingCode": "E381",
        "landArea": 22.7367,
        "constructionArea": 22.0,
        "participationNumber": "6",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6846",
        "parcel": "1",
        "totalArea": 3143.43
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-478",
    "firstName": "ABDURRAHMAN",
    "lastName": "ŞEN",
    "fatherName": "ALİ",
    "identityNumber": "33371251016",
    "landArea": 12.57,
    "constructionArea": 180.0,
    "buildingCode": "E319",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E319",
        "landArea": 12.57,
        "constructionArea": 180.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-479",
    "firstName": "İSMİHAN",
    "lastName": "YAPRAKDAL",
    "fatherName": "VELİ",
    "identityNumber": "",
    "landArea": 81.63,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 81.63,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-480",
    "firstName": "SIDDIK",
    "lastName": "YILMAZ",
    "fatherName": "ABDULKADİR",
    "identityNumber": "",
    "landArea": 187.68,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 187.68,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-481",
    "firstName": "İBRAHİM",
    "lastName": "BALICA",
    "fatherName": "NEŞET",
    "identityNumber": "47317218902",
    "landArea": 10.46,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 10.46,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-482",
    "firstName": "SONGÜL",
    "lastName": "ÖZDEMİR",
    "fatherName": "CELAL",
    "identityNumber": "59881367412",
    "landArea": 16.75,
    "constructionArea": 18.0,
    "buildingCode": "E320",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E320",
        "landArea": 16.75,
        "constructionArea": 18.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-483",
    "firstName": "NURGÜL",
    "lastName": "GÜNDOĞDU",
    "fatherName": "CELAL",
    "identityNumber": "11528411148",
    "landArea": 16.74,
    "constructionArea": 18.0,
    "buildingCode": "E320",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E320",
        "landArea": 16.74,
        "constructionArea": 18.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-484",
    "firstName": "YURTGÜL",
    "lastName": "IŞIKLAR",
    "fatherName": "CELAL",
    "identityNumber": "36808568688",
    "landArea": 16.75,
    "constructionArea": 18.0,
    "buildingCode": "E320",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E320",
        "landArea": 16.75,
        "constructionArea": 18.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-485",
    "firstName": "DİLEK",
    "lastName": "CERAN ALA",
    "fatherName": "CELAL",
    "identityNumber": "31906735352",
    "landArea": 16.75,
    "constructionArea": 18.0,
    "buildingCode": "E320",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E320",
        "landArea": 16.75,
        "constructionArea": 18.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-486",
    "firstName": "AYSUN",
    "lastName": "ERAT",
    "fatherName": "CELAL",
    "identityNumber": "18044197228",
    "landArea": 16.74,
    "constructionArea": 18.0,
    "buildingCode": "E320",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E320",
        "landArea": 16.74,
        "constructionArea": 18.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-487",
    "firstName": "SÜLEYMAN",
    "lastName": "TEBER",
    "fatherName": "ALİ",
    "identityNumber": "65083017550",
    "landArea": 167.46,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 167.46,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-488",
    "firstName": "DÖNDÜ",
    "lastName": "KARAGÜLLE",
    "fatherName": "İZZET",
    "identityNumber": "22787604028",
    "landArea": 37.1686,
    "constructionArea": 32.7642,
    "buildingCode": "E288",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E288",
        "landArea": 37.1686,
        "constructionArea": 32.7642,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-489",
    "firstName": "YUSUF",
    "lastName": "KARAGÜLLE",
    "fatherName": "MUSTAFA",
    "identityNumber": "41284421488",
    "landArea": 26.7036,
    "constructionArea": 23.5393,
    "buildingCode": "E288",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E288",
        "landArea": 26.7036,
        "constructionArea": 23.5393,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-490",
    "firstName": "YASEMİN",
    "lastName": "ÇETİN",
    "fatherName": "MUSTAFA",
    "identityNumber": "11189425652",
    "landArea": 26.7036,
    "constructionArea": 23.5393,
    "buildingCode": "E288",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E288",
        "landArea": 26.7036,
        "constructionArea": 23.5393,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-491",
    "firstName": "HASAN",
    "lastName": "KARAGÜLLE",
    "fatherName": "MUSTAFA",
    "identityNumber": "41266422052",
    "landArea": 26.7036,
    "constructionArea": 23.5393,
    "buildingCode": "E288",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E288",
        "landArea": 26.7036,
        "constructionArea": 23.5393,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-492",
    "firstName": "VASFI",
    "lastName": "KARAGÜLLE",
    "fatherName": "MUSTAFA",
    "identityNumber": "41302420882",
    "landArea": 26.7036,
    "constructionArea": 23.5393,
    "buildingCode": "E288",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E288",
        "landArea": 26.7036,
        "constructionArea": 23.5393,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-493",
    "firstName": "YUNUS",
    "lastName": "KARAGÜLLE",
    "fatherName": "MUSTAFA",
    "identityNumber": "41296421032",
    "landArea": 26.7036,
    "constructionArea": 23.5393,
    "buildingCode": "E288",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E288",
        "landArea": 26.7036,
        "constructionArea": 23.5393,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-494",
    "firstName": "LEYLA",
    "lastName": "KARAGÜLLE",
    "fatherName": "MUSTAFA",
    "identityNumber": "41293421196",
    "landArea": 26.7036,
    "constructionArea": 23.5393,
    "buildingCode": "E288",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E288",
        "landArea": 26.7036,
        "constructionArea": 23.5393,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-495",
    "firstName": "ÇETİN",
    "lastName": "BÜBER",
    "fatherName": "ŞERİF",
    "identityNumber": "",
    "landArea": 81.63,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 81.63,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-496",
    "firstName": "PERİHAN",
    "lastName": "ALPAY",
    "fatherName": "ABDULVAHAP RÜŞTÜ",
    "identityNumber": "15008304180",
    "landArea": 81.63,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 81.63,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-497",
    "firstName": "HATİCE",
    "lastName": "TOKLUCU",
    "fatherName": "AZİZ",
    "identityNumber": "49600711312",
    "landArea": 81.63,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 81.63,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-498",
    "firstName": "NERİMAN",
    "lastName": "YALÇIN",
    "fatherName": "AHMET",
    "identityNumber": "53110594334",
    "landArea": 81.64,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 81.64,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-499",
    "firstName": "NEVZAT",
    "lastName": "ÜNER",
    "fatherName": "NACİ",
    "identityNumber": "35158624396",
    "landArea": 61.23,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 61.23,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-500",
    "firstName": "DÜRİYE",
    "lastName": "ÜNER",
    "fatherName": "SELİM",
    "identityNumber": "35161624222",
    "landArea": 20.41,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 20.41,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-501",
    "firstName": "KAYA",
    "lastName": "ÇİFTÇİ",
    "fatherName": "MUSA",
    "identityNumber": "35743606486",
    "landArea": 83.73,
    "constructionArea": 101.0,
    "buildingCode": "E924",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E924",
        "landArea": 83.73,
        "constructionArea": 101.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-502",
    "firstName": "SERDAL",
    "lastName": "GÖRKEM",
    "fatherName": "KERİM",
    "identityNumber": "68509077350",
    "landArea": 310.63,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 310.63,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-503",
    "firstName": "MEHMET",
    "lastName": "ÖZBUDAK",
    "fatherName": "İSMAİL",
    "identityNumber": "19484156110",
    "landArea": 0.69,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 0.69,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-504",
    "firstName": "SIDKI",
    "lastName": "BOYRAZ",
    "fatherName": "KADİR",
    "identityNumber": "38024095900",
    "landArea": 29.3,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 29.3,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-505",
    "firstName": "KEMAL",
    "lastName": "CERAN",
    "fatherName": "HASAN",
    "identityNumber": "27788437354",
    "landArea": 61.1,
    "constructionArea": 49.0,
    "buildingCode": "E320_1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E320_1",
        "landArea": 61.1,
        "constructionArea": 49.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-506",
    "firstName": "CEMİLE",
    "lastName": "CERAN",
    "fatherName": "AHMET",
    "identityNumber": "18095195570",
    "landArea": 61.1,
    "constructionArea": 80.0,
    "buildingCode": "E320_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E320_2",
        "landArea": 61.1,
        "constructionArea": 80.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-507",
    "firstName": "MUSA",
    "lastName": "SARITAŞ",
    "fatherName": "HALİL İBRAHİM",
    "identityNumber": "33710055374",
    "landArea": 213.14,
    "constructionArea": 427.0,
    "buildingCode": "E331",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E331",
        "landArea": 213.14,
        "constructionArea": 427.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-508",
    "firstName": "FATMA",
    "lastName": "SOBAY",
    "fatherName": "FEVZİ",
    "identityNumber": "21563078046",
    "landArea": 14.025,
    "constructionArea": 33.6667,
    "buildingCode": "E333",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E333",
        "landArea": 14.025,
        "constructionArea": 33.6667,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-509",
    "firstName": "ŞEMSETTİN",
    "lastName": "KELEŞ",
    "fatherName": "FEVZİ",
    "identityNumber": "40330453428",
    "landArea": 14.025,
    "constructionArea": 33.6667,
    "buildingCode": "E333",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E333",
        "landArea": 14.025,
        "constructionArea": 33.6667,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-510",
    "firstName": "İBRAHİM",
    "lastName": "KELEŞ",
    "fatherName": "FEVZİ",
    "identityNumber": "40318453884",
    "landArea": 14.025,
    "constructionArea": 33.6667,
    "buildingCode": "E333",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E333",
        "landArea": 14.025,
        "constructionArea": 33.6667,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-511",
    "firstName": "DAVUT",
    "lastName": "KELEŞ",
    "fatherName": "FEVZİ",
    "identityNumber": "40315453948",
    "landArea": 14.025,
    "constructionArea": 33.6667,
    "buildingCode": "E333",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E333",
        "landArea": 14.025,
        "constructionArea": 33.6667,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-512",
    "firstName": "HACER",
    "lastName": "GÜL",
    "fatherName": "FEVZİ",
    "identityNumber": "40246456292",
    "landArea": 14.025,
    "constructionArea": 33.6667,
    "buildingCode": "E333",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E333",
        "landArea": 14.025,
        "constructionArea": 33.6667,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-513",
    "firstName": "CEREN",
    "lastName": "KELEŞ",
    "fatherName": "RAMAZAN",
    "identityNumber": "10151460806",
    "landArea": 7.0125,
    "constructionArea": 16.8333,
    "buildingCode": "E333",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E333",
        "landArea": 7.0125,
        "constructionArea": 16.8333,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-514",
    "firstName": "FEVZİ YAĞIZ",
    "lastName": "KELEŞ",
    "fatherName": "RAMAZAN",
    "identityNumber": "11069433210",
    "landArea": 7.0125,
    "constructionArea": 16.8333,
    "buildingCode": "E333",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "E333",
        "landArea": 7.0125,
        "constructionArea": 16.8333,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-515",
    "firstName": "YAĞMUR",
    "lastName": "UÇAR",
    "fatherName": "DURAN",
    "identityNumber": "51109096708",
    "landArea": 6.2336,
    "constructionArea": 9.1071,
    "buildingCode": "E329",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E329",
        "landArea": 6.2336,
        "constructionArea": 9.1071,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-516",
    "firstName": "BUSE",
    "lastName": "UÇAR",
    "fatherName": "DURAN",
    "identityNumber": "50761108378",
    "landArea": 6.2336,
    "constructionArea": 9.1071,
    "buildingCode": "E329",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E329",
        "landArea": 6.2336,
        "constructionArea": 9.1071,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-517",
    "firstName": "SANİYE",
    "lastName": "UÇAR",
    "fatherName": "ADİL",
    "identityNumber": "14237331172",
    "landArea": 45.7129,
    "constructionArea": 66.7857,
    "buildingCode": "E329",
    "participationNumber": "3",
    "interests": [
      {
        "buildingCode": "E329",
        "landArea": 45.7129,
        "constructionArea": 66.7857,
        "participationNumber": "3",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-518",
    "firstName": "VAHİDE",
    "lastName": "YILMAZ",
    "fatherName": "İSMAİL",
    "identityNumber": "45289286936",
    "landArea": 2.0925,
    "constructionArea": 17.5,
    "buildingCode": "E322",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E322",
        "landArea": 2.0925,
        "constructionArea": 17.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-519",
    "firstName": "MURAT",
    "lastName": "YILMAZ",
    "fatherName": "ALİ",
    "identityNumber": "45286287080",
    "landArea": 1.0462,
    "constructionArea": 8.75,
    "buildingCode": "E322",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E322",
        "landArea": 1.0462,
        "constructionArea": 8.75,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-520",
    "firstName": "SEFA",
    "lastName": "YILMAZ",
    "fatherName": "ALİ",
    "identityNumber": "45283287144",
    "landArea": 1.0462,
    "constructionArea": 8.75,
    "buildingCode": "E322",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E322",
        "landArea": 1.0462,
        "constructionArea": 8.75,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-521",
    "firstName": "FADİME",
    "lastName": "KÖREKE",
    "fatherName": "ALİ",
    "identityNumber": "39502479380",
    "landArea": 1.0462,
    "constructionArea": 8.75,
    "buildingCode": "E322",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E322",
        "landArea": 1.0462,
        "constructionArea": 8.75,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-522",
    "firstName": "HATİCE",
    "lastName": "YILMAZ",
    "fatherName": "ALİ",
    "identityNumber": "28625409152",
    "landArea": 1.0462,
    "constructionArea": 8.75,
    "buildingCode": "E322",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E322",
        "landArea": 1.0462,
        "constructionArea": 8.75,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-523",
    "firstName": "ZELİHA",
    "lastName": "YILMAZ",
    "fatherName": "ALİ",
    "identityNumber": "45280287208",
    "landArea": 1.0462,
    "constructionArea": 8.75,
    "buildingCode": "E322",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E322",
        "landArea": 1.0462,
        "constructionArea": 8.75,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-524",
    "firstName": "YETER",
    "lastName": "UĞUR",
    "fatherName": "ALİ",
    "identityNumber": "70114026326",
    "landArea": 1.0462,
    "constructionArea": 8.75,
    "buildingCode": "E322",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E322",
        "landArea": 1.0462,
        "constructionArea": 8.75,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-525",
    "firstName": "MUHAMMED",
    "lastName": "DENİZ",
    "fatherName": "NAZIM",
    "identityNumber": "46027262908",
    "landArea": 24.5467,
    "constructionArea": 22.205,
    "buildingCode": "E328",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E328",
        "landArea": 24.5467,
        "constructionArea": 22.205,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-526",
    "firstName": "MUHAMMED",
    "lastName": "DENİZ",
    "fatherName": "NAZIM",
    "identityNumber": "46027262908",
    "landArea": 24.5467,
    "constructionArea": 26.2423,
    "buildingCode": "E364",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E364",
        "landArea": 24.5467,
        "constructionArea": 26.2423,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-527",
    "firstName": "HATİCE",
    "lastName": "URHAN",
    "fatherName": "NAZIM",
    "identityNumber": "51739081150",
    "landArea": 7.2733,
    "constructionArea": 6.5795,
    "buildingCode": "E328",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E328",
        "landArea": 7.2733,
        "constructionArea": 6.5795,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-528",
    "firstName": "HATİCE",
    "lastName": "URHAN",
    "fatherName": "NAZIM",
    "identityNumber": "51739081150",
    "landArea": 7.2733,
    "constructionArea": 7.7758,
    "buildingCode": "E364",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E364",
        "landArea": 7.2733,
        "constructionArea": 7.7758,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-529",
    "firstName": "EMİNE",
    "lastName": "MERDAN",
    "fatherName": "NAZIM",
    "identityNumber": "29701808050",
    "landArea": 7.2733,
    "constructionArea": 6.5795,
    "buildingCode": "E328",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E328",
        "landArea": 7.2733,
        "constructionArea": 6.5795,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-530",
    "firstName": "EMİNE",
    "lastName": "MERDAN",
    "fatherName": "NAZIM",
    "identityNumber": "29701808050",
    "landArea": 7.2733,
    "constructionArea": 7.7758,
    "buildingCode": "E364",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E364",
        "landArea": 7.2733,
        "constructionArea": 7.7758,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-531",
    "firstName": "RAZİYE",
    "lastName": "ÖZDEMİR",
    "fatherName": "NAZIM",
    "identityNumber": "52363052264",
    "landArea": 7.2733,
    "constructionArea": 6.5795,
    "buildingCode": "E328",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E328",
        "landArea": 7.2733,
        "constructionArea": 6.5795,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-532",
    "firstName": "RAZİYE",
    "lastName": "ÖZDEMİR",
    "fatherName": "NAZIM",
    "identityNumber": "52363052264",
    "landArea": 7.2733,
    "constructionArea": 7.7758,
    "buildingCode": "E364",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E364",
        "landArea": 7.2733,
        "constructionArea": 7.7758,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-533",
    "firstName": "CAFER",
    "lastName": "DENİZ",
    "fatherName": "NAZIM",
    "identityNumber": "46039262552",
    "landArea": 40.9133,
    "constructionArea": 46.0565,
    "buildingCode": "E328",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E328",
        "landArea": 40.9133,
        "constructionArea": 46.0565,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-534",
    "firstName": "CAFER",
    "lastName": "DENİZ",
    "fatherName": "NAZIM",
    "identityNumber": "46039262552",
    "landArea": 40.9133,
    "constructionArea": 54.4304,
    "buildingCode": "E364",
    "participationNumber": "4",
    "interests": [
      {
        "buildingCode": "E364",
        "landArea": 40.9133,
        "constructionArea": 54.4304,
        "participationNumber": "4",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-535",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "2",
    "landArea": 55.8,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 55.8,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-536",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 212.26,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 212.26,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-537",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 83.73,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 83.73,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-538",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 371.44,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 371.44,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-539",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 226.9,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 226.9,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-540",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 6.6,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 6.6,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-541",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 459.56,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 459.56,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-542",
    "firstName": "KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "1",
    "landArea": 53.17,
    "constructionArea": 0.0,
    "buildingCode": "A6849",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A6849",
        "landArea": 53.17,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6849",
        "parcel": "1",
        "totalArea": 3703.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-543",
    "firstName": "DİLEK",
    "lastName": "PİRLİ",
    "fatherName": "İSMAİL",
    "identityNumber": "",
    "landArea": 6.94,
    "constructionArea": 27.6667,
    "buildingCode": "E110",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E110",
        "landArea": 6.94,
        "constructionArea": 27.6667,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-544",
    "firstName": "MURAT",
    "lastName": "BÜYÜLÜ",
    "fatherName": "İSMAİL",
    "identityNumber": "",
    "landArea": 6.94,
    "constructionArea": 27.6667,
    "buildingCode": "E110",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E110",
        "landArea": 6.94,
        "constructionArea": 27.6667,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-545",
    "firstName": "FUAT",
    "lastName": "BÜYÜLÜ",
    "fatherName": "İSMAİL",
    "identityNumber": "",
    "landArea": 6.94,
    "constructionArea": 27.6667,
    "buildingCode": "E110",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E110",
        "landArea": 6.94,
        "constructionArea": 27.6667,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6871",
        "parcel": "1",
        "totalArea": 11765.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-546",
    "firstName": "KAMİLE",
    "lastName": "AVŞAR",
    "fatherName": "AHMET TURAN",
    "identityNumber": "47764205814",
    "landArea": 72.37,
    "constructionArea": 123.55,
    "buildingCode": "1992/4_1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/4_1",
        "landArea": 72.37,
        "constructionArea": 123.55,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "4",
        "totalArea": 217.12
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-547",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 72.37,
    "constructionArea": 136.45,
    "buildingCode": "1992/4_2",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/4_2",
        "landArea": 72.37,
        "constructionArea": 136.45,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "4",
        "totalArea": 217.12
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-548",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 72.37,
    "constructionArea": 136.45,
    "buildingCode": "1992/4_3",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/4_3",
        "landArea": 72.37,
        "constructionArea": 136.45,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "4",
        "totalArea": 217.12
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-549",
    "firstName": "DÖNDÜ",
    "lastName": "KADEMLİOĞLU",
    "fatherName": "HACI MUSTAFA",
    "identityNumber": "",
    "landArea": 53.64,
    "constructionArea": 127.0,
    "buildingCode": "1992/5",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/5",
        "landArea": 53.64,
        "constructionArea": 127.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "5",
        "totalArea": 214.56
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-550",
    "firstName": "DOĞAN",
    "lastName": "KADEMLİOĞLU",
    "fatherName": "ABDULLAH",
    "identityNumber": "51133092790",
    "landArea": 26.82,
    "constructionArea": 63.5,
    "buildingCode": "1992/5",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/5",
        "landArea": 26.82,
        "constructionArea": 63.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "5",
        "totalArea": 214.56
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-551",
    "firstName": "ABDULLAH",
    "lastName": "KADEMLİOĞLU",
    "fatherName": "DOĞAN",
    "identityNumber": "51112093428",
    "landArea": 26.82,
    "constructionArea": 63.5,
    "buildingCode": "1992/5",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/5",
        "landArea": 26.82,
        "constructionArea": 63.5,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "5",
        "totalArea": 214.56
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-552",
    "firstName": "OĞUZHAN",
    "lastName": "KADEMLİOĞLU",
    "fatherName": "ELVAN",
    "identityNumber": "51109093592",
    "landArea": 53.64,
    "constructionArea": 127.0,
    "buildingCode": "1992/5",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/5",
        "landArea": 53.64,
        "constructionArea": 127.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "5",
        "totalArea": 214.56
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-553",
    "firstName": "MERVE",
    "lastName": "KADEMLİOĞLU",
    "fatherName": "KAZIM",
    "identityNumber": "48955167072",
    "landArea": 53.64,
    "constructionArea": 127.0,
    "buildingCode": "1992/5",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/5",
        "landArea": 53.64,
        "constructionArea": 127.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "5",
        "totalArea": 214.56
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-554",
    "firstName": "ENGİN",
    "lastName": "ÇİFTÇİ",
    "fatherName": "TURAN",
    "identityNumber": "37687541090",
    "landArea": 36.37,
    "constructionArea": 121.13,
    "buildingCode": "1992/6",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/6",
        "landArea": 36.37,
        "constructionArea": 121.13,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "6",
        "totalArea": 218.22
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-555",
    "firstName": "DURSUN",
    "lastName": "ÇİFTÇİ",
    "fatherName": "TURAN",
    "identityNumber": "37702540558",
    "landArea": 36.37,
    "constructionArea": 121.13,
    "buildingCode": "1992/6",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/6",
        "landArea": 36.37,
        "constructionArea": 121.13,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "6",
        "totalArea": 218.22
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-556",
    "firstName": "ENGİN",
    "lastName": "ÇİFTÇİ",
    "fatherName": "TURAN",
    "identityNumber": "37687541090",
    "landArea": 72.74,
    "constructionArea": 130.37,
    "buildingCode": "1992/6",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/6",
        "landArea": 72.74,
        "constructionArea": 130.37,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "6",
        "totalArea": 218.22
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-557",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 72.74,
    "constructionArea": 130.37,
    "buildingCode": "1992/6",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/6",
        "landArea": 72.74,
        "constructionArea": 130.37,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "6",
        "totalArea": 218.22
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-558",
    "firstName": "DEMİR",
    "lastName": "ÇAKIR",
    "fatherName": "MEHMET",
    "identityNumber": "30164357986",
    "landArea": 128.7233,
    "constructionArea": 132.0412,
    "buildingCode": "1992/7",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/7",
        "landArea": 128.7233,
        "constructionArea": 132.0412,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "7",
        "totalArea": 386.17
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-559",
    "firstName": "AYDÖNER",
    "lastName": "ÇAKIR",
    "fatherName": "MEHMET",
    "identityNumber": "30167357822",
    "landArea": 128.7233,
    "constructionArea": 135.2881,
    "buildingCode": "1992/7",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/7",
        "landArea": 128.7233,
        "constructionArea": 135.2881,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "7",
        "totalArea": 386.17
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-560",
    "firstName": "OSMAN",
    "lastName": "ÇAKIR",
    "fatherName": "MEHMET",
    "identityNumber": "30194356966",
    "landArea": 128.7233,
    "constructionArea": 135.2881,
    "buildingCode": "1992/7",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/7",
        "landArea": 128.7233,
        "constructionArea": 135.2881,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "7",
        "totalArea": 386.17
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-561",
    "firstName": "SÜLEYMAN",
    "lastName": "PEKEL",
    "fatherName": "HACI",
    "identityNumber": "12704374806",
    "landArea": 338.18,
    "constructionArea": 316.0,
    "buildingCode": "1992/8",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/8",
        "landArea": 338.18,
        "constructionArea": 316.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "8",
        "totalArea": 338.18
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-562",
    "firstName": "MEHMET",
    "lastName": "KOÇYİĞİT",
    "fatherName": "HÜSEYİN",
    "identityNumber": "36025597096",
    "landArea": 198.19,
    "constructionArea": 413.0,
    "buildingCode": "1992/9",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1992/9",
        "landArea": 198.19,
        "constructionArea": 413.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "9",
        "totalArea": 198.19
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-563",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 198.82,
    "constructionArea": 0.0,
    "buildingCode": "A1992/10",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/10",
        "landArea": 198.82,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "10",
        "totalArea": 198.82
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-564",
    "firstName": "SONER",
    "lastName": "TAYKAN",
    "fatherName": "YAKUP",
    "identityNumber": "30862767896",
    "landArea": 67.96,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 67.96,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-565",
    "firstName": "SEFA",
    "lastName": "TAYKAN",
    "fatherName": "YAKUP",
    "identityNumber": "30865767732",
    "landArea": 67.96,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 67.96,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-566",
    "firstName": "SALİHA",
    "lastName": "GÜRBÜZ",
    "fatherName": "YAKUP",
    "identityNumber": "30868767678",
    "landArea": 67.96,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 67.96,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-567",
    "firstName": "HEDİYE",
    "lastName": "TAYKAN İPEK",
    "fatherName": "YAKUP",
    "identityNumber": "30874767440",
    "landArea": 67.95,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 67.95,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-568",
    "firstName": "FEVZİYE",
    "lastName": "TAYKAN",
    "fatherName": "VEYSEL",
    "identityNumber": "30883767158",
    "landArea": 90.61,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 90.61,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-569",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 80.27,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 80.27,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-570",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 6.98,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 6.98,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-571",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 570.08,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 570.08,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-572",
    "firstName": "AYŞE",
    "lastName": "YILDIRIM",
    "fatherName": "HALİL",
    "identityNumber": "36268588882",
    "landArea": 6.4108,
    "constructionArea": 7.52,
    "buildingCode": "E46",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E46",
        "landArea": 6.4108,
        "constructionArea": 7.52,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-573",
    "firstName": "HATİCE",
    "lastName": "YILMAZ",
    "fatherName": "VEYSEL",
    "identityNumber": "36670575470",
    "landArea": 32.054,
    "constructionArea": 37.6,
    "buildingCode": "E46",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E46",
        "landArea": 32.054,
        "constructionArea": 37.6,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-574",
    "firstName": "MEVLÜDE",
    "lastName": "GÜLER",
    "fatherName": "VEYSEL",
    "identityNumber": "45667274944",
    "landArea": 32.054,
    "constructionArea": 37.6,
    "buildingCode": "E46",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E46",
        "landArea": 32.054,
        "constructionArea": 37.6,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-575",
    "firstName": "MURAT",
    "lastName": "YILDIRIM",
    "fatherName": "HALİL",
    "identityNumber": "33505680910",
    "landArea": 6.4108,
    "constructionArea": 7.52,
    "buildingCode": "E46",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E46",
        "landArea": 6.4108,
        "constructionArea": 7.52,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-576",
    "firstName": "NAZLIGÜL",
    "lastName": "ŞAHİN",
    "fatherName": "HALİL",
    "identityNumber": "36970565416",
    "landArea": 6.4108,
    "constructionArea": 7.52,
    "buildingCode": "E46",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E46",
        "landArea": 6.4108,
        "constructionArea": 7.52,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-577",
    "firstName": "ŞÜKRAN",
    "lastName": "KAYGUSUZ",
    "fatherName": "HALİL",
    "identityNumber": "33511680782",
    "landArea": 6.4108,
    "constructionArea": 7.52,
    "buildingCode": "E46",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E46",
        "landArea": 6.4108,
        "constructionArea": 7.52,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-578",
    "firstName": "VAHAP",
    "lastName": "YILDIRIM",
    "fatherName": "VEYSEL",
    "identityNumber": "33520680490",
    "landArea": 32.054,
    "constructionArea": 37.6,
    "buildingCode": "E46",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E46",
        "landArea": 32.054,
        "constructionArea": 37.6,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-579",
    "firstName": "YAZGÜLÜ",
    "lastName": "ŞAHİN",
    "fatherName": "VEYSEL",
    "identityNumber": "37123560388",
    "landArea": 32.054,
    "constructionArea": 37.6,
    "buildingCode": "E46",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E46",
        "landArea": 32.054,
        "constructionArea": 37.6,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-580",
    "firstName": "ZÜLAL",
    "lastName": "KARACA",
    "fatherName": "HALİL",
    "identityNumber": "23765006278",
    "landArea": 6.4108,
    "constructionArea": 7.52,
    "buildingCode": "E46",
    "participationNumber": "1",
    "interests": [
      {
        "buildingCode": "E46",
        "landArea": 6.4108,
        "constructionArea": 7.52,
        "participationNumber": "1",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-581",
    "firstName": "AZİZ",
    "lastName": "KANTAR",
    "fatherName": "SÜLEYMAN",
    "identityNumber": "",
    "landArea": 206.87,
    "constructionArea": 628.0,
    "buildingCode": "E37",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E37",
        "landArea": 206.87,
        "constructionArea": 628.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-582",
    "firstName": "HACI OSMAN",
    "lastName": "KOZAN",
    "fatherName": "HAYDAR",
    "identityNumber": "",
    "landArea": 157.43,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 157.43,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-583",
    "firstName": "HASAN",
    "lastName": "AYAZ",
    "fatherName": "ÖMER",
    "identityNumber": "27052903042",
    "landArea": 19.21,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 19.21,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-584",
    "firstName": "ŞERİFE",
    "lastName": "AYVAZ",
    "fatherName": "ÖMER",
    "identityNumber": "39991471698",
    "landArea": 19.21,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 19.21,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-585",
    "firstName": "KEZİBAN",
    "lastName": "ZORLU",
    "fatherName": "OSMAN",
    "identityNumber": "15371846836",
    "landArea": 6.4033,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 6.4033,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-586",
    "firstName": "DEMET",
    "lastName": "ELDEMİR",
    "fatherName": "OSMAN",
    "identityNumber": "25015970582",
    "landArea": 6.4033,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 6.4033,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-587",
    "firstName": "NURDAGÜL",
    "lastName": "ŞAHİNKAYA",
    "fatherName": "RIZA",
    "identityNumber": "43810338314",
    "landArea": 1.2006,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 1.2006,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-588",
    "firstName": "MESUT",
    "lastName": "ŞAHİNKAYA",
    "fatherName": "MUSTAFA",
    "identityNumber": "43801338606",
    "landArea": 1.7342,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 1.7342,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-589",
    "firstName": "EMİNE",
    "lastName": "UYAR",
    "fatherName": "MUSTAFA",
    "identityNumber": "43795338866",
    "landArea": 1.7342,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 1.7342,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-590",
    "firstName": "ESRA",
    "lastName": "YILDIRIM",
    "fatherName": "MUSTAFA",
    "identityNumber": "43792338920",
    "landArea": 1.7342,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 1.7342,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-591",
    "firstName": "KAYA",
    "lastName": "AYAZ",
    "fatherName": "İBRAHİM",
    "identityNumber": "37699548292",
    "landArea": 3.6019,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.6019,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-592",
    "firstName": "ABDULLAH",
    "lastName": "AYAZ",
    "fatherName": "KAYA",
    "identityNumber": "37684548702",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-593",
    "firstName": "ŞEHNAZ",
    "lastName": "KARTAL",
    "fatherName": "KAYA",
    "identityNumber": "19262162548",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-594",
    "firstName": "ŞABETTİN",
    "lastName": "AYAZ",
    "fatherName": "KAYA",
    "identityNumber": "37651549886",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-595",
    "firstName": "EMİNE",
    "lastName": "İŞCANAN",
    "fatherName": "KAYA",
    "identityNumber": "37648549950",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-596",
    "firstName": "ELİFE",
    "lastName": "TİTİZ",
    "fatherName": "KAYA",
    "identityNumber": "38866509948",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-597",
    "firstName": "HATİCE",
    "lastName": "AYAZ",
    "fatherName": "YUSUF",
    "identityNumber": "27025903918",
    "landArea": 3.6019,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.6019,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-598",
    "firstName": "FATİH",
    "lastName": "AYAZ",
    "fatherName": "MEHMET",
    "identityNumber": "27001904700",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-599",
    "firstName": "FUAT",
    "lastName": "AYAZ",
    "fatherName": "MEHMET",
    "identityNumber": "26998904816",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-600",
    "firstName": "ÖMER KADRİ",
    "lastName": "AYAZ",
    "fatherName": "MEHMET",
    "identityNumber": "26965905990",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-601",
    "firstName": "SELMA",
    "lastName": "YÜCEKAYA",
    "fatherName": "MEHMET",
    "identityNumber": "26992905024",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-602",
    "firstName": "SEVDA",
    "lastName": "KARADEMİR",
    "fatherName": "MEHMET",
    "identityNumber": "53767013394",
    "landArea": 3.1216,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "2",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 3.1216,
        "constructionArea": 0.0,
        "participationNumber": "2",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-603",
    "firstName": "YUSUF",
    "lastName": "SARIKAYA",
    "fatherName": "BAHATTİN",
    "identityNumber": "32365718948",
    "landArea": 77.87,
    "constructionArea": 62.75,
    "buildingCode": "E40",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E40",
        "landArea": 77.87,
        "constructionArea": 62.75,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-604",
    "firstName": "FATMA",
    "lastName": "SARIKAYA",
    "fatherName": "BAHADDİN",
    "identityNumber": "34306655282",
    "landArea": 77.87,
    "constructionArea": 62.75,
    "buildingCode": "E40",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E40",
        "landArea": 77.87,
        "constructionArea": 62.75,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-605",
    "firstName": "MUZAFFER",
    "lastName": "YERLİKAYA",
    "fatherName": "HACI",
    "identityNumber": "44251322160",
    "landArea": 321.69,
    "constructionArea": 237.0,
    "buildingCode": "E42",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E42",
        "landArea": 321.69,
        "constructionArea": 237.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-606",
    "firstName": "KIYAS",
    "lastName": "KARABULUT",
    "fatherName": "HACI",
    "identityNumber": "57550430290",
    "landArea": 211.43,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 211.43,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-607",
    "firstName": "SONGÜL",
    "lastName": "FİDANCI",
    "fatherName": "HACI",
    "identityNumber": "",
    "landArea": 13.5778,
    "constructionArea": 13.4444,
    "buildingCode": "E38",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E38",
        "landArea": 13.5778,
        "constructionArea": 13.4444,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-608",
    "firstName": "GÜLAY",
    "lastName": "ERTÖR",
    "fatherName": "HACI",
    "identityNumber": "",
    "landArea": 13.5778,
    "constructionArea": 13.4444,
    "buildingCode": "E38",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E38",
        "landArea": 13.5778,
        "constructionArea": 13.4444,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-609",
    "firstName": "ZAFER",
    "lastName": "KARABULUT",
    "fatherName": "HACI",
    "identityNumber": "",
    "landArea": 13.5778,
    "constructionArea": 13.4444,
    "buildingCode": "E38",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E38",
        "landArea": 13.5778,
        "constructionArea": 13.4444,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-610",
    "firstName": "KIYAS",
    "lastName": "KARABULUT",
    "fatherName": "HACI",
    "identityNumber": "",
    "landArea": 13.5778,
    "constructionArea": 13.4444,
    "buildingCode": "E38",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E38",
        "landArea": 13.5778,
        "constructionArea": 13.4444,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-611",
    "firstName": "AHMET",
    "lastName": "KARABULUT",
    "fatherName": "HACI",
    "identityNumber": "",
    "landArea": 13.5778,
    "constructionArea": 13.4444,
    "buildingCode": "E38",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E38",
        "landArea": 13.5778,
        "constructionArea": 13.4444,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-612",
    "firstName": "ASİYE",
    "lastName": "SONKUR",
    "fatherName": "HACI",
    "identityNumber": "",
    "landArea": 13.5778,
    "constructionArea": 13.4444,
    "buildingCode": "E38",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E38",
        "landArea": 13.5778,
        "constructionArea": 13.4444,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-613",
    "firstName": "NEZAHAT",
    "lastName": "ÖZKAN",
    "fatherName": "HACI",
    "identityNumber": "",
    "landArea": 13.5778,
    "constructionArea": 13.4444,
    "buildingCode": "E38",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E38",
        "landArea": 13.5778,
        "constructionArea": 13.4444,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-614",
    "firstName": "MEMET",
    "lastName": "KARABULUT",
    "fatherName": "HACI",
    "identityNumber": "",
    "landArea": 13.5778,
    "constructionArea": 13.4444,
    "buildingCode": "E38",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E38",
        "landArea": 13.5778,
        "constructionArea": 13.4444,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-615",
    "firstName": "ALİ",
    "lastName": "KARABULUT",
    "fatherName": "HACI",
    "identityNumber": "",
    "landArea": 13.5778,
    "constructionArea": 13.4444,
    "buildingCode": "E38",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E38",
        "landArea": 13.5778,
        "constructionArea": 13.4444,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-616",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 151.05,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 151.05,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-617",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 30.04,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 30.04,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-618",
    "firstName": "HAYRİYE",
    "lastName": "DENİZ",
    "fatherName": "HAMDİ",
    "identityNumber": "20471114594",
    "landArea": 45.8925,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 45.8925,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-619",
    "firstName": "MURAT",
    "lastName": "DENİZ",
    "fatherName": "DURAN",
    "identityNumber": "20450115222",
    "landArea": 27.5355,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 27.5355,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-620",
    "firstName": "ARİFE",
    "lastName": "GELÖZ",
    "fatherName": "DURAN",
    "identityNumber": "18815171518",
    "landArea": 27.5355,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 27.5355,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-621",
    "firstName": "HASAN",
    "lastName": "DENİZ",
    "fatherName": "DURAN",
    "identityNumber": "20423116188",
    "landArea": 27.5355,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 27.5355,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-622",
    "firstName": "HÜSEYİN",
    "lastName": "DENİZ",
    "fatherName": "DURAN",
    "identityNumber": "20420116242",
    "landArea": 27.5355,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 27.5355,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-623",
    "firstName": "ŞENGÜL",
    "lastName": "AYDIN",
    "fatherName": "DURAN",
    "identityNumber": "20393117130",
    "landArea": 27.5355,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 27.5355,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-624",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 529.69,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 529.69,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-625",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 371.67,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 371.67,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-626",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 61.95,
    "constructionArea": 0.0,
    "buildingCode": "A1992/11",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/11",
        "landArea": 61.95,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "11",
        "totalArea": 3779.42
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-627",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 137.26,
    "constructionArea": 0.0,
    "buildingCode": "A1992/12",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/12",
        "landArea": 137.26,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "12",
        "totalArea": 330.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-628",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 2.87,
    "constructionArea": 0.0,
    "buildingCode": "A1992/12",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/12",
        "landArea": 2.87,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "12",
        "totalArea": 330.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-629",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 39.23,
    "constructionArea": 0.0,
    "buildingCode": "A1992/12",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/12",
        "landArea": 39.23,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "12",
        "totalArea": 330.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-630",
    "firstName": "SİVAS BELEDİYESİ",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 109.66,
    "constructionArea": 0.0,
    "buildingCode": "A1992/12",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/12",
        "landArea": 109.66,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "12",
        "totalArea": 330.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-631",
    "firstName": "T.C. ÇEVRE ŞEHİRCİLİK VE İKLİM DEĞİŞİKLİĞİ BAKANLIĞI KENTSEL DÖNÜŞÜM BAŞKANLIĞI",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 41.48,
    "constructionArea": 0.0,
    "buildingCode": "A1992/12",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "A1992/12",
        "landArea": 41.48,
        "constructionArea": 0.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "1992",
        "parcel": "12",
        "totalArea": 330.5
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-632",
    "firstName": "ZEKERİYA",
    "lastName": "TİMUR",
    "fatherName": "ZEKİ",
    "identityNumber": "20623261800",
    "landArea": 84.14,
    "constructionArea": 48.0,
    "buildingCode": "E289",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E289",
        "landArea": 84.14,
        "constructionArea": 48.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6850",
        "parcel": "1",
        "totalArea": 1147.77
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-633",
    "firstName": "HANİFİ",
    "lastName": "İBİCEK",
    "fatherName": "HACI OSMAN",
    "identityNumber": "49462147816",
    "landArea": 142.08,
    "constructionArea": 125.0,
    "buildingCode": "E332",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E332",
        "landArea": 142.08,
        "constructionArea": 125.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6851",
        "parcel": "1",
        "totalArea": 4030.11
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-634",
    "firstName": "MEHMET",
    "lastName": "SARIKAYA",
    "fatherName": "HALİL İBRAHİM",
    "identityNumber": "11867401930",
    "landArea": 136.98,
    "constructionArea": 144.0,
    "buildingCode": "E354",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E354",
        "landArea": 136.98,
        "constructionArea": 144.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6883",
        "parcel": "1",
        "totalArea": 8320.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-635",
    "firstName": "ZEKİYE",
    "lastName": "KARAMUKLU",
    "fatherName": "ŞEVKİ",
    "identityNumber": "41167424728",
    "landArea": 84.4,
    "constructionArea": 55.0,
    "buildingCode": "E36 3/1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E36 3/1",
        "landArea": 84.4,
        "constructionArea": 55.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-636",
    "firstName": "ZEKİYE",
    "lastName": "KARAMUKLU",
    "fatherName": "ŞEVKİ",
    "identityNumber": "41167424728",
    "landArea": 84.4,
    "constructionArea": 137.0,
    "buildingCode": "E36 13/1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "E36 13/1",
        "landArea": 84.4,
        "constructionArea": 137.0,
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [
      {
        "ada": "6840",
        "parcel": "1",
        "totalArea": 6067.75
      }
    ],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-637",
    "firstName": "Sahibi 637",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": 0.0,
    "constructionArea": 0.0,
    "buildingCode": "",
    "participationNumber": "",
    "interests": [],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  }
]; /*
  {
    "id": "excel-2-815305",
    "firstName": "Sahibi 2",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-3-267596",
    "firstName": "Sahibi 3",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-4-185892",
    "firstName": "Sahibi 4",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-5-235167",
    "firstName": "Sahibi 5",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-6-663921",
    "firstName": "Sahibi 6",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-7-682711",
    "firstName": "Sahibi 7",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-8-211886",
    "firstName": "Sahibi 8",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-9-245872",
    "firstName": "Sahibi 9",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-10-781025",
    "firstName": "Sahibi 10",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-11-773284",
    "firstName": "Sahibi 11",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-12-546088",
    "firstName": "Sahibi 12",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-13-950217",
    "firstName": "Sahibi 13",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-14-307280",
    "firstName": "Sahibi 14",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-15-453677",
    "firstName": "Sahibi 15",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-16-707952",
    "firstName": "Sahibi 16",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-17-627148",
    "firstName": "Sahibi 17",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-18-896314",
    "firstName": "Sahibi 18",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-19-703919",
    "firstName": "Sahibi 19",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-20-337951",
    "firstName": "Sahibi 20",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-21-498325",
    "firstName": "Sahibi 21",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-22-383068",
    "firstName": "Sahibi 22",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-23-909764",
    "firstName": "Sahibi 23",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-24-934195",
    "firstName": "Sahibi 24",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-25-480239",
    "firstName": "Sahibi 25",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-26-148270",
    "firstName": "Sahibi 26",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-27-779828",
    "firstName": "Sahibi 27",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-28-923147",
    "firstName": "Sahibi 28",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-29-109936",
    "firstName": "Sahibi 29",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-30-459828",
    "firstName": "Sahibi 30",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-31-820978",
    "firstName": "Sahibi 31",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-32-641043",
    "firstName": "Sahibi 32",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-33-611683",
    "firstName": "Sahibi 33",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-34-754157",
    "firstName": "Sahibi 34",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-35-64687",
    "firstName": "Sahibi 35",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-36-787357",
    "firstName": "Sahibi 36",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-37-901708",
    "firstName": "Sahibi 37",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-38-891937",
    "firstName": "Sahibi 38",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-39-57704",
    "firstName": "Sahibi 39",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-40-861137",
    "firstName": "Sahibi 40",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-41-59879",
    "firstName": "Sahibi 41",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-42-135819",
    "firstName": "Sahibi 42",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-43-40647",
    "firstName": "Sahibi 43",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-44-732420",
    "firstName": "Sahibi 44",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-45-267236",
    "firstName": "Sahibi 45",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-46-860706",
    "firstName": "Sahibi 46",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-47-146426",
    "firstName": "Sahibi 47",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-48-785697",
    "firstName": "Sahibi 48",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-49-385118",
    "firstName": "Sahibi 49",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-50-693358",
    "firstName": "Sahibi 50",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-51-347092",
    "firstName": "Sahibi 51",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-52-753827",
    "firstName": "Sahibi 52",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-53-664762",
    "firstName": "Sahibi 53",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-54-46136",
    "firstName": "Sahibi 54",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-55-114176",
    "firstName": "Sahibi 55",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-56-104942",
    "firstName": "Sahibi 56",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-57-196886",
    "firstName": "Sahibi 57",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-58-306235",
    "firstName": "Sahibi 58",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-59-261130",
    "firstName": "Sahibi 59",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-60-314717",
    "firstName": "Sahibi 60",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-61-943135",
    "firstName": "Sahibi 61",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-62-245175",
    "firstName": "Sahibi 62",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-63-569068",
    "firstName": "Sahibi 63",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-64-672426",
    "firstName": "Sahibi 64",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-65-575884",
    "firstName": "Sahibi 65",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-66-794071",
    "firstName": "Sahibi 66",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-67-742173",
    "firstName": "Sahibi 67",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-68-836423",
    "firstName": "Sahibi 68",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-69-107193",
    "firstName": "Sahibi 69",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-70-334955",
    "firstName": "Sahibi 70",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-71-688318",
    "firstName": "Sahibi 71",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-72-815809",
    "firstName": "Sahibi 72",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-73-417612",
    "firstName": "Sahibi 73",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-74-794794",
    "firstName": "Sahibi 74",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-75-977779",
    "firstName": "Sahibi 75",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-76-935846",
    "firstName": "Sahibi 76",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-77-557279",
    "firstName": "Sahibi 77",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-78-735894",
    "firstName": "Sahibi 78",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-79-923059",
    "firstName": "Sahibi 79",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-80-697360",
    "firstName": "Sahibi 80",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-81-533639",
    "firstName": "Sahibi 81",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-82-548957",
    "firstName": "Sahibi 82",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-83-969677",
    "firstName": "Sahibi 83",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-84-843737",
    "firstName": "Sahibi 84",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-85-326620",
    "firstName": "Sahibi 85",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-86-931406",
    "firstName": "Sahibi 86",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-87-521948",
    "firstName": "Sahibi 87",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-88-131001",
    "firstName": "Sahibi 88",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-89-200804",
    "firstName": "Sahibi 89",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-90-674819",
    "firstName": "Sahibi 90",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-91-529997",
    "firstName": "Sahibi 91",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-92-588139",
    "firstName": "Sahibi 92",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-93-372875",
    "firstName": "Sahibi 93",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-94-119115",
    "firstName": "Sahibi 94",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-95-492553",
    "firstName": "Sahibi 95",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-96-771356",
    "firstName": "Sahibi 96",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-97-177043",
    "firstName": "Sahibi 97",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-98-228666",
    "firstName": "Sahibi 98",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-99-19504",
    "firstName": "Sahibi 99",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-100-373243",
    "firstName": "Sahibi 100",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-101-350189",
    "firstName": "Sahibi 101",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-102-995511",
    "firstName": "Sahibi 102",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-103-497337",
    "firstName": "Sahibi 103",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-104-271737",
    "firstName": "Sahibi 104",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-105-230563",
    "firstName": "Sahibi 105",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-106-218401",
    "firstName": "Sahibi 106",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-107-160239",
    "firstName": "Sahibi 107",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-108-338821",
    "firstName": "Sahibi 108",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-109-983137",
    "firstName": "Sahibi 109",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-110-687040",
    "firstName": "Sahibi 110",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-111-728449",
    "firstName": "Sahibi 111",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-112-480804",
    "firstName": "Sahibi 112",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-113-667977",
    "firstName": "Sahibi 113",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-114-427206",
    "firstName": "Sahibi 114",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-115-996821",
    "firstName": "Sahibi 115",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-116-24021",
    "firstName": "Sahibi 116",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-117-688730",
    "firstName": "Sahibi 117",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-118-437838",
    "firstName": "Sahibi 118",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-119-675493",
    "firstName": "Sahibi 119",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-120-991764",
    "firstName": "Sahibi 120",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-121-936616",
    "firstName": "Sahibi 121",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-122-357045",
    "firstName": "Sahibi 122",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-123-813871",
    "firstName": "Sahibi 123",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-124-72886",
    "firstName": "Sahibi 124",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-125-342216",
    "firstName": "Sahibi 125",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-126-999019",
    "firstName": "Sahibi 126",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-127-932057",
    "firstName": "Sahibi 127",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-128-316148",
    "firstName": "Sahibi 128",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-129-676178",
    "firstName": "Sahibi 129",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-130-424302",
    "firstName": "Sahibi 130",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-131-662397",
    "firstName": "Sahibi 131",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-132-222795",
    "firstName": "Sahibi 132",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-133-57416",
    "firstName": "Sahibi 133",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-134-79433",
    "firstName": "Sahibi 134",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-135-190539",
    "firstName": "Sahibi 135",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-136-889243",
    "firstName": "Sahibi 136",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-137-835714",
    "firstName": "Sahibi 137",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-138-10064",
    "firstName": "Sahibi 138",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-139-407882",
    "firstName": "Sahibi 139",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-140-869065",
    "firstName": "Sahibi 140",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-141-371348",
    "firstName": "Sahibi 141",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-142-547090",
    "firstName": "Sahibi 142",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-143-586420",
    "firstName": "Sahibi 143",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-144-217748",
    "firstName": "Sahibi 144",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-145-141358",
    "firstName": "Sahibi 145",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-146-667572",
    "firstName": "Sahibi 146",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-147-293941",
    "firstName": "Sahibi 147",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-148-4071",
    "firstName": "Sahibi 148",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-149-750535",
    "firstName": "Sahibi 149",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-150-664276",
    "firstName": "Sahibi 150",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-151-119844",
    "firstName": "Sahibi 151",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-152-75934",
    "firstName": "Sahibi 152",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-153-913581",
    "firstName": "Sahibi 153",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-154-886931",
    "firstName": "Sahibi 154",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-155-450337",
    "firstName": "Sahibi 155",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-156-45134",
    "firstName": "Sahibi 156",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-157-858373",
    "firstName": "Sahibi 157",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-158-446980",
    "firstName": "Sahibi 158",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-159-638982",
    "firstName": "Sahibi 159",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-160-943233",
    "firstName": "Sahibi 160",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-161-457233",
    "firstName": "Sahibi 161",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-162-873857",
    "firstName": "Sahibi 162",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-163-764395",
    "firstName": "Sahibi 163",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-164-242740",
    "firstName": "Sahibi 164",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-165-36426",
    "firstName": "Sahibi 165",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-166-983988",
    "firstName": "Sahibi 166",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-167-430955",
    "firstName": "Sahibi 167",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-168-112541",
    "firstName": "Sahibi 168",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-169-846368",
    "firstName": "Sahibi 169",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-170-205165",
    "firstName": "Sahibi 170",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-171-609612",
    "firstName": "Sahibi 171",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-172-648186",
    "firstName": "Sahibi 172",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-173-994760",
    "firstName": "Sahibi 173",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-174-568804",
    "firstName": "Sahibi 174",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-175-684221",
    "firstName": "Sahibi 175",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-176-869602",
    "firstName": "Sahibi 176",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-177-783225",
    "firstName": "Sahibi 177",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-178-970770",
    "firstName": "Sahibi 178",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-179-413220",
    "firstName": "Sahibi 179",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-180-396636",
    "firstName": "Sahibi 180",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-181-434868",
    "firstName": "Sahibi 181",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-182-282410",
    "firstName": "Sahibi 182",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-183-56936",
    "firstName": "Sahibi 183",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-184-850278",
    "firstName": "Sahibi 184",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-185-98238",
    "firstName": "Sahibi 185",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-186-142203",
    "firstName": "Sahibi 186",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-187-227576",
    "firstName": "Sahibi 187",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-188-40294",
    "firstName": "Sahibi 188",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-189-495003",
    "firstName": "Sahibi 189",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-190-393714",
    "firstName": "Sahibi 190",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-191-914984",
    "firstName": "Sahibi 191",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-192-41755",
    "firstName": "Sahibi 192",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-193-131679",
    "firstName": "Sahibi 193",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-194-468037",
    "firstName": "Sahibi 194",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-195-893809",
    "firstName": "Sahibi 195",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-196-828742",
    "firstName": "Sahibi 196",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-197-349075",
    "firstName": "Sahibi 197",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-198-193739",
    "firstName": "Sahibi 198",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-199-621276",
    "firstName": "Sahibi 199",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-200-734697",
    "firstName": "Sahibi 200",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-201-586502",
    "firstName": "Sahibi 201",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-202-545364",
    "firstName": "Sahibi 202",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-203-868420",
    "firstName": "Sahibi 203",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-204-281092",
    "firstName": "Sahibi 204",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-205-438054",
    "firstName": "Sahibi 205",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-206-115239",
    "firstName": "Sahibi 206",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-207-310080",
    "firstName": "Sahibi 207",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-208-822267",
    "firstName": "Sahibi 208",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-209-301224",
    "firstName": "Sahibi 209",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-210-555196",
    "firstName": "Sahibi 210",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-211-709174",
    "firstName": "Sahibi 211",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-212-186995",
    "firstName": "Sahibi 212",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-213-275989",
    "firstName": "Sahibi 213",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-214-31070",
    "firstName": "Sahibi 214",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-215-454275",
    "firstName": "Sahibi 215",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-216-122398",
    "firstName": "Sahibi 216",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-217-833263",
    "firstName": "Sahibi 217",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-218-713526",
    "firstName": "Sahibi 218",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-219-629586",
    "firstName": "Sahibi 219",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-220-221883",
    "firstName": "Sahibi 220",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-221-504548",
    "firstName": "Sahibi 221",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-222-637408",
    "firstName": "Sahibi 222",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-223-948965",
    "firstName": "Sahibi 223",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-224-504861",
    "firstName": "Sahibi 224",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-225-901028",
    "firstName": "Sahibi 225",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-226-304609",
    "firstName": "Sahibi 226",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-227-634394",
    "firstName": "Sahibi 227",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-228-154615",
    "firstName": "Sahibi 228",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-229-218475",
    "firstName": "Sahibi 229",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-230-450303",
    "firstName": "Sahibi 230",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-231-353471",
    "firstName": "Sahibi 231",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-232-703515",
    "firstName": "Sahibi 232",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-233-579691",
    "firstName": "Sahibi 233",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-234-535379",
    "firstName": "Sahibi 234",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-235-975030",
    "firstName": "Sahibi 235",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-236-706930",
    "firstName": "Sahibi 236",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-237-567345",
    "firstName": "Sahibi 237",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-238-884614",
    "firstName": "Sahibi 238",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-239-455796",
    "firstName": "Sahibi 239",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-240-25580",
    "firstName": "Sahibi 240",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-241-916727",
    "firstName": "Sahibi 241",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-242-169899",
    "firstName": "Sahibi 242",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-243-474861",
    "firstName": "Sahibi 243",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-244-429156",
    "firstName": "Sahibi 244",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-245-685043",
    "firstName": "Sahibi 245",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-246-924682",
    "firstName": "Sahibi 246",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-247-981055",
    "firstName": "Sahibi 247",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-248-155750",
    "firstName": "Sahibi 248",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-249-258180",
    "firstName": "Sahibi 249",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-250-631900",
    "firstName": "Sahibi 250",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-251-101904",
    "firstName": "Sahibi 251",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-252-74330",
    "firstName": "Sahibi 252",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-253-718938",
    "firstName": "Sahibi 253",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-254-421594",
    "firstName": "Sahibi 254",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-255-262430",
    "firstName": "Sahibi 255",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-256-53165",
    "firstName": "Sahibi 256",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-257-730598",
    "firstName": "Sahibi 257",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-258-627964",
    "firstName": "Sahibi 258",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  },
  {
    "id": "excel-259-595169",
    "firstName": "Sahibi 259",
    "lastName": "",
    "fatherName": "",
    "identityNumber": "",
    "landArea": "",
    "constructionArea": "",
    "buildingCode": "1",
    "participationNumber": "",
    "interests": [
      {
        "buildingCode": "1",
        "landArea": "",
        "constructionArea": "",
        "participationNumber": "",
        "cashSettlementAmount": ""
      }
    ],
    "structureStatus": "unknown",
    "constructionPermit": "unknown",
    "appraisalValue": "",
    "parcels": [],
    "deceased": false,
    "heirs": [],
    "source": "excel"
  }
*/;
const plannedHousingInventory = { "2+1": 144, "3+1": 156 };

const excelImportBanner = document.querySelector("#excelImportBanner");
const excelImportTitle = document.querySelector("#excelImportTitle");
const excelImportMessage = document.querySelector("#excelImportMessage");
const defaultCalculationSettings = {
  conversionRate: 0.67,
  twoRoomArea: "105.69",
  threeRoomArea: "146.15",
  housingUnitPrice: "",
  additionalUnitPrice: "",
  landUnitValue: ""
};
const minimumIndividualEntitlement = 33.5;
let calculationSettings = { ...defaultCalculationSettings };
let owners = [];
let activeSession = null;
let selectedOwnerId = null;
let selectedBuildingCode = null;
let selectedPreferenceOwnerId = null;
let preferenceGroupSelections = new Map();
let preferenceGroupPickerOpen = new Set();
let renderedPreferenceSubjects = new Map();
let storedPreferences = [];
let storageReady = true;
let preferenceStorageReady = true;
let projectGalleryDatabasePromise = null;
let projectGalleryObjectUrls = [];


// === ROLE_NAV_HARDENING_V1 ===
function syncRoleShellUI(session) {
  const isStaff = session?.role === "staff";
  if (isStaff) document.body.dataset.staffLoggedIn = "1";
  else delete document.body.dataset.staffLoggedIn;
  document.body.dataset.sessionRole = session?.role || "guest";
  if (typeof sidebarLabel !== "undefined" && sidebarLabel) {
    sidebarLabel.textContent = isStaff ? "PERSONEL MENÜSÜ" : "HAK SAHİBİ MENÜSÜ";
  }
  if (typeof currentSessionLabel !== "undefined" && currentSessionLabel) {
    currentSessionLabel.textContent = isStaff ? "Personel oturumu" : "Hak sahibi oturumu";
  }
  const navItems = Array.from(document.querySelectorAll(".nav-link, [data-view], [data-navigate]"));
  const allowed = isStaff ? null : (typeof ownerAllowedViews !== "undefined" ? ownerAllowedViews : null);
  navItems.forEach((el) => {
    const key = el.dataset?.view || el.dataset?.navigate || el.getAttribute("data-view") || el.getAttribute("data-navigate");
    if (!key) return;
    const hidden = !isStaff && allowed && allowed.size > 0 ? !allowed.has(key) : false;
    el.hidden = hidden;
    el.style.display = hidden ? "none" : "";
  });
}
document.addEventListener("click", (event) => {
  if (!activeSession) return;
  const trigger = event.target.closest("[data-view], [data-navigate]");
  if (!trigger) return;
  const viewKey = trigger.dataset?.view || trigger.dataset?.navigate || trigger.getAttribute("data-view") || trigger.getAttribute("data-navigate");
  if (!viewKey) return;
  if (activeSession.role === "owner" && typeof ownerAllowedViews !== "undefined" && ownerAllowedViews.size > 0 && !ownerAllowedViews.has(viewKey)) {
    event.preventDefault();
    if (typeof showView === "function") showView("overview");
    return;
  }
  if (typeof showView === "function") {
    event.preventDefault();
    showView(viewKey);
  }
}, true);

// === OWNER_SEARCH_SCOPE_V1 ===
document.addEventListener("input", (e) => {
  if (e.target?.id !== "ownerSearchInput") return;
  if (activeSession?.role === "owner") {
    const me = Array.isArray(typeof owners !== "undefined" ? owners : null)
      ? owners.find((o) => String(o.id) === String(activeSession.ownerId)) : null;
    if (me) e.target.value = me.identityNumber || [me.firstName, me.lastName].filter(Boolean).join(" ");
  }
}, true);
function showView(name) {
  const cleanName = String(name || "").replace(/^view-/, "").trim();
  const isStaff = activeSession?.role === "staff";
  if (isStaff) document.body.dataset.staffLoggedIn = "1";
  else delete document.body.dataset.staffLoggedIn;
  if (activeSession?.role === "owner" && typeof ownerAllowedViews !== "undefined" && ownerAllowedViews.size && !ownerAllowedViews.has(cleanName)) {
    name = ownerAllowedViews.has("overview") ? "overview" : "manual-calculator";
  }
  if (isStaff) document.body.dataset.staffLoggedIn = "1";
  if (!activeSession && !isStaff) return;

  const viewAliases = {
    owners: ["view-owners", "ownersView", "ownersSection", "heirsListingPanel"],
    settlement: ["view-settlement", "settlementView", "view-preference-results"],
    preferences: ["view-preferences", "preferencesView", "view-preference-results"],
    "cash-only": ["view-cash-only"],
    "manual-calculator": ["view-manual-calculator"],
    "preference-results": ["view-preference-results"]
  };

  const allViews = Array.from(document?.querySelectorAll("section.view, [id^='view-']") || []);
  const candidateIds = viewAliases[cleanName] || [`view-${cleanName}`];
  let target = null;
  for (const id of candidateIds) {
    const el = document.getElementById(id);
    if (el) { target = el; break; }
  }
  if (!target) {
    target = document.querySelector(`[data-view-panel='${cleanName}']`)
      || allViews.find((v) => v.classList.contains("active"))
      || allViews[0]
      || null;
  }
  if (!target) return;

  allViews.forEach((item) => {
    const isMatch = item === target;
    if (item?.classList) item.classList.toggle("active", isMatch);
    if (item) item.hidden = !isMatch;
    if (item?.style) item.style.display = isMatch ? "" : "none";
  });

  if (typeof navButtons !== "undefined" && navButtons) {
    navButtons.forEach((button) => {
      const active = button?.dataset?.view === cleanName;
      if (button?.classList) button.classList.toggle("active", active);
      if (button) {
        if (active) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
      }
    });
  }
  if (typeof breadcrumbCurrent !== "undefined" && breadcrumbCurrent && typeof viewNames !== "undefined") {
    const resolvedKey = target.id && target.id.startsWith("view-") ? target.id.slice(5) : cleanName;
    breadcrumbCurrent.textContent = viewNames[resolvedKey] || viewNames[cleanName] || "";
  }
  try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (_) {}

  if (cleanName === "owners") {
    const heirsListingPanel = document.querySelector("#heirsListingPanel");
    if (heirsListingPanel) {
      heirsListingPanel.hidden = false;
      if (typeof renderHeirsListing === "function") renderHeirsListing();
    }
  }
}
function showLoginFeedback(role, message) {
  const feedback = role === "staff" ? staffLoginFeedback : ownerLoginFeedback;
  if (typeof feedback !== "undefined" && feedback) feedback.textContent = message;
  if (feedback) feedback.hidden = !message;
}

function showLoginForm(role) {
  const isStaff = role === "staff";
  const roleBox = document.getElementById("loginRoleActions") || document.getElementById("loginRoleButtons");
  const panel = document.getElementById("loginFormPanel");
  const oForm = document.getElementById("ownerLoginForm");
  const sForm = document.getElementById("staffLoginForm");
  const title = document.getElementById("loginPanelTitle");
  if (roleBox) { roleBox.hidden = true; roleBox.style.display = "none"; }
  if (panel) { panel.hidden = false; panel.style.display = ""; }
  if (oForm) { oForm.hidden = isStaff; oForm.style.display = isStaff ? "none" : ""; }
  if (sForm) { sForm.hidden = !isStaff; sForm.style.display = !isStaff ? "none" : ""; }
  if (title) title.textContent = isStaff ? "Personel girişi" : "Hak sahibi girişi";
  showLoginFeedback("owner", "");
  showLoginFeedback("staff", "");
  const activeForm = isStaff ? sForm : oForm;
  const firstInp = activeForm && activeForm.querySelector ? activeForm.querySelector("input") : null;
  if (firstInp) setTimeout(() => firstInp.focus(), 10);
}

function showLoginChoices() {
  const oForm = document.getElementById("ownerLoginForm");
  const sForm = document.getElementById("staffLoginForm");
  const panel = document.getElementById("loginFormPanel");
  const roleBox = document.getElementById("loginRoleActions") || document.getElementById("loginRoleButtons");
  const title = document.getElementById("loginPanelTitle");
  if (oForm && oForm.reset) oForm?.reset();
  if (sForm && sForm.reset) sForm?.reset();
  showLoginFeedback("owner", "");
  showLoginFeedback("staff", "");
  if (oForm) { oForm.hidden = true; oForm.style.display = "none"; }
  if (sForm) { sForm.hidden = true; sForm.style.display = "none"; }
  if (panel) { panel.hidden = true; panel.style.display = "none"; }
  if (roleBox) { roleBox.hidden = false; roleBox.style.display = ""; }
  if (title) title.textContent = "Giriş türünü seçin";
}

function getOwnerParcelKeys(owner) {
  return new Set(getOwnerParcels(owner).map((parcel) => {
    const ada = String(parcel.ada || "").trim().toUpperCase();
    const parcelNumber = String(parcel.parcel || "").trim().toUpperCase();
    return ada && parcelNumber ? `${ada}:${parcelNumber}` : "";
  }).filter(Boolean));
}

function getAccessibleOwnerIds(ownerId) {
  const owner = owners.find((candidate) => candidate.id === ownerId);
  if (!owner) return new Set();
  const accessibleIds = new Set([owner.id]);
  if (activeSession?.role === "owner") {
    const ownerECodes = new Set(
      getOwnerInterests(owner)
        .map((item) => String(item.buildingCode || "").trim().toUpperCase())
        .filter((code) => code.startsWith("E"))
    );
    if (!ownerECodes.size) return accessibleIds;
    owners.forEach((candidate) => {
      if (candidate.id === owner.id) return;
      const sharesECode = getOwnerInterests(candidate).some((candidateInterest) => {
        const code = String(candidateInterest.buildingCode || "").trim().toUpperCase();
        return code.startsWith("E") && ownerECodes.has(code);
      });
      if (sharesECode) accessibleIds.add(candidate.id);
    });
    return accessibleIds;
  }
  const ownerInterests = getOwnerInterests(owner);
  const ownerParcelKeys = getOwnerParcelKeys(owner);
  owners.forEach((candidate) => {
    if (candidate.id === owner.id) return;
    const candidateParcelKeys = getOwnerParcelKeys(candidate);
    const sharesParcel = [...candidateParcelKeys].some((parcelKey) => ownerParcelKeys.has(parcelKey));
    const sharesAccessGroup = sharesParcel || getOwnerInterests(candidate).some((candidateInterest) =>
      ownerInterests.some((ownerInterest) => {
        const ownerCode = String(ownerInterest.buildingCode || "").trim().toUpperCase();
        const candidateCode = String(candidateInterest.buildingCode || "").trim().toUpperCase();
        return Boolean(ownerCode && ownerCode === candidateCode);
      })
    );
    if (sharesAccessGroup) accessibleIds.add(candidate.id);
  });
  return accessibleIds;
}

function clearPreferenceSearchState() {
  selectedPreferenceOwnerId = null;
  preferenceGroupSelections = new Map();
  preferenceGroupPickerOpen = new Set();
  renderedPreferenceSubjects = new Map();
  preferenceSearchForm?.reset();
  preferenceSearchResults?.replaceChildren();
  if (preferenceSearchResults) preferenceSearchResults.hidden = true;
  selectedPreferenceOwner?.replaceChildren();
  if (selectedPreferenceOwner) selectedPreferenceOwner.hidden = true;
  if (preferenceFeedback) preferenceFeedback.hidden = true;
}

showStaffLoginButton?.addEventListener("click", () => showLoginForm("staff"));
showOwnerLoginButton?.addEventListener("click", () => showLoginForm("owner"));
backToLoginChoicesButton?.addEventListener("click", showLoginChoices);

function applyDemoSession(session) {
  try { if (typeof updateProjectGalleryPermissions === "function") setTimeout(updateProjectGalleryPermissions, 0); } catch (_) {}
  try { if (session.role === "owner" && typeof clearPreferenceSearchState === "function") clearPreferenceSearchState(); } catch (_) {}
  activeSession = session;
  try { syncRoleShellUI(session); } catch (_) {}

  const ls = document.getElementById("loginScreen") || (typeof loginGate !== "undefined" ? loginGate : null);
  if (ls) {
    if (ls) ls.hidden = true;
    ls.setAttribute("hidden", "");
    ls.style.display = "none";
  }

  document?.querySelectorAll("aside, nav, header, .sidebar, .app-sidebar, .topbar, .app-header, .shell, .app-shell, .layout, .main-content").forEach((el) => {
    if (el.id === "loginScreen") return;
    if (el) el.hidden = false;
    el.removeAttribute("hidden");
    if (getComputedStyle(el).display === "none") {
      el.style.display = el.tagName === "ASIDE" || el.classList.contains("sidebar") ? "flex" : "block";
    }
  });

  const allowedViews = session.role === "staff"
    ? new Set(typeof viewNames !== "undefined" ? Object.keys(viewNames) : [])
    : (typeof ownerAllowedViews !== "undefined" ? ownerAllowedViews : new Set());

  if (typeof navButtons !== "undefined" && navButtons) {
    navButtons.forEach((button) => {
      if (button) button.hidden = allowedViews.size > 0 ? !allowedViews.has(button.dataset.view) : false;
      button.style.display = button.hidden ? "none" : "";
    });
  }
  document?.querySelectorAll("[data-navigate]").forEach((button) => {
    if (button) button.hidden = allowedViews.size > 0 ? !allowedViews.has(button.dataset.navigate) : false;
    button.style.display = button.hidden ? "none" : "";
  });

  if (typeof sidebarLabel !== "undefined" && sidebarLabel) {
    if (typeof sidebarLabel !== "undefined" && sidebarLabel) sidebarLabel.textContent = session.role === "staff" ? "PERSONEL MENÜSÜ" : "HAK SAHİBİ MENÜSÜ";
  }
  if (typeof currentSessionLabel !== "undefined" && currentSessionLabel) {
    if (typeof currentSessionLabel !== "undefined" && currentSessionLabel) currentSessionLabel.textContent = session.role === "staff" ? "Personel oturumu" : "Hak sahibi oturumu";
  }
  if (typeof preferenceSearchInput !== "undefined" && preferenceSearchInput) {
    preferenceSearchInput.placeholder = session.role === "staff"
      ? "Hak sahibini aray?n"
      : "Kendi ad?n?z? veya TC numaran?z? yaz?n";
  }

  if (session.role === "owner") {
    const owner = Array.isArray(owners) ? owners.find((candidate) => candidate.id === session.ownerId) : null;
    if (owner) {
      if (typeof overviewGreeting !== "undefined" && overviewGreeting) {
        if (typeof overviewGreeting !== "undefined" && overviewGreeting) overviewGreeting.textContent = `${owner.firstName} ${owner.lastName || ""}`.trim();
      }
      selectedPreferenceOwnerId = owner.id;
      if (typeof renderSelectedPreferenceOwner === "function") renderSelectedPreferenceOwner(owner);
    }
  } else if (typeof overviewGreeting !== "undefined" && overviewGreeting) {
    if (typeof overviewGreeting !== "undefined" && overviewGreeting) overviewGreeting.textContent = "PERSONEL BİLGİ PANELİ";
  }

  try { if (typeof syncTcAssignmentMenuAndView === "function") syncTcAssignmentMenuAndView(); } catch (_) {}
  const preferred = document.getElementById("view-overview")
    ? "overview"
    : (document.getElementById("view-owners") ? "owners" : "documents");
  try { if (typeof showView === "function") showView(preferred); } catch (_) {}
}

function startDemoSession(session) {
  try {
    sessionStorage.setItem(demoSessionStorageKey, JSON.stringify(session));
  } catch (error) {
    showLoginFeedback(session.role, "Demo oturumu başlatılamadı. Tarayıcı oturum depolamasına erişilemiyor.");
    console.error("Demo oturumu kaydedilemedi:", error);
    return;
  }
  showLoginFeedback("owner", "");
  showLoginFeedback("staff", "");
  applyDemoSession(session);
}

function restoreDemoSession() {
  let session;
  try {
    const storedSession = sessionStorage.getItem(demoSessionStorageKey);
    if (!storedSession) return;
    session = JSON.parse(storedSession);
  } catch (error) {
    showLoginFeedback("owner", "Demo oturumu okunamadı. Lütfen yeniden giriş yapın.");
    console.error("Demo oturumu okunamadı:", error);
    return;
  }

  const isValidStaffSession = session?.role === "staff";
  const isValidOwnerSession = session?.role === "owner" &&
    owners.some((owner) => owner.id === session.ownerId);
  if (isValidStaffSession || isValidOwnerSession) {
    applyDemoSession(session);
    return;
  }

  try {
    sessionStorage.removeItem(demoSessionStorageKey);
  } catch (error) {
    showLoginFeedback("owner", "Geçersiz demo oturumu temizlenemedi. Tarayıcı oturum depolamasını kontrol edin.");
    console.error("Geçersiz demo oturumu kaldırılamadı:", error);
  }
}

ownerLoginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = ownerLoginForm.elements.username.value.trim();
  const password = ownerLoginForm.elements.password.value.trim();
  const hashedPassword = hashPassword(password);
  const byTc = /^\d{11}$/.test(username)
    ? owners.filter((owner) => String(owner.identityNumber || "").replace(/\D/g, "") === username)
    : [];
  const validOwnerPass = password === username || hashedPassword === hashPassword("12345678901");
  if (!validOwnerPass || byTc.length === 0) {
    showLoginFeedback("owner", "Giriş bilgileri doğrulanamadı. Kullanıcı adı ve parola olarak kayıtlı 11 haneli TC numaranızı girin.");
    return;
  }
  const matchedOwner = byTc[0];
  startDemoSession({ role: "owner", ownerId: matchedOwner.id });
});

staffLoginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = staffLoginForm.elements.username.value.trim().toLocaleLowerCase("tr-TR");
  const password = staffLoginForm.elements.password.value.trim();
  const hashedPassword = hashPassword(password);
  if (username !== demoPersonnelCredentials.username || hashedPassword !== demoPersonnelCredentials.password) {
    showLoginFeedback("staff", "Personel kullanıcı adı veya parolası hatalı.");
    return;
  }
  startDemoSession({ role: "staff" });
});

logoutButton?.addEventListener("click", () => {
  try {
    sessionStorage.removeItem(demoSessionStorageKey);
    sessionStorage.clear();
    localStorage.clear();
  } catch (error) {
    if (currentSessionLabel) currentSessionLabel.textContent = "Oturum kapatılamadı";
    console.error("Demo oturumu kapatılamadı:", error);
  }
  activeSession = null;
  if (typeof clearPreferenceSearchState === "function") clearPreferenceSearchState();
  if (typeof appShell !== "undefined" && appShell) appShell.hidden = true;
  const ls = document.getElementById("loginScreen") || (typeof loginGate !== "undefined" ? loginGate : null);
  if (ls) {
    if (ls) ls.hidden = false;
    ls.removeAttribute("hidden");
    ls.style.display = "flex";
  }
  if (typeof showLoginChoices === "function") showLoginChoices();
  try { window.name = "LOGGED_OUT"; sessionStorage.setItem("skipAutoStaffLogin", "1"); } catch (_) {}
  location.reload();
});

function openProjectGalleryDatabase() {
  if (!("indexedDB" in window)) return Promise.reject(new Error("Bu tarayıcı yerel görsel depolamayı desteklemiyor."));
  if (projectGalleryDatabasePromise) return projectGalleryDatabasePromise;

  projectGalleryDatabasePromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(projectGalleryDatabaseName, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains("images")) {
        request.result.createObjectStore("images", { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Görsel deposu açılamadı."));
    request.onblocked = () => reject(new Error("Görsel deposu başka bir sekmede güncelleniyor. Sekmeyi kapatıp yeniden deneyin."));
  }).catch((error) => {
    projectGalleryDatabasePromise = null;
    throw error;
  });

  return projectGalleryDatabasePromise;
}

function getProjectImages() {
  return openProjectGalleryDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readonly");
    const request = transaction.objectStore("images").getAll();
    request.onsuccess = () => resolve(request.result.sort((left, right) => right.createdAt - left.createdAt));
    request.onerror = () => reject(request.error || new Error("Proje görselleri okunamadı."));
  }));
}

function saveProjectImages(files) {
  return openProjectGalleryDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    const store = transaction.objectStore("images");
    files.forEach((file, index) => {
      store.put({
        id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2)}`,
        name: file.name,
        blob: file,
        createdAt: Date.now() + index
      });
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Görseller kaydedilemedi."));
    transaction.onabort = () => reject(transaction.error || new Error("Görseller kaydedilemedi."));
  }));
}

function removeProjectImage(id) {
  return openProjectGalleryDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    transaction.objectStore("images").delete(id);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Görsel silinemedi."));
    transaction.onabort = () => reject(transaction.error || new Error("Görsel silinemedi."));
  }));
}

function showProjectGalleryFeedback(message, isError = false) {
  if (typeof projectGalleryFeedback !== "undefined" && projectGalleryFeedback) projectGalleryFeedback.textContent = message;
  if (typeof projectGalleryFeedback !== "undefined" && projectGalleryFeedback && projectGalleryFeedback.classList) projectGalleryFeedback.classList.toggle("error", isError);
  if (projectGalleryFeedback) projectGalleryFeedback.hidden = !message;
}

function isStaffGalleryAllowed() {
  try {
    const raw = sessionStorage.getItem(demoSessionStorageKey);
    return Boolean(raw && JSON.parse(raw)?.role === "staff");
  } catch {
    return false;
  }
}

function updateProjectGalleryPermissions() { if (typeof projectImageInput === "undefined") return;
  const canManage = isStaffGalleryAllowed();
  const uploadLabel = document.querySelector('label[for="projectImageInput"]');
  const actions = document.querySelector(".project-gallery-actions");
  const note = document.querySelector(".project-gallery-note");
  if (uploadLabel) {
    if (uploadLabel) uploadLabel.hidden = !canManage;
    uploadLabel.style.display = canManage ? "" : "none";
  }
  if (actions) actions.hidden = !canManage;
  if (projectImageInput) projectImageInput.disabled = !canManage;
  if (note) {
    note.textContent = canManage
      ? "Konut ve çevre düzenlemesi görsellerini buradan ekleyebilirsiniz. Görseller bu tarayıcıda saklanır; bir sunucuya otomatik yüklenmez."
      : "Proje görselleri yalnızca yetkili personel tarafından yüklenebilir.";
  }
  document?.querySelectorAll(".project-image-remove").forEach((btn) => {
    if (btn) btn.hidden = !canManage;
  });
}

function _unused_updateProjectGalleryPermissions() {
  const canManage = isStaffGalleryAllowed();
  const actions = document.querySelector(".project-gallery-actions");
  const note = document.querySelector(".project-gallery-note");
  if (actions) actions.hidden = !canManage;
  if (projectImageInput) projectImageInput.disabled = !canManage;
  if (note) {
    note.textContent = canManage
      ? "Konut ve çevre düzenlemesi görsellerini buradan ekleyebilirsiniz. Görseller bu tarayıcıda saklanır; bir sunucuya otomatik yüklenmez."
      : "Proje görselleri yalnızca yetkili personel tarafından yüklenebilir.";
  }
  document?.querySelectorAll(".project-image-remove").forEach((btn) => {
    if (btn) btn.hidden = !canManage;
  });
}

function renderProjectGallery(images) {
  projectGalleryObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  projectGalleryObjectUrls = [];
  projectGallery?.replaceChildren();

  if (!images.length) {
    const emptyState = document.createElement("div");
    emptyState.className = "project-gallery-empty";
    if (typeof emptyState !== "undefined" && emptyState) emptyState.textContent = isStaffGalleryAllowed() ? "Henüz proje görseli eklenmedi. Görselleri yükle düğmesini kullanabilirsiniz." : "Henüz proje görseli eklenmedi.";
    projectGallery?.append(emptyState);
    return;
  }

  images.forEach((image) => {
    const card = document.createElement("article");
    card.className = "project-image-card";
    const preview = document.createElement("img");
    const objectUrl = URL.createObjectURL(image.blob);
    projectGalleryObjectUrls.push(objectUrl);
    preview.src = objectUrl;
    preview.alt = image.name;
    preview.loading = "lazy";

    const footer = document.createElement("div");
    footer.className = "project-image-footer";
    const name = document.createElement("span");
    name.className = "project-image-name";
    if (typeof name !== "undefined" && name) name.textContent = image.name;
    name.title = image.name;
    const removeButton = document.createElement("button");
    removeButton.className = "project-image-remove";
    removeButton.type = "button";
    removeButton.dataset.removeImage = image.id;
    removeButton.setAttribute("aria-label", `${image.name} görselini kaldır`);
    if (typeof removeButton !== "undefined" && removeButton) removeButton.textContent = "Kaldır";
    if (isStaffGalleryAllowed()) footer?.append(name, removeButton); else footer?.append(name);
    card?.append(preview, footer);
    projectGallery?.append(card);
  });
}

async function loadProjectGallery() {
  updateProjectGalleryPermissions();
  try {
    renderProjectGallery(await getProjectImages());
  } catch (error) {
    showProjectGalleryFeedback(`Proje görselleri yüklenemedi: ${error.message}`, true);
    console.error("Proje görselleri okunamadı:", error);
  }
}

projectImageInput?.addEventListener("change", async () => {
  if (!isStaffGalleryAllowed()) { projectImageInput.value = ""; return; }
  const files = [...projectImageInput.files];
  if (!files.length) return;
  if (files.some((file) => !file.type.startsWith("image/"))) {
    showProjectGalleryFeedback("Yalnızca görsel dosyaları yükleyebilirsiniz.", true);
    projectImageInput.value = "";
    return;
  }

  try {
    await saveProjectImages(files);
    renderProjectGallery(await getProjectImages());
    showProjectGalleryFeedback(`${files.length} görsel kaydedildi.`, false);
  } catch (error) {
    showProjectGalleryFeedback(`Görseller kaydedilemedi: ${error.message}`, true);
    console.error("Proje görselleri kaydedilemedi:", error);
  } finally {
    projectImageInput.value = "";
  }
});

projectGallery?.addEventListener("click", async (event) => {
  if (!isStaffGalleryAllowed()) return;
  const button = event.target.closest("[data-remove-image]");
  if (!button) return;

  try {
    await removeProjectImage(button.dataset.removeImage);
    renderProjectGallery(await getProjectImages());
    showProjectGalleryFeedback("Görsel kaldırıldı.", false);
  } catch (error) {
    showProjectGalleryFeedback(`Görsel kaldırılamadı: ${error.message}`, true);
    console.error("Proje görseli kaldırılamadı:", error);
  }
});

const seenNav = new Set();
[...navButtons, ...document?.querySelectorAll("[data-navigate]")].forEach((button) => {
  if (seenNav.has(button)) return;
  seenNav.add(button);
  button.addEventListener("click", () => {
    const nextView = button.dataset.view || button.dataset.navigate;
    if (nextView) showView(nextView);
  });
});

menuToggle?.addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function getOwnerParcels(owner) {
  if (Array.isArray(owner.parcels)) return owner.parcels;
  if (owner.blockNumber || owner.parcelNumber || owner.totalBlockArea) {
    return [{
      ada: owner.blockNumber || "",
      parcel: owner.parcelNumber || "",
      totalArea: owner.totalBlockArea || ""
    }];
  }
  return [];
}

function getOwnerInterests(owner) {
  if (Array.isArray(owner.interests) && owner.interests.length) return owner.interests;
  return [{
    buildingCode: owner.buildingCode || "",
    landArea: owner.landArea || "",
    constructionArea: owner.constructionArea || "",
    participationNumber: owner.participationNumber || ""
  }];
}

function getOwnerLandArea(owner) {
  return getOwnerInterests(owner).reduce((sum, interest) => sum + (Number(interest.landArea) || 0), 0);
}

function getOwnerConstructionArea(owner) {
  return getOwnerInterests(owner).reduce((sum, interest) => sum + (Number(interest.constructionArea) || 0), 0);
}

function normalizeParticipationNumber(value) {
  const numericValue = Number(value);
  return Number.isInteger(numericValue) && numericValue > 0 ? String(numericValue) : "";
}

function getAcodeInterests(owner) {
  return getOwnerInterests(owner).filter((interest) =>
    String(interest.buildingCode || "").trim().toUpperCase().startsWith("A")
  );
}

function renderAcodeParticipationWarning(owner) {
  const interests = getAcodeInterests(owner);
  if (!interests.length) return "";

  const properties = [...new Set(interests.map((interest) => {
    const code = String(interest.buildingCode || "").trim().toUpperCase();
    const participationNumber = normalizeParticipationNumber(interest.participationNumber);
    return participationNumber ? `${code} · İştirak no ${participationNumber}` : code;
  }))];
  return `<div class="participation-warning"><strong>İştirakli arsa uyarısı</strong><p>İştirak bozdurup müşterek durumuna geçmesi gerekmektedir.</p><small>${escapeHTML(properties.join(" · "))}</small></div>`;
}

function getSettlementEligibility() {
  const groupedInterests = new Map();
  const individualInterests = [];
  const interestRows = owners.flatMap((owner) => getOwnerInterests(owner).map((interest, index) => {
    const landArea = Math.max(0, Number(interest.landArea) || 0);
    const buildingCode = String(interest.buildingCode || "").trim().toUpperCase();
    const participationNumber = normalizeParticipationNumber(interest.participationNumber);
    return {
      owner,
      interest,
      index,
      key: `${owner.id}:${index}`,
      buildingCode,
      participationNumber,
      landArea,
      landRight: roundedArea(landArea * calculationSettings.conversionRate)
    };
  }));

  interestRows.forEach((row) => {
    if (row.landRight < minimumIndividualEntitlement && row.buildingCode.startsWith("E") && row.participationNumber) {
      const groupKey = `${row.buildingCode}:${row.participationNumber}`;
      if (!groupedInterests.has(groupKey)) groupedInterests.set(groupKey, []);
      groupedInterests.get(groupKey).push(row);
    } else {
      individualInterests.push(row);
    }
  });

  const byInterestKey = new Map();
  const units = [];
  const addUnit = (members, mayCombine) => {
    const memberOwnerIds = new Set(members.map((member) => member.owner.id));
    const isCombined = mayCombine && memberOwnerIds.size > 1;
    const landArea = members.reduce((sum, member) => sum + member.landArea, 0);
    const unit = {
      members,
      memberCount: memberOwnerIds.size,
      isCombined,
      buildingCode: members[0].buildingCode,
      participationNumber: members[0].participationNumber,
      landArea: roundedArea(landArea),
      landRight: roundedArea(landArea * calculationSettings.conversionRate),
      primaryInterestKey: members[0].key
    };
    unit.canChooseHousing = unit.landRight >= minimumIndividualEntitlement;
    members.forEach((member) => byInterestKey.set(member.key, unit));
    units.push(unit);
  };

  individualInterests.forEach((interest) => addUnit([interest], false));
  groupedInterests.forEach((members) => addUnit(members, true));

  return { interestRows, units, byInterestKey };
}

function getStructureStatus(owner) {
  if (owner.structureStatus === "present" || owner.structureStatus === "absent") return owner.structureStatus;
  if (owner.constructionPermit === "yes") return "present";
  return getPositiveNumber(owner.constructionArea) ? "present" : "unknown";
}

function formatArea(value) {
  const numericValue = Number(value);
  return Number.isFinite(numericValue)
    ? numericValue.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : String(value);
}

function roundedArea(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function formatMoney(value) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2
  }).format(value);
}

function normalizeSearchText(value) {
  return String(value)
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .trim();
}

function showCalculationFeedback(message, isError) {
  if (typeof calculationFeedback !== "undefined" && calculationFeedback) calculationFeedback.textContent = message;
  if (typeof calculationFeedback !== "undefined" && calculationFeedback && calculationFeedback.classList) calculationFeedback.classList.toggle("error", Boolean(isError));
  if (calculationFeedback) calculationFeedback.hidden = false;
}

function loadCalculationSettings() {
  try {
    const storedSettings = localStorage.getItem(calculationSettingsKey);
    if (storedSettings) {
      const parsedSettings = JSON.parse(storedSettings);
      calculationSettings = { ...defaultCalculationSettings, ...parsedSettings, conversionRate: 0.67 };
    }
  } catch (error) {
    showCalculationFeedback("Hesaplama değerleri okunamadı. Varsayılan konut alanları kullanılıyor.", true);
    console.error("Hesaplama değerleri yüklenemedi:", error);
  }

  if (calculationSettingsForm && calculationSettingsForm.elements) {
    calculationSettingsForm.elements.twoRoomArea.value = calculationSettings.twoRoomArea;
    calculationSettingsForm.elements.threeRoomArea.value = calculationSettings.threeRoomArea;
    calculationSettingsForm.elements.housingUnitPrice.value = calculationSettings.housingUnitPrice;
    calculationSettingsForm.elements.additionalUnitPrice.value = calculationSettings.additionalUnitPrice;
    calculationSettingsForm.elements.landUnitValue.value = calculationSettings.landUnitValue;
  }
}

function getPositiveNumber(value) {
  const numericValue = Number(value);
  return Number.isFinite(numericValue) && numericValue > 0 ? numericValue : null;
}

function getHousingAllocation(landRight, allowUnderThresholdTwoRoom = false) {
  const twoRoomArea = getPositiveNumber(calculationSettings.twoRoomArea) || Number(defaultCalculationSettings.twoRoomArea);
  const threeRoomArea = getPositiveNumber(calculationSettings.threeRoomArea) || Number(defaultCalculationSettings.threeRoomArea);
  if (landRight < minimumIndividualEntitlement) {
    if (allowUnderThresholdTwoRoom) {
      return {
        allocations: [{ label: "2+1", count: 1, area: twoRoomArea }],
        totalHousingArea: twoRoomArea,
        borrowingArea: roundedArea(Math.max(0, twoRoomArea - landRight)),
        remainingArea: 0
      };
    }
    return { allocations: [], totalHousingArea: 0, borrowingArea: 0, remainingArea: roundedArea(landRight) };
  }

  const threeRoomCount = landRight >= 70
    ? Math.floor(roundedArea(landRight - 70) / threeRoomArea) + 1
    : 0;
  const remainingAfterThreeRoom = roundedArea(landRight - threeRoomCount * threeRoomArea);
  const twoRoomCount = remainingAfterThreeRoom >= minimumIndividualEntitlement
    ? Math.floor(roundedArea(remainingAfterThreeRoom - minimumIndividualEntitlement) / twoRoomArea) + 1
    : 0;
  const allocations = [
    ...(threeRoomCount > 0 ? [{ label: "3+1", count: threeRoomCount, area: threeRoomArea }] : []),
    ...(twoRoomCount > 0 ? [{ label: "2+1", count: twoRoomCount, area: twoRoomArea }] : [])
  ];
  const totalHousingArea = roundedArea(allocations.reduce((total, item) => total + item.count * item.area, 0));
  const borrowingArea = roundedArea(Math.max(0, totalHousingArea - landRight));
  const remainingArea = roundedArea(Math.max(0, landRight - totalHousingArea));
  return { allocations, totalHousingArea, borrowingArea, remainingArea };
}

function getPreferenceAllocation(landRight, subject) {
  const isEProperty = (subject?.rows || []).some((row) => row.buildingCode.startsWith("E")) ||
    (subject?.memberSignatures || []).some((signature) => String(signature.buildingCode || "").startsWith("E"));
  return getHousingAllocation(landRight, isEProperty);
}

function compareHousingOption(totalRight, unitArea, unitPrice, label) {
  const balance = roundedArea(totalRight - unitArea);
  let balanceLabel;
  let balanceClass = "";

  if (balance < 0) {
    balanceLabel = `Borçlanılacak brüt alan: ${formatArea(Math.abs(balance))} m²`;
    balanceClass = "entitlement-borrow";
  } else if (balance > 0) {
    balanceLabel = `Kalan brüt hak: ${formatArea(balance)} m²`;
    balanceClass = "entitlement-credit";
  } else {
    balanceLabel = "Brüt alan hakkı konut alanına eşit.";
  }

  let financialDetail = "Birim fiyat girilmedi; yalnızca m² farkı gösteriliyor.";
  if (balance < 0 && unitPrice) {
    financialDetail = `Yaklaşık borç: ${formatMoney(Math.abs(balance) * unitPrice)} (şerefiye/endeks hariç).`;
  } else if (balance > 0 && getPositiveNumber(calculationSettings.landUnitValue)) {
    const landEquivalent = balance / calculationSettings.conversionRate;
    financialDetail = `Yaklaşık alacak: ${formatMoney(landEquivalent * Number(calculationSettings.landUnitValue))} (şerefiye/endeks hariç).`;
  }

  let additionalHomeDetail = "";
  const additionalUnitPrice = getPositiveNumber(calculationSettings.additionalUnitPrice);
  if (balance > 50) {
    const additionalBalance = roundedArea(balance - Number(calculationSettings.twoRoomArea));
    const additionalCost = additionalBalance < 0 && additionalUnitPrice
      ? ` Ek borç yaklaşık ${formatMoney(Math.abs(additionalBalance) * additionalUnitPrice)}.`
      : "";
    additionalHomeDetail = `<small>Kalan hak 50 m²’yi aşıyor: mevcut bağımsız bölüm sayısı ve idare onayı koşuluyla 1 ek 2+1 talebi mümkün.${additionalCost}</small>`;
  } else if (balance > 0) {
    additionalHomeDetail = "<small>Kalan hak 50 m²’yi aşmadığından 10.10’a göre ek konut talep edilemez.</small>";
  }

  return `<td><strong>${label}: ${formatArea(unitArea)} m²</strong><small class="${balanceClass}">${balanceLabel}</small><small>${escapeHTML(financialDetail)}</small>${additionalHomeDetail}</td>`;
}

function getChoiceLabel(unit) {
  return unit.canChooseHousing ? "Konut veya nakit" : "Yalnız nakit";
}

function renderSettlementEligibility(eligibility) {
  if (!window.__settlementFilterState) {
    window.__settlementFilterState = {
      statusMode: "all", // "all" | "with_istirak" | "without_istirak"
      query: "",
      selectedKey: ""
    };
  }
  const st = window.__settlementFilterState;

  const ownersByProperty = new Map();
  eligibility.interestRows.forEach((row) => {
    if (!row.buildingCode.startsWith("E")) return;
    if (!ownersByProperty.has(row.buildingCode)) ownersByProperty.set(row.buildingCode, new Set());
    ownersByProperty.get(row.buildingCode).add(row.owner.id);
  });

  const qNorm = (st.query || "").trim().toLocaleLowerCase("tr-TR");
  const candidateUnits = eligibility.units.filter((unit) => {
    const code = String(unit.buildingCode || "").trim();
    if (!code.toUpperCase().startsWith("E")) return false;
    const hasIstirak = Boolean(String(unit.participationNumber || "").trim());
    if (st.statusMode === "with_istirak" && !hasIstirak) return false;
    if (st.statusMode === "without_istirak" && hasIstirak) return false;
    if (qNorm) {
      const codeMatch = code.toLocaleLowerCase("tr-TR").includes(qNorm);
      const istMatch = String(unit.participationNumber || "").toLocaleLowerCase("tr-TR").includes(qNorm);
      if (!codeMatch && !istMatch) return false;
    }
    return true;
  });

  const hasSearchOrFilter = st.statusMode !== "all" || qNorm.length > 0;
  const optionItems = candidateUnits.slice(0, 60).map((unit, idx) => {
    const istText = unit.participationNumber ? `İştirak no ${unit.participationNumber}` : "İştirak no yok";
    const key = `${unit.buildingCode}__${unit.participationNumber || "NONE"}__${idx}`;
    const ownerNames = [...new Map(unit.members.map((m) => [m.owner.id, `${m.owner.firstName} ${m.owner.lastName}`.trim()])).values()].join(", ");
    return `<button type="button" class="secondary-button settlement-pick-btn${st.selectedKey === key ? " active" : ""}" data-settlement-key="${escapeHTML(key)}" data-building-code="${escapeHTML(unit.buildingCode)}" data-istirak="${escapeHTML(unit.participationNumber || "")}">
      <strong>${escapeHTML(unit.buildingCode)}</strong> · ${escapeHTML(istText)} · ${unit.memberCount} kişi
      <small style="display:block;opacity:.8;">${escapeHTML(ownerNames)}</small>
    </button>`;
  }).join("");

  const searchPickerMarkup = hasSearchOrFilter
    ? (optionItems
        ? `<div class="settlement-search-results" style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">${optionItems}</div>`
        : '<p class="settlement-empty" style="margin-top:10px;">Seçilen duruma ve E koduna uygun kayıt bulunamadı.</p>')
    : '<p class="settlement-empty" style="margin-top:10px;">Önce iştirak durumunu seçin veya E kodu yazıp arayın; sonuç seçildiğinde hak sahipleri görünür.</p>';

  const chosenUnit = st.selectedKey
    ? candidateUnits.find((unit, idx) => `${unit.buildingCode}__${unit.participationNumber || "NONE"}__${idx}` === st.selectedKey)
    : null;

  let selectedOwnersMarkup = "";
  if (chosenUnit) {
    const byOwner = new Map();
    chosenUnit.members.forEach((m) => {
      const cur = byOwner.get(m.owner.id) || { owner: m.owner, area: 0 };
      cur.area += Number(m.landArea) || 0;
      byOwner.set(m.owner.id, cur);
    });
    const rowsHtml = [...byOwner.values()].map(({ owner, area }) => {
      const fullName = `${owner.firstName || ""} ${owner.lastName || ""}`.trim();
      const tc = owner.identityNumber ? ` · TC: ${escapeHTML(owner.identityNumber)}` : "";
      const ist = chosenUnit.participationNumber ? `İştirak no ${escapeHTML(chosenUnit.participationNumber)}` : "İştirak numarası yok";
      return `<article class="settlement-group-card">
        <div class="settlement-group-heading"><strong>${escapeHTML(fullName)}</strong><span>${formatArea(area)} m² tapu payı</span></div>
        <p>${escapeHTML(chosenUnit.buildingCode)} · ${ist}${tc}</p>
        <span class="entitlement-status${chosenUnit.canChooseHousing ? "" : " ineligible"}">${getChoiceLabel(chosenUnit)}</span>
      </article>`;
    }).join("");
    selectedOwnersMarkup = `<div style="margin-top:14px;">
      <h4>Seçilen durumdaki hak sahipleri (${chosenUnit.buildingCode} · ${chosenUnit.participationNumber ? `İştirak no ${escapeHTML(chosenUnit.participationNumber)}` : "İştirak numarası yok"})</h4>
      <div class="settlement-group-list">${rowsHtml}</div>
    </div>`;
  }

  if (settlementEligibilityPanel) settlementEligibilityPanel.innerHTML = `<div class="panel-heading">
    <div><div class="panel-eyebrow">İŞTİRAK VE E KODU ARAMA</div><h3>İştirak ve hak sahibi sorgulama</h3></div>
  </div>
  <p class="settlement-rule-summary">Liste varsayılan olarak kapalıdır. İştirak numarası olanları veya olmayanları seçin, E koduna göre arayın ve listeden seçtiğiniz kaydın hak sahiplerini görüntüleyin.</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
    <button type="button" class="${st.statusMode === "with_istirak" ? "primary-button" : "secondary-button"}" data-istirak-mode="with_istirak">İştirak numarası olanlar</button>
    <button type="button" class="${st.statusMode === "without_istirak" ? "primary-button" : "secondary-button"}" data-istirak-mode="without_istirak">İştirak numarası olmayanlar</button>
    <button type="button" class="secondary-button" data-istirak-mode="all">Sıfırla</button>
  </div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
    <input id="settlementECodeSearchInput" type="search" autocomplete="off" placeholder="E kodu ara (ör. E136, E403)" value="${escapeHTML(st.query)}" style="flex:1;min-width:200px;padding:8px 10px;">
    <button type="button" class="primary-button" id="settlementECodeSearchBtn">E koduna göre ara</button>
  </div>
  ${searchPickerMarkup}
  ${selectedOwnersMarkup}`;
}

if (!window.__settlementFilterListenersBound) {
  window.__settlementFilterListenersBound = true;
  document.addEventListener("click", (ev) => {
    const modeBtn = ev.target.closest("[data-istirak-mode]");
    if (modeBtn) {
      if (!window.__settlementFilterState) window.__settlementFilterState = { statusMode: "all", query: "", selectedKey: "" };
      const nextMode = modeBtn.getAttribute("data-istirak-mode");
      window.__settlementFilterState.statusMode = nextMode === "all" ? "all" : nextMode;
      if (nextMode === "all") {
        window.__settlementFilterState.query = "";
      }
      window.__settlementFilterState.selectedKey = "";
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
      return;
    }

    if (ev.target.closest("#settlementECodeSearchBtn")) {
      const inp = document.querySelector("#settlementECodeSearchInput");
      if (!window.__settlementFilterState) window.__settlementFilterState = { statusMode: "all", query: "", selectedKey: "" };
      window.__settlementFilterState.query = inp ? inp.value.trim() : "";
      window.__settlementFilterState.selectedKey = "";
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
      return;
    }

    const pickBtn = ev.target.closest("[data-settlement-key]");
    if (pickBtn) {
      if (!window.__settlementFilterState) window.__settlementFilterState = { statusMode: "all", query: "", selectedKey: "" };
      window.__settlementFilterState.selectedKey = pickBtn.getAttribute("data-settlement-key") || "";
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" && ev.target && ev.target.id === "settlementECodeSearchInput") {
      ev.preventDefault();
      if (!window.__settlementFilterState) window.__settlementFilterState = { statusMode: "all", query: "", selectedKey: "" };
      window.__settlementFilterState.query = ev.target.value.trim();
      window.__settlementFilterState.selectedKey = "";
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
    }
  });
}

function renderCashOnlyPage(eligibility) {
  const cashOnlyUnits = eligibility.units.filter((unit) => !unit.canChooseHousing);
  const definiteCashUnits = cashOnlyUnits.filter((unit) => !unit.buildingCode.startsWith("E"));
  const definiteCashOwnerIds = new Set(definiteCashUnits.flatMap((unit) => unit.members.map((member) => member.owner.id)));
  if (cashOnlySummary) cashOnlySummary.innerHTML = `<div class="cash-only-metric"><span>Kesin nakit uzlaşması gereken hak sahibi</span><strong>${definiteCashOwnerIds.size}</strong></div>`;

  if (!cashOnlyUnits.length) {
    if (cashOnlyList) cashOnlyList.innerHTML = '<div class="cash-only-empty">Mevcut hesaplama değerleriyle nakit uzlaşması zorunlu hak sahibi bulunmuyor.</div>';
    return;
  }

  if (cashOnlyList) cashOnlyList.innerHTML = cashOnlyUnits.map((unit) => {
    const membersByOwner = new Map();
    unit.members.forEach((member) => {
      const current = membersByOwner.get(member.owner.id) || { owner: member.owner, landArea: 0 };
      current.landArea += member.landArea;
      membersByOwner.set(member.owner.id, current);
    });
    const membersMarkup = [...membersByOwner.values()]
      .sort((left, right) => `${left.owner.firstName} ${left.owner.lastName}`.localeCompare(`${right.owner.firstName} ${right.owner.lastName}`, "tr"))
      .map(({ owner, landArea }) => `<li><strong>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</strong><span>${formatArea(landArea)} m² tapu payı${owner.deceased ? " · Vefat kaydı" : ""}</span></li>`)
      .join("");
    const reason = unit.isCombined
      ? "Birleşik grubun toplam arsa hakkı 33,5 m² eşiğinin altında."
      : `Tek başına arsa hakkı 33,5 m² eşiğinin altında${unit.participationNumber ? "" : " ve iştirak numarası belirtilmemiş"}.`;
    const propertyLabel = unit.buildingCode || "Taşınmaz kodu belirtilmemiş";
    const participationLabel = unit.participationNumber
      ? `İştirak no ${unit.participationNumber}`
      : "İştirak no belirtilmemiş";
    const isEProperty = unit.buildingCode.startsWith("E");
    const buildingRule = isEProperty
      ? '<p class="cash-only-building-rule">KONUT UZLAŞILMASI İÇİN BERABER TERCİH YAPILMASI ZORUNLUDUR.</p>'
      : "";
    const statusLabel = isEProperty ? "Nakit-Birleşirse konut" : "Yalnız nakit";
    const statusClass = isEProperty ? " cash-if-combined" : " ineligible";
    const hasParticipationNo = Boolean(String(unit.participationNumber || "").trim());
    const participationWarning = hasParticipationNo
      ? '<div class="participation-warning"><strong>İştirakli arsa uyarısı</strong><p>İştirak bozdurup müşterek durumuna geçmesi gerekmektedir.</p></div>'
      : "";
    const jointBadge = !hasParticipationNo
      ? '<span class="entitlement-status" style="margin-left:6px;">Müşterek</span>'
      : "";

    return `<article class="cash-only-card">
      <div class="cash-only-card-heading"><div><strong>${escapeHTML(propertyLabel)}</strong><span>${escapeHTML(participationLabel)} · ${unit.memberCount} hak sahibi</span></div><div><span class="entitlement-status${statusClass}">${statusLabel}</span>${jointBadge}</div></div>
      <div class="cash-only-entitlement"><span>Toplam tapu arsa payı</span><strong>${formatArea(unit.landArea)} m²</strong><span>Birleşik / bireysel arsa hakkı</span><strong>${formatArea(unit.landRight)} m²</strong></div>
      ${buildingRule}
      ${participationWarning}
      <p class="cash-only-reason">${reason}</p>
      <ul>${membersMarkup}</ul>
    </article>`;
  }).join("");
}

function renderManualHousingResults() {
  const landArea = getPositiveNumber(manualHousingAreaInput.value);
  if (!landArea) {
    if (manualHousingResults) manualHousingResults.hidden = true;
    manualHousingResults?.replaceChildren();
    return;
  }

  const landRight = roundedArea(landArea * calculationSettings.conversionRate);
  const allocation = getHousingAllocation(landRight);
  const header = `<div class="manual-result-summary">
    <div><span>Girilen tapu arsa payı</span><strong>${formatArea(landArea)} m²</strong></div>
    <span class="rule-factor">× 0,67</span>
    <div><span>Arsa kaynaklı brüt hak</span><strong>${formatArea(landRight)} m²</strong></div>
  </div>`;

  if (!allocation.allocations.length) {
    if (manualHousingResults) manualHousingResults.innerHTML = `${header}<div class="manual-calculator-warning"><strong>Nakit uzlaşma</strong><p>Hesaplanan ${formatArea(landRight)} m² brüt hak, 33,5 m² altındadır; konut tercihi yapılamaz.</p></div>`;
    if (manualHousingResults) manualHousingResults.hidden = false;
    return;
  }

  const { allocations, totalHousingArea, borrowingArea, remainingArea } = allocation;
  const housingUnitPrice = getPositiveNumber(calculationSettings.housingUnitPrice);
  const allocationDescription = allocations.map((item) => `${item.label} × ${item.count}`).join(" → ");
  const financialSummary = borrowingArea === 0
    ? `Borçlanma yok.`
    : housingUnitPrice
      ? `Yaklaşık toplam borçlanma ${formatArea(borrowingArea)} m² için ${formatMoney(borrowingArea * housingUnitPrice)} (şerefiye/endeks hariç).`
      : `Toplam borçlanma ${formatArea(borrowingArea)} m² brüt alandır. TL tutarı için konut birim borçlanma bedeli girin.`;
  const remainingSummary = remainingArea > 0
    ? remainingArea < minimumIndividualEntitlement
      ? `<p>Kalan brüt hak: ${formatArea(remainingArea)} m². 33,5 m² eşiğinin altında kalan bu m² nakit olarak verilecektir.</p>`
      : `<p>Kalan brüt hak: ${formatArea(remainingArea)} m².</p>`
    : "";
  const allocationsMarkup = allocations.map((item, index) => `<article class="manual-housing-option">
    <div class="manual-housing-option-heading"><h3>${index + 1}. sırada ${item.label}</h3><span class="mini-tag">${item.count} adet</span></div>
    <div><span>Brüt birim alanı</span><strong>${formatArea(item.area)} m²</strong></div>
    <div><span>Ara toplam</span><strong>${formatArea(item.count * item.area)} m²</strong></div>
  </article>`).join("");

  if (manualHousingResults) manualHousingResults.innerHTML = `${header}<div class="manual-allocation-summary"><strong>Uygulanacak konut sıralaması</strong><p>${allocationDescription}</p><p>Toplam konut alanı: ${formatArea(totalHousingArea)} m². ${financialSummary}</p>${remainingSummary}</div><div class="manual-housing-options">${allocationsMarkup}</div>`;
  if (manualHousingResults) manualHousingResults.hidden = false;
}

function getPreferenceGroupDefinitions(eligibility) {
  const groups = new Map();
  const addRowToGroup = (id, label, row) => {
    if (!groups.has(id)) groups.set(id, { id, label, rows: [] });
    groups.get(id).rows.push(row);
  };

  eligibility.interestRows.forEach((row) => {
    const bCode = String(row.buildingCode || "").trim();
    const pNo = String(row.participationNumber || "").trim();
    const isECode = bCode.startsWith("E");

    if (isECode && bCode) {
      addRowToGroup(
        `group:e:${bCode}`,
        `${bCode} kodlu yapı`,
        row
      );
    }
    // İştirak numaralı paylar iştirak bozdurulmadan birlikte tercih grubu oluşturamaz.
  });

  const seenMemberships = new Set();
  return [...groups.values()].filter((group) => {
    if (new Set(group.rows.map((row) => row.owner.id)).size <= 1) return false;
    const membership = group.rows.map((row) => row.key).sort().join("|");
    if (seenMemberships.has(membership)) return false;
    seenMemberships.add(membership);
    return true;
  });
}

function getPreferenceOwnerStatus(owner, eligibility, analysis, scopeRows = eligibility.interestRows) {
  const ownerRows = scopeRows.filter((row) => row.owner.id === owner.id);
  return ownerRows.length && ownerRows.every((row) => analysis.coveredRows.has(row.key))
    ? "done"
    : "pending";
}

function renderPreferenceOwnerStatus(owner, eligibility, analysis, scopeRows) {
  const status = getPreferenceOwnerStatus(owner, eligibility, analysis, scopeRows);
  return `<span class="preference-owner-status ${status === "done" ? "preference-owner-done" : "preference-owner-pending"}">${status === "done" ? "Tercih yapıldı" : "Beklemede"}</span>`;
}

function getPreferenceGroupSubject(group, anchorOwner) {
  let selectedOwnerIds = preferenceGroupSelections.get(group.id);
  if (!selectedOwnerIds) {
    const anchorKeys = new Set(group.rows
      .filter((row) => row.owner.id === anchorOwner.id)
      .map((row) => row.key));
    const savedPreference = storedPreferences.find((preference) =>
      preference.mode === "group" &&
      (preference.groupBaseId === group.id || preference.id === group.id) &&
      preference.memberKeys.some((key) => anchorKeys.has(key))
    );
    selectedOwnerIds = savedPreference
      ? new Set(group.rows.filter((row) => savedPreference.memberKeys.includes(row.key)).map((row) => row.owner.id))
      : new Set([anchorOwner.id]);
  }

  const groupOwnerIds = new Set(group.rows.map((row) => row.owner.id));
  selectedOwnerIds = new Set([...selectedOwnerIds].filter((id) => groupOwnerIds.has(id)));
  selectedOwnerIds.add(anchorOwner.id);
  preferenceGroupSelections.set(group.id, selectedOwnerIds);

  const allOwnerIds = [...groupOwnerIds].sort();
  const selectedIds = [...selectedOwnerIds].sort();
  const isFullGroup = allOwnerIds.length === selectedIds.length &&
    allOwnerIds.every((id, index) => id === selectedIds[index]);
  const id = isFullGroup
    ? group.id
    : `group:custom:${group.id}:${selectedIds.map(encodeURIComponent).join(",")}`;
  const rows = group.rows.filter((row) => selectedOwnerIds.has(row.owner.id));
  const groupOwners = [...new Map(group.rows.map((row) => [row.owner.id, row.owner])).values()];

  return {
    ...group,
    id,
    mode: "group",
    rows,
    groupBaseId: group.id,
    groupRows: group.rows,
    groupOwners,
    selectedOwnerIds: selectedIds,
    anchorOwnerId: anchorOwner.id
  };
}

function renderPreferenceGroupControls(subject, eligibility, analysis) {
  const selectedIds = new Set(subject.selectedOwnerIds);
  const existingPreference = storedPreferences.find((preference) =>
    preference.mode === "group" && preference.id === subject.id
  );
  const isReadOnlySharedPreference = Boolean(existingPreference) &&
    activeSession?.role === "owner" &&
    existingPreference.createdByOwnerId !== activeSession.ownerId;
  const selectedMembers = subject.groupOwners
    .filter((owner) => selectedIds.has(owner.id))
    .map((owner) => `<div class="preference-group-member">
      <span><strong>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</strong>${renderPreferenceOwnerStatus(owner, eligibility, analysis, subject.groupRows)}</span>
      ${owner.id === subject.anchorOwnerId
        ? '<small>Seçilen hak sahibi</small>'
        : isReadOnlySharedPreference
          ? "<small>Ortak tercih üyesi</small>"
          : `<button class="secondary-button" type="button" data-preference-group-member="remove" data-group-base-id="${escapeHTML(subject.groupBaseId)}" data-group-owner-id="${escapeHTML(owner.id)}">Çıkar</button>`}
    </div>`)
    .join("");
  const isOpen = preferenceGroupPickerOpen.has(subject.groupBaseId);
  const subjectECodes = new Set((subject.rows || []).map((r) => String(r.buildingCode || "").trim()).filter((b) => b.startsWith("E")));
  const candidates = subject.groupOwners.filter((owner) => {
    if (selectedIds.has(owner.id)) return false;
    const ownerGroupRows = (subject.groupRows || []).filter((r) => r.owner.id === owner.id);
    if (!ownerGroupRows.length) return false;
    if (subjectECodes.size > 0) {
      return ownerGroupRows.some((r) => subjectECodes.has(String(r.buildingCode || "").trim()));
    }
    return false;
  });
  const candidatesMarkup = candidates.length
    ? candidates.map((owner) => `<button class="preference-group-candidate" type="button" data-preference-group-member="add" data-group-base-id="${escapeHTML(subject.groupBaseId)}" data-group-owner-id="${escapeHTML(owner.id)}">
      <span><strong>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</strong>${renderPreferenceOwnerStatus(owner, eligibility, analysis, subject.groupRows)}</span>
      <strong>Ekle</strong>
    </button>`).join("")
    : '<p class="preference-empty">Eklenecek başka hak sahibi yok.</p>';

  return `<div class="preference-group-builder">
    <div class="preference-group-builder-heading"><strong>Birlikte tercih edecek hak sahipleri (${selectedIds.size} kişi seçili)</strong>${isReadOnlySharedPreference
      ? "<small>Ortak tercih kaydı</small>"
      : `<button class="secondary-button" type="button" data-toggle-preference-group-list="${escapeHTML(subject.groupBaseId)}">${isOpen ? "Listeyi kapat" : "Hak sahibi ekle"}</button>`}</div>
    <div class="preference-group-members">${selectedMembers}</div>
    ${isReadOnlySharedPreference ? "" : `<div class="preference-group-candidates" ${isOpen ? "" : "hidden"}>${candidatesMarkup}</div>`}
  </div>`;
}

function renderPreferencePlanSummary(subject) {
  const landArea = roundedArea(subject.rows.reduce((total, row) => total + row.landArea, 0));
  const landRight = roundedArea(landArea * calculationSettings.conversionRate);
  const allocation = getPreferenceAllocation(landRight, subject);
  if (!allocation.allocations.length) {
    if (subject.mode === "group") {
      return `<div class="preference-plan-summary"><strong>Ortak konut tercihi mümkün değil</strong><p>${formatArea(landRight)} m² brüt hak, ortak konut tercih eşiğinin altındadır.</p></div>`;
    }
    return `<div class="preference-plan-summary preference-cash-plan"><strong>Nakit uzlaşma</strong><p>${formatArea(landRight)} m² brüt hak, 33,5 m² konut tercih eşiğinin altındadır.</p></div>`;
  }

  const isEProperty = subject.rows.some((row) => row.buildingCode.startsWith("E"));
  const housingUnitPrice = getPositiveNumber(calculationSettings.housingUnitPrice);
  const housingDescription = allocation.allocations.map((item) => `${item.label} × ${item.count}`).join(" → ");
  const borrowingDescription = allocation.borrowingArea === 0
    ? "Borçlanma yok."
    : housingUnitPrice
      ? `Yaklaşık borç: ${formatMoney(allocation.borrowingArea * housingUnitPrice)} (${formatArea(allocation.borrowingArea)} m²; şerefiye/endeks hariç).`
      : `Borçlanma: ${formatArea(allocation.borrowingArea)} m². TL tutarı için konut birim bedeli girilmelidir.`;
  const remainingDescription = allocation.remainingArea > 0 && allocation.remainingArea < minimumIndividualEntitlement
    ? `<p>Kalan brüt hak: ${formatArea(allocation.remainingArea)} m². 33,5 m² eşiğinin altında kalan bu m² nakit olarak verilecektir.</p>`
    : "";
  return `<div class="preference-plan-summary">
    <p><strong>Brüt arsa hakkı:</strong> ${formatArea(landRight)} m²</p>
    <p><strong>Konut sıralaması:</strong> ${housingDescription}</p>
    <p><strong>Toplam konut alanı:</strong> ${formatArea(allocation.totalHousingArea)} m² · ${borrowingDescription}</p>
    ${isEProperty && landRight < minimumIndividualEntitlement ? `<p class="preference-e-group-rule">E kodlu taşınmazda hak eşiğin altında kalsa da 1 adet 2+1 tercih edilebilir.</p>` : ""}
    ${remainingDescription}
  </div>`;
}

function renderPreferenceCashEstimate(rows) {
  const amounts = rows.map(({ interest }) => {
    const value = interest.cashSettlementAmount;
    if (value === undefined || value === null || String(value).trim() === "") return null;
    const amount = Number(value);
    return Number.isFinite(amount) && amount >= 0 ? amount : null;
  });
  const hasAllAmounts = amounts.length > 0 && amounts.every((amount) => amount !== null);
  const estimate = hasAllAmounts
    ? `<strong>${formatMoney(amounts.reduce((total, amount) => total + amount, 0))}</strong><p>Bu tercihteki ${rows.length} payın Excel’de kayıtlı nakit uzlaşma bedellerinin toplamıdır.</p>`
    : '<strong>Excel tutarı bulunamadı</strong><p>Bu taşınmaz/pay için Excel’de eşleşen nakit uzlaşma bedeli yok.</p>';
  return `<div class="preference-cash-estimate"><div><span>Excel’deki nakit uzlaşma bedeli</span>${estimate}</div></div>`;
}

function renderPreferenceChoiceCard(subject, eligibility, analysis) {
  const participationRows = (subject.rows || []).filter((row) => String(row.participationNumber || "").trim());
  const participationDissolveWarning = participationRows.length
    ? `<p class="preference-rule-note"><strong>İştirak bozdurulmalıdır:</strong> İştirak no <strong>${escapeHTML([...new Set(participationRows.map((row) => String(row.participationNumber || "").trim()))].join(", "))}</strong> bulunan taşınmazda öncelikle iştirakin bozdurulup müşterek duruma geçilmesi gerekir.</p>`
    : "";
  const landArea = roundedArea(subject.rows.reduce((total, row) => total + row.landArea, 0));
  const landRight = roundedArea(landArea * calculationSettings.conversionRate);
  const allocation = getPreferenceAllocation(landRight, subject);
  const existingPreference = storedPreferences.find((preference) => preference.id === subject.id);
  const isReadOnlySharedPreference = subject.mode === "group" &&
    Boolean(existingPreference) &&
    activeSession?.role === "owner" &&
    existingPreference.createdByOwnerId !== activeSession.ownerId;
  const sharedGroupPreference = subject.mode === "individual"
    ? analysis.records.find((record) =>
      record.valid &&
      record.preference.mode === "group" &&
      subject.rows.every((row) => record.rows.some((groupRow) => groupRow?.key === row.key))
    )?.preference
    : null;
  const members = [...new Map(subject.rows.map((row) => [row.owner.id, row.owner])).values()];
  const memberNames = members.map((owner) => `${owner.firstName} ${owner.lastName}`.trim());
  const eCode = subject.rows.find((row) => row.buildingCode.startsWith("E"))?.buildingCode;
  const aCodeParticipation = subject.rows.some((row) =>
    row.buildingCode.startsWith("A") && row.participationNumber
  );
  const soloEligibleNames = eCode
    ? members.filter((owner) => {
        const ownerLand = roundedArea(subject.rows.filter((r) => r.owner.id === owner.id).reduce((t, r) => t + (Number(r.landArea) || 0), 0));
        return roundedArea(ownerLand * calculationSettings.conversionRate) >= minimumIndividualEntitlement;
      }).map((owner) => `${owner.firstName || ""} ${owner.lastName || ""}`.trim())
    : [];
  const remainingMemberCount = eCode ? Math.max(0, members.length - soloEligibleNames.length) : 0;
  const eCodeCombinedInfo = eCode
    ? `<p class="preference-rule-note"><strong>Birleşik arsa payı (${escapeHTML(eCode)}):</strong> ${formatArea(landArea)} m² tapu payı → ${formatArea(landRight)} m² brüt hak (tek kişi gibi hesaplanır).</p>` +
      (soloEligibleNames.length
        ? `<p class="preference-rule-note">Tek başına tercih eşiğine (≥33,5 m²) ulaşan: <strong>${escapeHTML(soloEligibleNames.join(", "))}</strong>. ${remainingMemberCount > 0 ? `Bu kişi(ler) tek başına tercih yapıp kalan ${remainingMemberCount} hak sahibi birleşerek konut tercihi yapabilir.` : "Tüm seçili hak sahipleri tek başına tercih eşiğindedir; ister ayrı ister birleşerek tercih yapabilirler."}</p>`
        : "")
    : "";
  const groupNote = eCode
    ? `${eCodeCombinedInfo}<p class="preference-rule-note">E kodlu yapıda birlikte olan hak sahipleri arsa m² paylarını birleştirerek tek bir konut tercihi yapabilir; uzlaşmanın tamamlanması için tüm hak sahiplerinin tercih kaydı tamamlanmalıdır.</p>`
    : "";
  const sameGroupPartners = subject.mode === "individual"
    ? (eligibility?.interestRows || []).filter((r) => {
        if (r.owner.id === subject.rows[0]?.owner.id) return false;
        const mainRow = subject.rows[0];
        if (!mainRow) return false;
        const sameE = mainRow.buildingCode.startsWith("E") && r.buildingCode === mainRow.buildingCode;
        const sameIstirak = Boolean(mainRow.participationNumber) && String(r.participationNumber || "") === String(mainRow.participationNumber || "") && r.buildingCode === mainRow.buildingCode;
        return sameE || sameIstirak;
      })
    : [];
  const partnerNames = [...new Map(sameGroupPartners.map((r) => [r.owner.id, `${r.owner.firstName || ""} ${r.owner.lastName || ""}`.trim()])).values()];
  const canSoloHousing = subject.mode === "group" || landRight >= minimumIndividualEntitlement;
  const soloIneligibleNote = subject.mode === "individual" && !canSoloHousing
    ? `<p class="preference-rule-note"><strong>Tek başına konut tercihi yapılamaz:</strong> Mevcut arsa hakkınız (${formatArea(landRight)} m²) tek başına konut tercihi için yeterli değildir. ${partnerNames.length ? `Yalnızca aynı E kodlu yapıda veya aynı iştirak numarasında ortak olduğunuz hak sahipleriyle (${escapeHTML(partnerNames.join(", "))}) birleşerek tercih yapabilirsiniz.` : "Aynı E kodlu yapıda veya aynı iştirak numarasında ortak olduğunuz hak sahibi bulunmadığından tek başına konut tercihi açılmaz."} Farklı E kodlu veya farklı iştirak numaralı hak sahipleri birleşip tercih yapamaz.</p>`
    : "";
  const participationNote = participationDissolveWarning + (aCodeParticipation
    ? '<p class="preference-rule-note">A kodlu iştirakli taşınmazda birlikte tercih öncesi iştirakin bozdurulup müşterek duruma geçilmesi gerekir.</p>'
    : "") + soloIneligibleNote;
  const isStaffFinalized = Boolean(existingPreference?.staffFinalized);
  const isLockedForOwner = isStaffFinalized && activeSession?.role === "owner";
  const staffFinalizedNote = isStaffFinalized
    ? `<p class="preference-rule-note"><strong>Personel tarafından kesinleştirildi:</strong> Değiştirme ve iptal yetkisi yalnızca personelde bulunmaktadır${isLockedForOwner ? "; hak sahibi tarafından değişiklik yapılamaz." : "."}</p>`
    : "";
  const housingButton = allocation.allocations.length && canSoloHousing && !isReadOnlySharedPreference && !sharedGroupPreference && !isLockedForOwner
    ? `<button class="primary-button" type="button" data-save-preference data-preference-type="housing" data-preference-key="${escapeHTML(subject.id)}">${existingPreference?.type === "housing" ? "Konut tercihini güncelle" : "Konut tercihini kaydet"}</button>`
    : "";
  const cashButton = subject.mode === "individual" && !isReadOnlySharedPreference && !sharedGroupPreference && !isLockedForOwner
    ? `<button class="secondary-button" type="button" data-save-preference data-preference-type="cash" data-preference-key="${escapeHTML(subject.id)}">${existingPreference?.type === "cash" ? "Nakit tercihini güncelle" : "Nakit uzlaşma tercihini kaydet"}</button>`
    : "";
  const cashEstimate = subject.mode === "individual" ? renderPreferenceCashEstimate(subject.rows) : "";
  const cancelButton = existingPreference && !isReadOnlySharedPreference && !sharedGroupPreference && !isLockedForOwner
    ? `<button class="secondary-button preference-cancel-button" type="button" data-cancel-preference="${escapeHTML(subject.id)}">Tercihi iptal et</button>`
    : "";
  const sharedPreferenceNote = existingPreference && subject.mode === "group"
    ? `<p class="preference-rule-note preference-shared-choice-note">${isReadOnlySharedPreference
      ? "Bu ortak tercih sizin kaydınızda da geçerlidir; yeniden tercih yapmanız gerekmez."
      : "Bu ortak tercih seçilen hak sahipleriyle paylaşıldı."}</p>`
    : "";
  const includedInSharedPreferenceNote = sharedGroupPreference
    ? '<p class="preference-rule-note preference-shared-choice-note">Bu pay ortak tercihe dahil edildi. Tekrar tercih yapmanız gerekmez; ortak tercih özeti birlikte tercih bölümünde yer alır.</p>'
    : "";
  const groupControls = subject.mode === "group"
    ? renderPreferenceGroupControls(subject, eligibility, analysis)
    : "";

  return `<article class="preference-choice-card">
    <div class="preference-choice-heading">
      <div><div class="panel-eyebrow">${subject.mode === "group" ? "BİRLİKTE TERCİH" : "TEK BAŞINA TERCİH"}</div><h3>${escapeHTML(subject.label)}</h3></div>
      <span class="mini-tag">${subject.mode === "group" ? `${memberNames.length} hak sahibi` : "Bireysel"}</span>
    </div>
    <p class="preference-choice-members">${escapeHTML(memberNames.join(" · "))} · Tapu arsa payı: ${formatArea(landArea)} m²</p>
    ${renderPreferencePlanSummary(subject)}
    ${cashEstimate}
    ${groupNote}${participationNote}
    ${groupControls}
    ${sharedPreferenceNote}
    ${includedInSharedPreferenceNote}
    ${staffFinalizedNote}<div class="preference-choice-actions">${housingButton}${cashButton}${cancelButton}${(existingPreference && activeSession?.role !== "owner" && !isStaffFinalized) ? `<button class="primary-button" type="button" data-finalize-preference="${escapeHTML(subject.id)}">Tercihi kesinleştir</button>` : ""}</div>
  </article>`;
}

function getOwnerPreferenceSummaryBadges(owner, eligibility) {
  const ownerRowKeys = new Set(
    (eligibility?.interestRows || [])
      .filter((row) => row.owner.id === owner.id)
      .map((row) => row.key)
  );
  const prefs = (typeof storedPreferences !== "undefined" ? storedPreferences : []).filter((pref) =>
    pref.createdByOwnerId === owner.id || (pref.memberKeys || []).some((key) => ownerRowKeys.has(key))
  );
  if (!prefs.length) {
    return `<span style="display:inline-flex;align-items:center;margin-top:6px;padding:3px 9px;border-radius:999px;font-size:12px;font-weight:600;background:#fef9c3;border:1px solid #fde047;color:#713f12;">Henüz tercih yapmadı</span>`;
  }
  const labels = prefs.map((pref) => {
    const kind = pref.type === "cash" ? "Nakit uzlaşması" : "Konut tercihi";
    const mode = pref.mode === "group" ? "Ortak" : "Tek başına";
    const detail = pref.type !== "cash" && pref.housingType ? ` · ${escapeHTML(pref.housingType)}` : "";
    return `${kind} (${mode}${detail})`;
  });
  return `<span style="display:inline-flex;align-items:center;margin-top:6px;padding:3px 9px;border-radius:999px;font-size:12px;font-weight:600;background:#dcfce7;border:1px solid #86efac;color:#14532d;">Tercih yapıldı: ${labels.join(" — ")}</span>`;
}

function renderPreferenceSearchResults(matches) {
  if (preferenceSearchResults) preferenceSearchResults.hidden = false;
  if (!matches.length) {
    if (preferenceSearchResults) preferenceSearchResults.innerHTML = '<p class="search-result-message">Bu bilgilerle eşleşen hak sahibi bulunamadı.</p>';
    return;
  }

  const eligibility = getSettlementEligibility();
  const analysis = getPreferenceAnalysis(eligibility);
  const sortedMatches = matches
    .slice()
    .sort((left, right) => `${left.firstName} ${left.lastName}`.localeCompare(`${right.firstName} ${right.lastName}`, "tr"));
  const visibleMatches = sortedMatches.slice(0, 25);
  const resultsMarkup = visibleMatches.map((owner) => {
    const identityNumber = owner.identityNumber || "";
    const maskedIdentity = identityNumber ? `TC ••••••••${escapeHTML(identityNumber.slice(-3))}` : "TC belirtilmemiş";
    const statusBadge = getOwnerPreferenceSummaryBadges(owner, eligibility);
    return `<button class="owner-search-result" type="button" data-preference-owner-id="${escapeHTML(owner.id)}">
      <span><strong>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</strong><small>${maskedIdentity}</small>${statusBadge}${renderPreferenceOwnerStatus(owner, eligibility, analysis)}</span>
      <span class="search-result-select">Seç →</span>
    </button>`;
  }).join("");
  const overflowMessage = sortedMatches.length > visibleMatches.length
    ? `<p class="search-result-message">${sortedMatches.length - visibleMatches.length} sonuç daha var; aramanızı daraltın.</p>`
    : "";
  if (preferenceSearchResults) preferenceSearchResults.innerHTML = `<p class="search-result-message">${matches.length} hak sahibi bulundu. Tercih hesaplarını görmek için birini seçin.</p><div class="owner-search-result-list">${resultsMarkup}</div>${overflowMessage}`;
}

function getPreferenceSubject(preferenceId) {
  const renderedSubject = renderedPreferenceSubjects.get(preferenceId);
  if (renderedSubject) return renderedSubject;
  const eligibility = getSettlementEligibility();
  if (preferenceId.startsWith("individual:")) {
    const rowKey = preferenceId.slice("individual:".length);
    const row = eligibility.interestRows.find((item) => item.key === rowKey);
    if (!row) return null;
    const rows = row.buildingCode.startsWith("E")
      ? eligibility.interestRows.filter((item) => item.owner.id === row.owner.id && item.buildingCode === row.buildingCode)
      : [row];
    return { id: preferenceId, mode: "individual", label: row.buildingCode || "Taşınmaz payı", rows };
  }
  const group = getPreferenceGroupDefinitions(eligibility).find((item) => item.id === preferenceId);
  return group ? { ...group, mode: "group", groupBaseId: group.id } : null;
}

function renderSelectedPreferenceOwner(owner) {
  const eligibility = getSettlementEligibility();
  const analysis = getPreferenceAnalysis(eligibility);
  const ownerRows = eligibility.interestRows.filter((row) => row.owner.id === owner.id);
  if (!ownerRows.length) {
    if (selectedPreferenceOwner) selectedPreferenceOwner.hidden = false;
    if (selectedPreferenceOwner) selectedPreferenceOwner.innerHTML = '<p class="search-result-message">Bu hak sahibi için hesaplanabilir taşınmaz payı bulunamadı.</p>';
    return;
  }

  const individualSubjects = [];
  const seenEcodes = new Set();
  ownerRows.forEach((row) => {
    if (row.buildingCode.startsWith("E")) {
      if (seenEcodes.has(row.buildingCode)) return;
      seenEcodes.add(row.buildingCode);
    }
    individualSubjects.push({
      id: `individual:${row.key}`,
      mode: "individual",
      label: row.buildingCode || "Taşınmaz payı",
      rows: row.buildingCode.startsWith("E")
        ? ownerRows.filter((item) => item.buildingCode === row.buildingCode)
        : [row]
    });
  });
  const sharedSubjects = getPreferenceGroupDefinitions(eligibility)
    .filter((group) => group.rows.some((row) => row.owner.id === owner.id))
    .map((group) => getPreferenceGroupSubject(group, owner));
  renderedPreferenceSubjects = new Map([...individualSubjects, ...sharedSubjects].map((subject) => [subject.id, subject]));
  const identityNumber = owner.identityNumber || "";
  const maskedIdentity = identityNumber ? `••••••••${escapeHTML(identityNumber.slice(-3))}` : "Belirtilmemiş";
  const acodeWarning = getAcodeInterests(owner).some((interest) => normalizeParticipationNumber(interest.participationNumber))
    ? renderAcodeParticipationWarning(owner)
    : "";
  const subjectIds = new Set([...individualSubjects, ...sharedSubjects].map((subj) => subj.id));
  const ownerRowKeys = new Set(ownerRows.map((row) => row.key));
  const matchingPrefs = storedPreferences.filter((pref) =>
    subjectIds.has(pref.id) || (pref.memberKeys || []).some((k) => ownerRowKeys.has(k))
  );
  const preferenceStatusBanner = matchingPrefs.length
    ? `<div class="preference-status-banner preference-status-done" role="status" style="margin:12px 0;padding:12px 14px;border-radius:10px;background:#dcfce7;border:1px solid #86efac;color:#14532d;">
        <strong>Tercih yapıldı:</strong> ${matchingPrefs.map((pref) => {
          const kindLabel = pref.type === "cash" ? "Nakit uzlaşması" : "Konut tercihi";
          const modeLabel = pref.mode === "group" ? "Ortak" : "Tek başına";
          const detail = pref.type === "cash"
            ? ""
            : (pref.housingType ? ` · ${escapeHTML(pref.housingType)}` : "");
          return `<span><strong>${kindLabel}</strong> (${modeLabel}${detail})</span>`;
        }).join(" — ")}
      </div>`
    : `<div class="preference-status-banner preference-status-pending" role="status" style="margin:12px 0;padding:12px 14px;border-radius:10px;background:#fef9c3;border:1px solid #fde047;color:#713f12;">
        <strong>Henüz tercih yapmadı:</strong> Bu hak sahibi için kayıtlı konut veya nakit uzlaşma tercihi bulunmuyor.
      </div>`;
  const choiceCard = (subject) => renderPreferenceChoiceCard(subject, eligibility, analysis);

  if (selectedPreferenceOwner) selectedPreferenceOwner.innerHTML = `<div class="selected-owner-header">
    <div><div class="panel-eyebrow">SEÇİLEN HAK SAHİBİ</div><h3>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</h3><p>TC kimlik numarası: ${maskedIdentity}</p>${renderPreferenceOwnerStatus(owner, eligibility, analysis)}</div>
    <button class="secondary-button clear-preference-owner" type="button">Seçimi kaldır</button>
  </div>
  ${preferenceStatusBanner}
  ${acodeWarning}
  <h4>Tek başına tercih</h4>
  <div class="preference-choice-list">${individualSubjects.map(choiceCard).join("")}</div>
  ${sharedSubjects.length ? `<h4>Ortaklarla birlikte tercih</h4><p class="preference-group-help">Aynı ada/parsel, bina kodu veya iştirak numarası üzerinden eşleşen hak sahiplerini ekleyerek toplam arsa payı üzerinden tercih yapın.</p><div class="preference-choice-list">${sharedSubjects.map(choiceCard).join("")}</div>` : ""}`;
  if (selectedPreferenceOwner) selectedPreferenceOwner.hidden = false;
}

function showPreferenceFeedback(message, isError) {
  if (typeof preferenceFeedback !== "undefined" && preferenceFeedback) preferenceFeedback.textContent = message;
  if (typeof preferenceFeedback !== "undefined" && preferenceFeedback && preferenceFeedback.classList) preferenceFeedback.classList.toggle("error", Boolean(isError));
  if (preferenceFeedback) preferenceFeedback.hidden = false;
}

function loadPreferences() {
  try {
    const stored = localStorage.getItem(preferenceStorageKey);
    if (!stored) return;
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed) || parsed.some((preference) =>
      !preference || typeof preference.id !== "string" ||
      !Array.isArray(preference.memberKeys) ||
      !Array.isArray(preference.memberSignatures) ||
      !["housing", "cash"].includes(preference.type) ||
      !["individual", "group"].includes(preference.mode)
    )) {
      throw new Error("Tercih kayıtları geçerli biçimde okunamadı.");
    }
    storedPreferences = parsed;
  } catch (error) {
    preferenceStorageReady = false;
    showPreferenceFeedback("Tercih kayıtları okunamadı. Tarayıcı depolama alanını kontrol edin; yeni tercihler kaydedilemiyor.", true);
    console.error("Tercih kayıtları yüklenemedi:", error);
  }
}

function persistPreferences() {
  try {
    localStorage.setItem(preferenceStorageKey, JSON.stringify(storedPreferences));
    return true;
  } catch (error) {
    showPreferenceFeedback("Tercih kaydedilemedi. Tarayıcı depolama alanı kullanılamıyor veya dolu.", true);
    console.error("Tercih kaydı saklanamadı:", error);
    return false;
  }
}

function savePreference(subject, type, eligibility) {
  if (!preferenceStorageReady) {
    showPreferenceFeedback("Tercih kayıtları okunamadığı için yeni kayıt yapılamıyor.", true);
    return;
  }
  if (!subject || !subject.rows.length) {
    showPreferenceFeedback("Tercih hesabı güncel hak sahibi kayıtlarıyla eşleşmedi. Sayfayı yenileyip tekrar deneyin.", true);
    return;
  }
  if (activeSession?.role === "owner") {
    const currentOwnerId = activeSession.ownerId;
    if (subject.mode === "group") {
      const groupECodes = [...new Set(
        subject.rows
          .map((row) => String(row.buildingCode || "").trim().toUpperCase())
          .filter((code) => code.startsWith("E"))
      )];
      const ownerInSubject = subject.rows.some((row) => row.owner.id === currentOwnerId);
      if (!ownerInSubject || groupECodes.length !== 1) {
        showPreferenceFeedback("Hak sahipleri yalnızca kendi kayıtları veya aynı E kodlu yapıdaki ortak tercihleri için işlem yapabilir.", true);
        return;
      }
    } else {
      const onlyOwnRows = subject.rows.every((row) => row.owner.id === currentOwnerId);
      if (!onlyOwnRows) {
        showPreferenceFeedback("Başka bir hak sahibi adına tercih kaydı yapılamaz.", true);
        return;
      }
    }
  }
  if (subject.mode === "group" && type === "cash") {
    showPreferenceFeedback("Ortak tercihte nakit uzlaşma seçeneği bulunmuyor; nakit tutarı tek başına tercih bölümünden inceleyin.", true);
    return;
  }

  const landArea = roundedArea(subject.rows.reduce((total, row) => total + row.landArea, 0));
  const landRight = roundedArea(landArea * calculationSettings.conversionRate);
  if (type === "housing" && !getPreferenceAllocation(landRight, subject).allocations.length) {
    showPreferenceFeedback(subject.mode === "group"
      ? "Bu ortak arsa hakkı konut tercih eşiğinin altında; ortak konut tercihi kaydedilemiyor."
      : "Bu arsa hakkı 33,5 m² konut tercih eşiğinin altında; yalnızca nakit uzlaşma kaydedilebilir.", true);
    return;
  }

  let memberKeys;
  if (subject.mode === "group" && eligibility) {
    // Ortak tercihte grup içindeki tüm hak sahiplerinin satırları dahil edilir.
    // Böylece aynı katılım/E kodundaki diğer hak sahipleri de "Tercih yapıldı" görürler
    // ve tekrar tercih yapmak zorunda kalmazlar.
    const subjectRow = subject.rows[0];
    const subjectCode = String(subjectRow?.buildingCode || "").trim().toUpperCase();
    const isECode = subjectCode.startsWith("E");
    const subjectParticipation = isECode ? "" : normalizeParticipationNumber(subjectRow?.participationNumber);
    memberKeys = [...new Set(eligibility.interestRows
      .filter((row) => {
        const rowCode = String(row.buildingCode || "").trim().toUpperCase();
        if (rowCode !== subjectCode) return false;
        if (isECode) return true; // E kodu grupları yalnızca koda göre gruplanır
        const rowParticipation = normalizeParticipationNumber(row.participationNumber);
        return rowParticipation === subjectParticipation;
      })
      .map((row) => row.key))];
  } else {
    memberKeys = [...new Set(subject.rows.map((row) => row.key))];
  }
  const protectedSharedPreference = storedPreferences.find((preference) =>
    preference.mode === "group" &&
    preference.memberKeys.some((key) => memberKeys.includes(key)) &&
    activeSession?.role === "owner" &&
    preference.createdByOwnerId !== activeSession.ownerId
  );
  if (protectedSharedPreference) {
    showPreferenceFeedback("Bu hak/pay başka bir hak sahibinin oluşturduğu ortak tercihe dahil. Tercih özetini birlikte tercih bölümünden görüntüleyebilirsiniz.", true);
    return;
  }
  const existingGroupPreference = storedPreferences.find((preference) =>
    preference.mode === "group" &&
    memberKeys.every((key) => preference.memberKeys.includes(key))
  );
  if (subject.mode === "individual" && existingGroupPreference) {
    showPreferenceFeedback("Bu hak/pay ortak tercih kapsamında; tek başına yeniden tercih yapılamaz.", true);
    return;
  }
  const overlaps = storedPreferences.filter((preference) =>
    preference.id !== subject.id && preference.memberKeys.some((key) => memberKeys.includes(key))
  );
  if (overlaps.length && !window.confirm("Bu hak/pay için başka tercih kayıtları bulunuyor. Çakışan kayıtlar yeni tercihle güncellenecek. Devam edilsin mi?")) return;

  const existingPreference = storedPreferences.find((preference) => preference.id === subject.id);
  const nextPreference = {
    id: subject.id,
    mode: subject.mode,
    groupBaseId: subject.groupBaseId || null,
    type,
    memberKeys,
    createdByOwnerId: existingPreference
      ? existingPreference.createdByOwnerId || null
      : activeSession?.role === "owner" ? activeSession.ownerId : null,
    memberSignatures: subject.rows.map((row) => ({
      key: row.key,
      buildingCode: row.buildingCode,
      participationNumber: row.participationNumber
    })),
    createdAt: new Date().toISOString()
  };
  const previousPreferences = storedPreferences;
  storedPreferences = [
    ...storedPreferences.filter((preference) =>
      preference.id !== subject.id && !preference.memberKeys.some((key) => memberKeys.includes(key))
    ),
    nextPreference
  ];
  if (!persistPreferences()) {
    storedPreferences = previousPreferences;
    return;
  }

  showPreferenceFeedback(type === "housing" ? "Konut tercihi bu tarayıcıya kaydedildi." : "Nakit uzlaşma tercihi bu tarayıcıya kaydedildi.", false);
  renderPreferenceResults();
  const selectedOwner = owners.find((owner) => owner.id === selectedPreferenceOwnerId);
  if (selectedOwner) renderSelectedPreferenceOwner(selectedOwner);
}

function cancelPreference(preferenceId) {
  if (!preferenceStorageReady) {
    showPreferenceFeedback("Tercih kayıtları okunamadığı için iptal işlemi yapılamıyor.", true);
    return;
  }
  const preference = storedPreferences.find((item) => item.id === preferenceId);
  if (!preference) return;
  if (activeSession?.role === "owner" && preference.staffFinalized) {
    showPreferenceFeedback("Bu tercih personel tarafından kesinleştirilmiştir; hak sahibi iptal edemez.", true);
    return;
  }
  if (activeSession?.role === "owner" && preference.createdByOwnerId !== activeSession.ownerId) {
    showPreferenceFeedback("Bu ortak tercih kaydını yalnızca oluşturan hak sahibi iptal edebilir.", true);
    return;
  }
  if (!window.confirm("Bu tercih iptal edilsin mi?")) return;

  const previousPreferences = storedPreferences;
  storedPreferences = storedPreferences.filter((preference) => preference.id !== preferenceId);
  if (!persistPreferences()) {
    storedPreferences = previousPreferences;
    return;
  }

  showPreferenceFeedback("Tercih iptal edildi.", false);
  renderPreferenceResults();
  const selectedOwner = owners.find((owner) => owner.id === selectedPreferenceOwnerId);
  if (selectedOwner) renderSelectedPreferenceOwner(selectedOwner);
}

function getPreferenceAnalysis(eligibility) {
  const rowsByKey = new Map(eligibility.interestRows.map((row) => [row.key, row]));
  const records = storedPreferences.map((preference) => {
    const rows = preference.memberKeys.map((key) => rowsByKey.get(key));
    const signaturesMatch = rows.length > 0 &&
      rows.every((row, index) => row &&
        preference.memberSignatures[index]?.key === preference.memberKeys[index] &&
        preference.memberSignatures[index]?.buildingCode === row.buildingCode &&
        preference.memberSignatures[index]?.participationNumber === row.participationNumber);
    const landArea = signaturesMatch ? roundedArea(rows.reduce((total, row) => total + row.landArea, 0)) : 0;
    const allocation = signaturesMatch
      ? getPreferenceAllocation(roundedArea(landArea * calculationSettings.conversionRate), preference)
      : null;
    const valid = Boolean(signaturesMatch &&
      !(preference.mode === "group" && preference.type === "cash") &&
      (preference.type !== "housing" || allocation.allocations.length));
    return { preference, rows, landArea, allocation, valid };
  });
  const coveredRows = new Set();
  records.filter((record) => record.valid).forEach((record) =>
    record.preference.memberKeys.forEach((key) => coveredRows.add(key))
  );

  const eBuildingRows = new Map();
  eligibility.interestRows.forEach((row) => {
    if (!row.buildingCode.startsWith("E")) return;
    if (!eBuildingRows.has(row.buildingCode)) eBuildingRows.set(row.buildingCode, []);
    eBuildingRows.get(row.buildingCode).push(row);
  });
  const eBuildingProgress = new Map([...eBuildingRows.entries()].map(([code, rows]) => {
    const rowsByOwner = new Map();
    rows.forEach((row) => {
      if (!rowsByOwner.has(row.owner.id)) rowsByOwner.set(row.owner.id, []);
      rowsByOwner.get(row.owner.id).push(row);
    });
    const completedOwners = [...rowsByOwner.values()].filter((ownerRows) =>
      ownerRows.every((row) => coveredRows.has(row.key))
    ).length;
    return [code, { complete: completedOwners === rowsByOwner.size, completedOwners, totalOwners: rowsByOwner.size }];
  }));
  const confirmedRecords = records.filter((record) => record.valid && record.rows.every((row) => {
    if (!row.buildingCode.startsWith("E")) return true;
    return eBuildingProgress.get(row.buildingCode)?.complete;
  }));

  return { records, confirmedRecords, coveredRows, eBuildingProgress };
}

function getInterestParcel(row) {
  const parcels = getOwnerParcels(row.owner);
  const interests = getOwnerInterests(row.owner);
  if (parcels.length === 1) return parcels[0];
  if (parcels.length === interests.length) return parcels[row.index];
  return null;
}

function renderPreferenceAdaResults(analysis) {
  const adas = new Map();
  let unmappedRows = 0;
  analysis.records.filter((record) => record.valid).forEach((record) => {
    record.rows.forEach((row) => {
      const parcel = getInterestParcel(row);
      const ada = String(parcel?.ada || "").trim();
      const totalAdaArea = getPositiveNumber(parcel?.totalArea);
      if (!ada || !totalAdaArea) {
        unmappedRows += 1;
        return;
      }
      if (!adas.has(ada)) adas.set(ada, { preferredArea: 0, totalAreas: new Set() });
      const adaRecord = adas.get(ada);
      adaRecord.preferredArea += row.landArea;
      adaRecord.totalAreas.add(roundedArea(totalAdaArea));
    });
  });

  const rowsMarkup = [...adas.entries()]
    .sort(([left], [right]) => left.localeCompare(right, "tr", { numeric: true }))
    .map(([ada, record]) => {
      const areas = [...record.totalAreas].sort((left, right) => left - right);
      const inconsistent = areas.length > 1 && roundedArea(areas[areas.length - 1] - areas[0]) > 0.01;
      const totalAreaMarkup = inconsistent ? "Kayıtlar tutarsız" : `${formatArea(areas[0])} m²`;
      const percentageMarkup = inconsistent
        ? "Hesaplanamıyor"
        : `${((record.preferredArea / areas[0]) * 100).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
      return `<tr><td><strong>${escapeHTML(ada)}</strong></td><td>${formatArea(record.preferredArea)} m²</td><td>${totalAreaMarkup}</td><td><strong>${percentageMarkup}</strong></td></tr>`;
    }).join("");
  const warning = unmappedRows
    ? `<p class="preference-results-note">${unmappedRows} pay için ada/toplam alan eşleşmesi bulunamadığından bu paylar oran hesabına katılmadı.</p>`
    : "";
  if (preferenceAdaResults) preferenceAdaResults.innerHTML = rowsMarkup
    ? `<div class="entitlement-table-wrap"><table class="entitlement-table"><thead><tr><th>Ada</th><th>Tercih yapanların arsa payı</th><th>Ada toplam alanı</th><th>Tercih oranı</th></tr></thead><tbody>${rowsMarkup}</tbody></table></div>${warning}`
    : '<p class="preference-empty">Ada oranlarını görmek için önce bir tercih kaydedin.</p>';
}

function renderPreferenceResults(eligibility = getSettlementEligibility()) {
  if (!preferenceInventorySummary) return;
  const analysis = getPreferenceAnalysis(eligibility);
  const selectedHousingCounts = { "2+1": 0, "3+1": 0 };
  const confirmedHousingRecords = analysis.confirmedRecords.filter((record) =>
    record.preference.type === "housing"
  );
  const totalBorrowingArea = roundedArea(confirmedHousingRecords.reduce((total, record) =>
    total + record.allocation.borrowingArea, 0
  ));
  const totalCreditArea = roundedArea(confirmedHousingRecords.reduce((total, record) =>
    total + record.allocation.remainingArea, 0
  ));
  confirmedHousingRecords.forEach((record) => {
    record.allocation.allocations.forEach((item) => {
      selectedHousingCounts[item.label] += item.count;
    });
  });
  const balanceMarkup = `<div class="preference-results-balances">
    <article class="preference-balance-card preference-balance-debt panel">
      <span>Toplam borçlanılacak alan</span>
      <strong>${formatArea(totalBorrowingArea)} m²</strong>
      <small>Kesinleşmiş konut tercihlerindeki toplam borçlanma</small>
    </article>
    <article class="preference-balance-card preference-balance-credit panel">
      <span>Hak sahiplerinin toplam alacaklı alanı</span>
      <strong>${formatArea(totalCreditArea)} m²</strong>
      <small>Konut tercihlerinden kalan toplam brüt hak</small>
    </article>
  </div>`;
  const inventoryMarkup = Object.entries(plannedHousingInventory).map(([label, total]) => {
    const used = selectedHousingCounts[label];
    const remaining = Math.max(0, total - used);
    const remainingPercent = total > 0
      ? Math.min(100, Math.max(0, (remaining / total) * 100))
      : 0;
    const percentLabel = `${remainingPercent.toLocaleString("tr-TR", { maximumFractionDigits: 1 })}%`;
    return `<article class="preference-inventory-card">
      <div class="preference-inventory-heading"><span>Kalan ${label} konut</span><strong>${percentLabel}</strong></div>
      <div class="preference-inventory-progress" role="progressbar" aria-label="Kalan ${label} konut yüzdesi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${remainingPercent}" aria-valuetext="${percentLabel}">
        <span class="preference-inventory-progress-fill preference-inventory-${label.replace("+", "-")}" style="width:${remainingPercent}%"></span>
      </div>
      <small>${remaining} / ${total} konut kaldı · Tercih edilen: ${used}</small>
    </article>`;
  }).join("");
  if (preferenceInventorySummary) preferenceInventorySummary.innerHTML = `${balanceMarkup}
    <section class="preference-inventory-stock panel" aria-label="Kalan konut yüzdeleri">
      <div class="panel-heading"><div><div class="panel-eyebrow">KALAN KONUT ORANI</div><h3>Tercih edilmemiş konutlar</h3></div></div>
      <div class="preference-inventory-stock-grid">${inventoryMarkup}</div>
    </section>`;
  renderPreferenceAdaResults(analysis);

  const recordMarkup = analysis.records.slice()
    .sort((left, right) => String(right.preference.createdAt || "").localeCompare(String(left.preference.createdAt || "")))
    .map(({ preference, rows, landArea, allocation, valid }) => {
      const ownerCount = new Set(rows.filter(Boolean).map((row) => row.owner.id)).size;
      const buildingCodes = [...new Set(rows.filter(Boolean).map((row) => row.buildingCode).filter(Boolean))];
      const eCodes = [...new Set(rows.filter((row) => row?.buildingCode.startsWith("E")).map((row) => row.buildingCode))];
      const pendingE = eCodes.map((code) => [code, analysis.eBuildingProgress.get(code)]).filter(([, progress]) => !progress?.complete);
      const status = !valid
        ? "Kayıt bilgileri değişmiş veya konut tercihi artık uygun değil; tercihi yenileyin."
        : pendingE.length
          ? pendingE.map(([code, progress]) => `${code}: oybirliği bekleniyor (${progress.completedOwners}/${progress.totalOwners} hak sahibi)`).join(" · ")
          : eCodes.length
            ? "E kodlu yapıda tüm hak sahiplerinin tercihi tamamlandı."
            : "Tercih kaydedildi.";
      const choice = preference.type === "cash"
        ? "Nakit uzlaşma"
        : allocation?.allocations.map((item) => `${item.label} × ${item.count}`).join(" → ") || "Konut tercihi";
      const borrowMarkup = preference.type === "housing" && allocation?.borrowingArea > 0
        ? `<small>Borç: ${formatArea(allocation.borrowingArea)} m²${getPositiveNumber(calculationSettings.housingUnitPrice) ? ` · Yaklaşık ${formatMoney(allocation.borrowingArea * Number(calculationSettings.housingUnitPrice))}` : ""}</small>`
        : "";
      return `<article class="preference-record-card">
        <div><strong>${escapeHTML(buildingCodes.join(", ") || "Taşınmaz belirtilmemiş")}</strong><span>${preference.mode === "group" ? "Birlikte tercih" : "Tek başına tercih"} · ${ownerCount} hak sahibi</span></div>
        <div><strong>${escapeHTML(choice)}</strong><span>${formatArea(landArea)} m² arsa payı</span>${borrowMarkup}</div>
        <p class="${valid && !pendingE.length ? "preference-record-confirmed" : "preference-record-pending"}">${escapeHTML(status)}</p>
        <button class="secondary-button preference-remove-button" type="button" data-remove-preference="${escapeHTML(preference.id)}">Tercihi kaldır</button>
      </article>`;
    }).join("");
  if (preferenceRecordsElement) preferenceRecordsElement.innerHTML = recordMarkup || '<p class="preference-empty">Henüz tercih kaydedilmedi.</p>';
  if (typeof preferenceRecordCount !== "undefined" && preferenceRecordCount) preferenceRecordCount.textContent = `${storedPreferences.length} tercih`;
}

function renderEntitlementResults() {
  const rows = document.querySelector("#entitlementRows");
  const eligibility = getSettlementEligibility();
  { const _el = document.querySelector("#entitlementCount"); if (_el) _el.textContent = `${owners.length} kişi · ${eligibility.interestRows.length} pay`; }
  renderSettlementEligibility(eligibility);
  renderCashOnlyPage(eligibility);
  renderManualHousingResults();
  renderPreferenceResults(eligibility);
  const selectedPreference = owners.find((owner) => owner.id === selectedPreferenceOwnerId);
  if (selectedPreference) renderSelectedPreferenceOwner(selectedPreference);
  if (!owners.length) {
    if (rows) rows.innerHTML = '<tr><td class="entitlement-empty" colspan="8">Hakedişleri hesaplamak için önce hak sahibi kaydı ekleyin.</td></tr>';
    clearSelectedOwner();
    clearSelectedProperty();
    return;
  }

  const twoRoomArea = getPositiveNumber(calculationSettings.twoRoomArea) || Number(defaultCalculationSettings.twoRoomArea);
  const threeRoomArea = getPositiveNumber(calculationSettings.threeRoomArea) || Number(defaultCalculationSettings.threeRoomArea);
  const housingUnitPrice = getPositiveNumber(calculationSettings.housingUnitPrice);
  if (rows) rows.innerHTML = eligibility.interestRows.map((row) => {
    const { owner, interest, landArea, landRight, buildingCode, participationNumber, key } = row;
    const unit = eligibility.byInterestKey.get(key);
    const isPrimaryGroupRow = unit.primaryInterestKey === key;
    const sourceConstructionDetail = interest.constructionArea
      ? `<small>İnşaat alanı (ayrı bilgi): ${escapeHTML(formatArea(interest.constructionArea))} m²</small>`
      : "";
    const structureCell = `<td><strong>Hesaba eklenmedi</strong><small>Yapı katkısı kullanılmaz.</small>${sourceConstructionDetail}</td>`;
    const propertyDescription = [
      buildingCode || "Taşınmaz kodu belirtilmemiş",
      participationNumber ? `İştirak no ${participationNumber}` : "İştirak no belirtilmemiş"
    ].join(" · ");
    const totalCell = unit.isCombined && !isPrimaryGroupRow
      ? `<td><strong>Birleşik grupta hesaplanır</strong><small>${escapeHTML(propertyDescription)}</small></td>`
      : `<td><strong>${formatArea(unit.landRight)} m²</strong><small>${unit.isCombined ? `${unit.memberCount} hak sahibinin birleşik arsa hakkı.` : "Yalnızca bu taşınmazın arsa hakkı."}</small></td>`;
    const comparisonCells = unit.isCombined && !isPrimaryGroupRow
      ? '<td><strong>Birleşik grupta hesaplanır</strong></td><td><strong>Birleşik grupta hesaplanır</strong></td>'
      : `${compareHousingOption(unit.landRight, twoRoomArea, housingUnitPrice, "2+1")}${compareHousingOption(unit.landRight, threeRoomArea, housingUnitPrice, "3+1")}`;
    const choiceDescription = unit.isCombined
      ? `Birleşik grup · ${unit.memberCount} kişi · ${formatArea(unit.landRight)} m² · ${getChoiceLabel(unit)}`
      : unit.canChooseHousing
        ? `Tek başına · ${getChoiceLabel(unit)}`
        : `Tek başına · yalnız nakit${buildingCode.startsWith("E") && !participationNumber ? " · iştirak no eksik" : ""}`;
    const choiceClass = unit.canChooseHousing ? "" : " ineligible";

    return `<tr data-owner-id="${escapeHTML(owner.id)}" data-interest-key="${escapeHTML(key)}">
      <td class="person-cell"><strong>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</strong><small>${escapeHTML(propertyDescription)}</small></td>
      <td><strong>${formatArea(landArea)} m²</strong></td>
      <td><strong>${formatArea(landRight)} m²</strong><small>${formatArea(landArea)} × 0,67</small></td>
      ${structureCell}
      ${totalCell}
      ${comparisonCells}
      <td><span class="entitlement-status${choiceClass}">${escapeHTML(choiceDescription)}</span></td>
    </tr>`;
  }).join("");

  rows?.querySelectorAll("tr[data-owner-id]").forEach((row) => {
    if (typeof row !== "undefined" && row && row.classList) row.classList.toggle("selected-entitlement-row", row.dataset.ownerId === selectedOwnerId);
  });
  if (selectedOwnerId) {
    const selectedOwner = owners.find((owner) => owner.id === selectedOwnerId);
    if (selectedOwner) renderSelectedOwner(selectedOwner);
    else clearSelectedOwner();
  }
  if (selectedBuildingCode) {
    const propertyExists = eligibility.interestRows.some((row) => row.buildingCode === selectedBuildingCode);
    if (propertyExists) renderSelectedProperty(selectedBuildingCode);
    else clearSelectedProperty();
  }
}

function renderOwnerSearchResults(matches) {
  if (ownerSearchResults) ownerSearchResults.hidden = false;
  if (!matches.length) {
    if (ownerSearchResults) ownerSearchResults.innerHTML = '<p class="search-result-message">Bu isimle eşleşen hak sahibi bulunamadı.</p>';
    return;
  }

  const sortedMatches = matches
    .slice()
    .sort((left, right) => `${left.firstName} ${left.lastName}`.localeCompare(`${right.firstName} ${right.lastName}`, "tr"));
  const visibleMatches = sortedMatches.slice(0, 25);
  const resultsMarkup = visibleMatches.map((owner) => {
    const identityNumber = owner.identityNumber || "";
    const maskedIdentity = identityNumber ? `TC ••••••••${escapeHTML(identityNumber.slice(-3))}` : "TC belirtilmemiş";
    const firstParcel = getOwnerParcels(owner)[0];
    const parcelInfo = firstParcel
      ? ` · Ada ${escapeHTML(firstParcel.ada || "—")} / Parsel ${escapeHTML(firstParcel.parcel || "—")}`
      : "";

    return `<button class="owner-search-result" type="button" data-owner-id="${escapeHTML(owner.id)}">
      <span><strong>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</strong><small>${maskedIdentity}${parcelInfo}</small></span>
      <span class="search-result-select">Seç →</span>
    </button>`;
  }).join("");
  const overflowMessage = sortedMatches.length > visibleMatches.length
    ? `<p class="search-result-message">${sortedMatches.length - visibleMatches.length} sonuç daha var; aramanızı daraltın.</p>`
    : "";
  if (ownerSearchResults) ownerSearchResults.innerHTML = `<p class="search-result-message">${matches.length} hak sahibi bulundu. Detaylarını görmek için birini seçin.</p><div class="owner-search-result-list">${resultsMarkup}</div>${overflowMessage}`;
}

function renderSelectedOwner(owner) {
  const identityNumber = owner.identityNumber || "";
  const maskedIdentity = identityNumber
    ? `••••••••${escapeHTML(identityNumber.slice(-3))}`
    : "Belirtilmemiş";
  const landArea = getOwnerLandArea(owner);
  const landRight = roundedArea(landArea * calculationSettings.conversionRate);
  const eligibility = getSettlementEligibility();
  const ownerRows = eligibility.interestRows.filter((row) => row.owner.id === owner.id);
  const ownerUnits = [...new Set(ownerRows.map((row) => eligibility.byInterestKey.get(row.key)))];
  const structureStatusLabel = {
    present: "Yapı var",
    absent: "Yapı yok",
    unknown: "Belirtilmedi"
  }[getStructureStatus(owner)];
  const permitLabel = {
    yes: "Var",
    no: "Yok",
    unknown: "Belirtilmedi"
  }[owner.constructionPermit || "unknown"];
  const parcels = getOwnerParcels(owner);
  const parcelsMarkup = parcels.length
    ? `<div class="selected-owner-parcels"><h4>Taşınmaz bilgileri</h4><ul>${parcels.map((parcel) => `<li><span>Ada ${escapeHTML(parcel.ada || "—")} / Parsel ${escapeHTML(parcel.parcel || "—")}</span><strong>Toplam ada alanı: ${parcel.totalArea ? `${escapeHTML(formatArea(parcel.totalArea))} m²` : "Belirtilmemiş"}</strong></li>`).join("")}</ul></div>`
    : "";
  const twoRoomArea = getPositiveNumber(calculationSettings.twoRoomArea) || Number(defaultCalculationSettings.twoRoomArea);
  const threeRoomArea = getPositiveNumber(calculationSettings.threeRoomArea) || Number(defaultCalculationSettings.threeRoomArea);
  const housingUnitPrice = getPositiveNumber(calculationSettings.housingUnitPrice);
  const holdingMarkup = ownerUnits.map((unit) => {
    const ownerInterest = ownerRows.find((row) => eligibility.byInterestKey.get(row.key) === unit);
    const otherMembers = unit.members
      .filter((member) => member.owner.id !== owner.id)
      .map((member) => member.owner);
    const otherNames = [...new Map(otherMembers.map((member) => [member.id, member])).values()]
      .map((member) => `${member.firstName} ${member.lastName}`.trim())
      .join(" · ");
    const comparison = unit.canChooseHousing
      ? `<div class="selected-housing-table"><table class="entitlement-table"><thead><tr><th>2+1</th><th>3+1</th></tr></thead><tbody><tr>${compareHousingOption(unit.landRight, twoRoomArea, housingUnitPrice, "2+1")}${compareHousingOption(unit.landRight, threeRoomArea, housingUnitPrice, "3+1")}</tr></tbody></table></div>`
      : "";
    const groupDetail = unit.isCombined
      ? `<small>Birleşik grup · ${unit.memberCount} hak sahibi · toplam tapu payı ${formatArea(unit.landArea)} m² · arsa hakkı ${formatArea(unit.landRight)} m²${otherNames ? ` · Diğerleri: ${escapeHTML(otherNames)}` : ""}</small>`
      : `<small>Bu taşınmazdaki tapu payınız: ${formatArea(ownerInterest.landArea)} m² · arsa hakkı ${formatArea(ownerInterest.landRight)} m²</small>`;

    return `<li>
      <div class="selected-holding-heading"><strong>${escapeHTML(unit.buildingCode || "Taşınmaz kodu belirtilmemiş")}${unit.participationNumber ? ` · İştirak no ${escapeHTML(unit.participationNumber)}` : " · İştirak no belirtilmemiş"}</strong><span class="entitlement-status${unit.canChooseHousing ? "" : " ineligible"}">${unit.isCombined ? `Birleşik grup: ${getChoiceLabel(unit)}` : getChoiceLabel(unit)}</span></div>
      ${groupDetail}
      ${comparison}
    </li>`;
  }).join("");
  const holdingsMarkup = holdingMarkup
    ? `<div class="selected-owner-holdings"><h4>Taşınmaz bazında tercih uygunluğu</h4><ul>${holdingMarkup}</ul></div>`
    : "";
  const buildingCodes = [...new Set(getOwnerInterests(owner).map((interest) => String(interest.buildingCode || "").trim()).filter(Boolean))];
  const participationWarningMarkup = renderAcodeParticipationWarning(owner);

  if (selectedOwnerDetail) selectedOwnerDetail.innerHTML = `<div class="selected-owner-header">
    <div><div class="panel-eyebrow">SEÇİLEN HAK SAHİBİ</div><h3>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</h3>${owner.fatherName ? `<p>Baba adı: ${escapeHTML(owner.fatherName)}</p>` : ""}</div>
    <button class="secondary-button clear-owner-selection" type="button">Seçimi kaldır</button>
  </div>
  <div class="selected-owner-facts">
    <div><span>TC kimlik numarası</span><strong>${maskedIdentity}</strong></div>
    <div><span>Taşınmaz payları toplamı</span><strong>${formatArea(landArea)} m²</strong></div>
    <div><span>Arsa brüt hakedişi (toplam)</span><strong>${formatArea(landRight)} m²</strong><small>Farklı taşınmazlar ayrı değerlendirilir.</small></div>
    <div><span>Yapı katkısı</span><strong>Hesaba eklenmedi</strong><small>Bu hesaplamada yapı katkısı kullanılmaz.</small></div>
    <div><span>Excel’deki inşaat alanı (ayrı)</span><strong>${getOwnerConstructionArea(owner) ? `${escapeHTML(formatArea(getOwnerConstructionArea(owner)))} m²` : "Belirtilmemiş"}</strong></div>
    <div><span>Taşınmaz kodları</span><strong>${escapeHTML(buildingCodes.join(", ") || "Belirtilmemiş")}</strong></div>
    <div><span>Yapı durumu / ruhsat</span><strong>${escapeHTML(structureStatusLabel)} / ${escapeHTML(permitLabel)}</strong></div>
    ${owner.appraisalValue ? `<div><span>Muhdesat kıymet takdir bedeli (bilgi amaçlı)</span><strong>${escapeHTML(formatMoney(Number(owner.appraisalValue)))}</strong></div>` : ""}
  </div>
  ${participationWarningMarkup}
  ${parcelsMarkup}
  ${holdingsMarkup}`;
  if (selectedOwnerDetail) selectedOwnerDetail.hidden = false;
}

function renderPropertySearchResults(matches) {
  if (propertySearchResults) propertySearchResults.hidden = false;
  if (!matches.length) {
    if (propertySearchResults) propertySearchResults.innerHTML = '<p class="search-result-message">Bu kodla eşleşen E taşınmazı bulunamadı.</p>';
    return;
  }

  const eligibility = getSettlementEligibility();
  const resultsMarkup = matches.map((code) => {
    const propertyRows = eligibility.interestRows.filter((row) => row.buildingCode === code);
    const ownerCount = new Set(propertyRows.map((row) => row.owner.id)).size;
    return `<button class="owner-search-result property-search-result" type="button" data-building-code="${escapeHTML(code)}">
      <span><strong>${escapeHTML(code)}</strong><small>${ownerCount} hak sahibi · ${propertyRows.length} taşınmaz payı</small></span>
      <span class="search-result-select">Seç →</span>
    </button>`;
  }).join("");

  if (propertySearchResults) propertySearchResults.innerHTML = `<p class="search-result-message">${matches.length} E kodlu taşınmaz bulundu. Detaylarını görmek için birini seçin.</p><div class="owner-search-result-list">${resultsMarkup}</div>`;
}

function renderSelectedProperty(buildingCode) {
  const eligibility = getSettlementEligibility();
  const propertyRows = eligibility.interestRows
    .filter((row) => row.buildingCode === buildingCode)
    .sort((left, right) => {
      const ownerOrder = `${left.owner.firstName} ${left.owner.lastName}`.localeCompare(`${right.owner.firstName} ${right.owner.lastName}`, "tr");
      return ownerOrder || left.participationNumber.localeCompare(right.participationNumber, "tr");
    });
  if (!propertyRows.length) {
    clearSelectedProperty();
    return;
  }

  const ownerCount = new Set(propertyRows.map((row) => row.owner.id)).size;
  const totalLandArea = roundedArea(propertyRows.reduce((sum, row) => sum + row.landArea, 0));
  const totalLandRight = roundedArea(totalLandArea * calculationSettings.conversionRate);
  const combinedUnits = [...new Set(propertyRows
    .map((row) => eligibility.byInterestKey.get(row.key))
    .filter((unit) => unit.isCombined))];
  const combinedGroups = combinedUnits.length
    ? `<div class="settlement-group-list">${combinedUnits.map((unit) => {
      const members = [...new Map(unit.members.map((member) => [member.owner.id, member.owner])).values()];
      const names = members.map((owner) => `${owner.firstName} ${owner.lastName}`.trim()).join(" · ");
      return `<article class="settlement-group-card">
        <div class="settlement-group-heading"><strong>${escapeHTML(buildingCode)} · İştirak no ${escapeHTML(unit.participationNumber)}</strong><span>${unit.memberCount} hak sahibi</span></div>
        <p>Toplam tapu payı: <strong>${formatArea(unit.landArea)} m²</strong> · Birleşik arsa hakkı: <strong>${formatArea(unit.landRight)} m²</strong></p>
        <span class="entitlement-status${unit.canChooseHousing ? "" : " ineligible"}">${getChoiceLabel(unit)}</span>
        <small>${escapeHTML(names)}</small>
      </article>`;
    }).join("")}</div>`
    : '<p class="settlement-empty">Bu taşınmazda birleştirilmiş iştirak grubu bulunmuyor.</p>';
  const ownerRows = propertyRows.map((row) => {
    const unit = eligibility.byInterestKey.get(row.key);
    const choice = unit.isCombined
      ? `Birleşik grup · ${unit.memberCount} hak sahibi · ${getChoiceLabel(unit)}`
      : unit.canChooseHousing
        ? "Tek başına konut veya nakit"
        : `Tek başına yalnız nakit${row.participationNumber ? "" : " · iştirak no eksik"}`;
    return `<tr>
      <td class="person-cell"><strong>${escapeHTML(row.owner.firstName)} ${escapeHTML(row.owner.lastName)}</strong>${row.owner.deceased ? "<small>Vefat kaydı</small>" : ""}</td>
      <td><strong>${formatArea(row.landArea)} m²</strong></td>
      <td><strong>${formatArea(row.landRight)} m²</strong></td>
      <td><strong>${row.participationNumber ? `İştirak no ${escapeHTML(row.participationNumber)}` : "Belirtilmemiş"}</strong></td>
      <td><span class="entitlement-status${unit.canChooseHousing ? "" : " ineligible"}">${escapeHTML(choice)}</span></td>
    </tr>`;
  }).join("");

  if (selectedPropertyDetail) selectedPropertyDetail.innerHTML = `<div class="selected-property-header">
    <div><div class="panel-eyebrow">E KODLU TAŞINMAZ · UZLAŞMA ÖZETİ</div><h3>${escapeHTML(buildingCode)} taşınmazı</h3></div>
    <button class="secondary-button clear-property-selection" type="button">Seçimi kaldır</button>
  </div>
  <div class="property-detail-summary">
    <div><span>Hak sahibi</span><strong>${ownerCount}</strong></div>
    <div><span>Taşınmaz payı</span><strong>${propertyRows.length}</strong></div>
    <div><span>Toplam tapu arsa payı</span><strong>${formatArea(totalLandArea)} m²</strong></div>
    <div><span>Toplam arsa brüt hakkı</span><strong>${formatArea(totalLandRight)} m²</strong></div>
  </div>
  <div class="property-unanimity property-search-unanimity"><p><strong>Oybirliği şartı:</strong> Bu E taşınmazındaki tüm hak sahiplerinin uzlaşması gerekir. Bir kişi bile uzlaşmazsa yapı yıkılamaz ve uzlaşma gerçekleşmez. Tercihleri “Konut tercihi” sayfasından kaydedin.</p></div>
  <div class="selected-property-groups"><h4>Birleşik iştirak grupları</h4>${combinedGroups}</div>
  <div class="property-owner-table"><h4>Bu taşınmazdaki hak sahipleri ve uzlaşma koşulları</h4><div class="entitlement-table-wrap"><table class="entitlement-table property-owner-table-inner"><thead><tr><th>Hak sahibi</th><th>Tapu arsa payı</th><th>Arsa brüt hakkı</th><th>İştirak</th><th>Tercih uygunluğu</th></tr></thead><tbody>${ownerRows}</tbody></table></div></div>`;
  if (selectedPropertyDetail) selectedPropertyDetail.hidden = false;
}

function clearSelectedOwner() {
  selectedOwnerId = null;
  if (selectedOwnerDetail) selectedOwnerDetail.hidden = true;
  selectedOwnerDetail?.replaceChildren();
  document?.querySelectorAll(".selected-entitlement-row").forEach((row) => row.classList.remove("selected-entitlement-row"));
}

function clearSelectedProperty() {
  selectedBuildingCode = null;
  if (selectedPropertyDetail) selectedPropertyDetail.hidden = true;
  selectedPropertyDetail?.replaceChildren();
}

function showOwnerFeedback(message, isError) {
  if (ownerFeedback) ownerFeedback.textContent = message;
  ownerFeedback?.classList.toggle("error", Boolean(isError));
  if (ownerFeedback) ownerFeedback.hidden = false;
}

function loadOwners() {
  try {
    if (Array.isArray(window.EXCEL_EMBEDDED_OWNERS) && window.EXCEL_EMBEDDED_OWNERS.length > 0) {
      owners = window.EXCEL_EMBEDDED_OWNERS;
    } else {
      const storedOwners = localStorage.getItem(ownersStorageKey);
      if (storedOwners) {
        owners = JSON.parse(storedOwners);
        if (!Array.isArray(owners)) throw new Error("Hak sahibi kayıtları okunamadı.");
      }
    }
  } catch (error) {
    storageReady = false;
    showOwnerFeedback("Kayıtlar yüklenemedi. Tarayıcı depolama alanını kontrol edip sayfayı yenileyin.", true);
    const __addOwnerBtn = document.querySelector("#addOwnerButton"); if (__addOwnerBtn) { __addOwnerBtn.disabled = true; }
    console.error("Hak sahibi kayıtları yüklenemedi:", error);
  }
  renderOwners();
}

function persistOwners() {
  try {
    localStorage.setItem(ownersStorageKey, JSON.stringify(owners));
    return true;
  } catch (error) {
    showOwnerFeedback("Kayıt saklanamadı. Tarayıcı depolama alanı kullanılamıyor veya dolu.", true);
    console.error("Hak sahibi kaydı saklanamadı:", error);
    return false;
  }
}

function normalizeColumnName(name) {
  return String(name || "")
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]/g, "")
    .trim();
}

function buildExcelColumnMap(headers) {
  const fieldAliases = {
    firstName: ["ad", "adi", "adsoyad", "adsoyadi", "unvan", "name"],
    lastName: ["soyad", "soyadi", "surname"],
    fatherName: ["babaadi", "baba adi", "babaadı", "fathername"],
    identityNumber: ["tckimlik", "tckimlikno", "tc", "kimlik", "tcno", "identitynumber", "tcno11"],
    buildingCode: ["tasinmankodu", "tasinmaz kodu", "buildingcode", "e kodu", "ekodu", "ada", "parsel"],
    landArea: ["arsapayi", "arsa payi", "pay", "landarea", "ar_sa_payi", "yuzolcum", "m2", "hisseye düşen gerçek alan (m²)"],
participationNumber: ["isitrakno", "isikrak no", "is participation", "participationnumber", "katilimno", "katilim no", "is participation number"],
constructionArea: ["insaat alani", "insaatalanı", "constructionarea", "yapıalanı", "inşaa alanı (m²)"],
    structureStatus: ["yapidurumu", "yapı durumu", "structurestatus"],
    constructionPermit: ["ruhsat", "yapiruhsatı", "constructionpermit", "kullanimizni"],
    appraisalValue: ["deger", "değer", "takdirbedeli", "muhdesat", "appraisalvalue", "fiyat"]
  };

  const columnMap = {};
  headers.forEach((header, index) => {
    const normalized = normalizeColumnName(header);
    for (const [field, aliases] of Object.entries(fieldAliases)) {
      if (aliases.includes(normalized) || normalized.includes(field)) {
        columnMap[field] = index;
        break;
      }
    }
  });
  return columnMap;
}

function parseExcelRowToOwner(row, columnMap, rowIndex) {
  const getCell = (field) => {
    const idx = columnMap[field];
    return idx !== undefined ? String(row[idx] || "").trim() : "";
  };

  const firstName = getCell("firstName") || `Sahibi ${rowIndex}`;
  const lastName = getCell("lastName") || "";
  const identityNumber = getCell("identityNumber");
  const buildingCode = getCell("buildingCode");
  const landArea = getCell("landArea");
  const participationNumber = getCell("participationNumber");
  const constructionArea = getCell("constructionArea");

  // Build interest object from available fields
  const interest = {
    buildingCode,
    landArea,
    constructionArea,
    participationNumber: participationNumber || "",
    cashSettlementAmount: ""
  };

  // Build parcels array with ada/parcel/totalArea from interest or separate fields
  const ada = getCell("ada") || buildingCode;
  const parcel = getCell("parcel");
  const totalArea = getCell("totalArea");

  const interests = [];
  if (buildingCode || landArea) {
    interests.push(interest);
  }

  const parcels = [];
  if (ada || parcel || totalArea) {
    parcels.push({
      ada: ada || "",
      parcel: parcel || "",
      totalArea: totalArea || ""
    });
  }

  return {
    id: `excel-${rowIndex}-${Date.now()}`,
    firstName,
    lastName,
    fatherName: getCell("fatherName"),
    identityNumber,
    landArea: landArea || "",
    constructionArea: constructionArea || "",
    buildingCode,
    participationNumber: participationNumber || "",
    interests,
    structureStatus: getCell("structureStatus") || "unknown",
    constructionPermit: getCell("constructionPermit") || "unknown",
    appraisalValue: getCell("appraisalValue") || "",
    parcels,
    deceased: false,
    heirs: [],
    source: "excel"
  };
}

function showExcelImportBanner(message, isError = false, isSuccess = false) {
  if (!excelImportBanner) return;
  if (typeof excelImportTitle !== "undefined" && excelImportTitle) excelImportTitle.textContent = isError ? "Excel hata" : isSuccess ? "Excel tamam" : "Excel içe aktarma";
  if (typeof excelImportMessage !== "undefined" && excelImportMessage) excelImportMessage.textContent = message;
  if (typeof excelImportBanner !== "undefined" && excelImportBanner && excelImportBanner.classList) excelImportBanner.classList.toggle("error", isError);
  if (excelImportBanner) excelImportBanner.hidden = false;
}

function isStaffSessionActive() {
  try {
    if (typeof currentRole !== "undefined" && currentRole === "staff") return true;
    if (typeof sessionRole !== "undefined" && sessionRole === "staff") return true;
    const lbl = (document.querySelector("#currentSessionLabel")?.textContent || "").toLowerCase();
    if (lbl.includes("personel")) return true;
  } catch (_) {}
  return false;
}

function updateStaffExcelPanelVisibility() {
  const panel = document.querySelector("#staffExcelPanel");
  const statusEl = document.querySelector("#staffExcelStatusText");
  if (!panel) return;
  const active = isStaffSessionActive();
  if (panel) panel.hidden = !active;
  if (active && statusEl && typeof owners !== "undefined") {
    const excelCount = owners.filter((o) => o.source === "excel").length;
    if (typeof statusEl !== "undefined" && statusEl) statusEl.textContent = `Sistemde toplam ${owners.length} hak sahibi kaydı var (${excelCount} kayıt Excel kaynaklı).`;
  }
}

function downloadStaffExcelTemplate() {
  if (typeof XLSX === "undefined") {
    alert("Excel kütüphanesi (XLSX) yüklenemedi.");
    return;
  }
  const headers = [
    "Ad Soyad",
    "Soyad",
    "TC Kimlik No",
    "Baba Adı",
    "Ada",
    "Parsel",
    "Ada Alanı",
    "Tapuda Yazan Alan",
    "İştirak No",
    "Taşınmaz Kodu",
    "İnşaat Alanı",
    "Yapı Durumu",
    "Ruhsat",
    "Takdir Bedeli"
  ];
  const sampleRow = [
    "Örnek Ad",
    "Örnek Soyad",
    "12345678901",
    "Baba Adı",
    "6842",
    "1",
    "8895.06",
    "125.50",
    "101",
    "E-01",
    "100.00",
    "Mevcut",
    "Ruhsatlı",
    "0"
  ];
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet([headers, sampleRow]);
  XLSX.utils.book_append_sheet(wb, ws, "Hak Sahipleri");
  XLSX.writeFile(wb, "hak_sahibi_taslak.xlsx");
  const statusEl = document.querySelector("#staffExcelStatusText");
  if (statusEl) statusEl.textContent = "Taslak Excel dosyası (hak_sahibi_taslak.xlsx) indirildi.";
}

function parseUploadedWorkbookToOwners(arrayBuffer) {
  const wb = XLSX.read(arrayBuffer, { type: "array" });
  const preferred = wb.SheetNames.find((n) => String(n).trim().toUpperCase() === "MUVAFAKATNAME DURUM") || wb.SheetNames[0];
  const ws = wb.Sheets[preferred];
  const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
  if (!rows || rows.length < 2) {
    throw new Error("Excel sayfasında veri satırı bulunamadı.");
  }

  let headerRowIdx = 0;
  let bestMap = {};
  let bestScore = -1;
  for (let i = 0; i < Math.min(rows.length, 10); i++) {
    const r = rows[i];
    if (!Array.isArray(r)) continue;
    const map = buildExcelColumnMap(r);
    const score = Object.keys(map).length;
    if (score > bestScore) {
      bestScore = score;
      headerRowIdx = i;
      bestMap = map;
    }
  }

  const imported = [];
  for (let i = headerRowIdx + 1; i < rows.length; i++) {
    const row = rows[i];
    if (!Array.isArray(row) || row.every((c) => c === null || c === undefined || String(c).trim() === "")) continue;
    const parsed = parseExcelRowToOwner(row, bestMap, i - headerRowIdx);
    const fullAd = String(parsed.firstName || "").trim();
    if (!parsed.lastName && fullAd.includes(" ")) {
      const parts = fullAd.split(/\s+/);
      parsed.lastName = parts.pop();
      parsed.firstName = parts.join(" ");
    }
    imported.push(parsed);
  }
  return imported;
}

async function handleStaffExcelFileUpload(file) {
  const statusEl = document.querySelector("#staffExcelStatusText");
  if (!isStaffSessionActive()) {
    if (statusEl) statusEl.textContent = "Bu işlem yalnızca personel girişinde yapılabilir.";
    return;
  }
  if (!file || typeof XLSX === "undefined") return;
  try {
    const buf = await file.arrayBuffer();
    const imported = parseUploadedWorkbookToOwners(buf);
    if (!imported.length) {
      showExcelImportBanner("Yüklenen dosyada içe aktarılacak hak sahibi satırı bulunamadı.", true);
      return;
    }
    const previousOwners = owners.slice();
    try {
      const backupBlob = new Blob([JSON.stringify(previousOwners, null, 2)], { type: "application/json" });
      const backupUrl = URL.createObjectURL(backupBlob);
      const a = document.createElement("a");
      a.href = backupUrl;
      a.download = `hak_sahipleri_yedek_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(backupUrl), 1000);
    } catch (_) {}
    const nonExcelOwners = owners.filter((o) => o.source !== "excel");
    owners = [...nonExcelOwners, ...imported];
    if (persistOwners()) {
      localStorage.setItem(excelImportKey, "true");
      if (typeof renderOwners === "function") renderOwners();
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
      updateStaffExcelPanelVisibility();
      showExcelImportBanner(`${imported.length} hak sahibi "${file.name}" dosyasından yüklendi.`, false, true);
      if (statusEl) statusEl.textContent = `"${file.name}" dosyasından ${imported.length} kayıt aktarıldı.`;
    } else {
      owners = previousOwners;
      showExcelImportBanner("Yüklenen Excel kayıtları kaydedilemedi (depolama alanı dolu).", true);
    }
  } catch (err) {
    console.error("Personel Excel yükleme hatası:", err);
    showExcelImportBanner("Excel dosyası okunamadı: " + (err && err.message ? err.message : "Geçersiz dosya"), true);
  }
}

document.addEventListener("click", (ev) => {
  if (ev.target.closest("#downloadExcelTemplateBtn")) {
    if (!isStaffSessionActive()) return;
    downloadStaffExcelTemplate();
  }
  if (ev.target.closest("#logoutBtn")) {
    setTimeout(updateStaffExcelPanelVisibility, 50);
  }
});

document.addEventListener("change", async (ev) => {
  const input = ev.target.closest("#staffExcelUploadInput");
  if (!input) return;
  const file = input.files && input.files[0];
  input.value = "";
  if (file) {
    await handleStaffExcelFileUpload(file);
  }
});

setInterval(updateStaffExcelPanelVisibility, 400);
setTimeout(updateStaffExcelPanelVisibility, 150);

async function fetchAndImportExcelOwners() {
  if (!excelImportBanner) return;

  const alreadyImported = localStorage.getItem(excelImportKey);
  const embeddedOwners = window.EXCEL_EMBEDDED_OWNERS;
  if (alreadyImported === "true" && owners.length > 0) {
    if (!Array.isArray(embeddedOwners) || !embeddedOwners.length) return;
    const storedExcelOwners = owners.filter((owner) => owner.source === "excel");
    const storedExcelOwnersById = new Map(storedExcelOwners.map((owner) => [owner.id, owner]));
    const embeddedDataIsCurrent = storedExcelOwners.length === embeddedOwners.length &&
      embeddedOwners.every((owner) =>
        JSON.stringify(storedExcelOwnersById.get(owner.id)) === JSON.stringify(owner)
      );
    if (embeddedDataIsCurrent) return;
  }

  // 1. Önce gömülü Excel verilerini kullan (file:/// için)
  if (Array.isArray(embeddedOwners) && embeddedOwners.length > 0) {
    const previousOwners = owners;
    const nonExcelOwners = owners.filter((owner) => owner.source !== "excel");
    owners = [...nonExcelOwners, ...embeddedOwners];

    if (persistOwners()) {
      localStorage.setItem(excelImportKey, "true");
      renderOwners();
      renderEntitlementResults();
      showExcelImportBanner(
        `${embeddedOwners.length} hak sahibi gömülü Excel verisinden yüklendi veya güncellendi.`,
        false,
        true
      );
      setTimeout(() => { excelImportBanner.hidden = true; }, 8000);
    } else {
      owners = previousOwners;
      showExcelImportBanner("Excel kayıtları kaydedilemedi (depolama alanı dolu).", true);
    }
    return;
  }

  // 2. Gömülü veri yoksa dosyayı fetch et (sunucu üzerinden)
  try {
    const response = await fetch(excelFileName);
    if (!response.ok) {
      showExcelImportBanner("Excel dosyası bulunamadı (1. ETAP 2. KISIM İCMAL ÇALIŞMASI 17.06.2026.xlsx). Manuel kayıtleme kullanılabilir.", false);
      return;
    }

    const arrayBuffer = await response.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: "array" });

    // MUVAFAKATNAME DURUM sayfasını bulun
    const targetSheetName = "MUVAFAKATNAME DURUM";
    let sheetName = workbook.SheetNames[0];
    let worksheet = workbook.Sheets[sheetName];

    if (workbook.SheetNames.includes(targetSheetName)) {
      sheetName = targetSheetName;
      worksheet = workbook.Sheets[sheetName];
    }

    // Başlıklar 3. satırda (index 2), veriler 3. satırdan sonra
    const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    if (!data || data.length < 4) {
      showExcelImportBanner("Excel dosyasında yeterli veri bulunamadı (başlıklar 3. satırda gerekli).", true);
      return;
    }

    // 3. satırdaki başlıkları kullan (index 2)
    const headers = data[2];
    const columnMap = buildExcelColumnMap(headers);

    if (!columnMap.firstName && !columnMap.lastName && !columnMap.identityNumber) {
      showExcelImportBanner("Excel sütun başlıkları tanınamadı (Ad, Soyad, TC Kimlik vb. gerekli).", true);
      return;
    }

    // 3. satır sonrası verileri oku (index 3 ve sonrası)
    const importedOwners = [];
    for (let i = 3; i < data.length; i++) {
      const row = data[i];
      if (!row || row.every((cell) => cell === null || cell === undefined || String(cell).trim() === "")) continue;
      const owner = parseExcelRowToOwner(row, columnMap, i - 2);
      importedOwners.push(owner);
    }

    if (importedOwners.length === 0) {
      showExcelImportBanner("İçe aktarılabilir hak sahibi kaydı bulunamadı.", true);
      return;
    }

    const existingIds = new Set(owners.map((o) => o.id));
    const newOwners = importedOwners.filter((o) => !existingIds.has(o.id));
    owners.push(...newOwners);

    if (persistOwners()) {
      localStorage.setItem(excelImportKey, "true");
      renderOwners();
      renderEntitlementResults();
      showExcelImportBanner(
        `${newOwners.length} hak sahibi Excel'den içe aktarıldı.`,
        false,
        true
      );
      setTimeout(() => { excelImportBanner.hidden = true; }, 8000);
    } else {
      showExcelImportBanner("Excel kayıtları kaydedilemedi (depolama alanı dolu).", true);
    }
  } catch (error) {
    console.error("Excel içe aktarma hatası:", error);
    showExcelImportBanner(`Excel okunamadı: ${error.message}`, true);
  }
}

let selectedDirectoryOwnerId = null;

function normalizeTurkishSearch(text) {
return String(text || "")
.toLocaleLowerCase("tr")
.replaceAll("ı", "i")
.replaceAll("İ", "i")
.replaceAll("ğ", "g")
.replaceAll("ü", "u")
.replaceAll("ş", "s")
.replaceAll("ö", "o")
.replaceAll("ç", "c")
.trim();
}

function updateOwnerDirectorySearchUI() {
const searchInput = document.querySelector("#ownerDirectorySearchInput");
const resultsBox = document.querySelector("#ownerDirectorySearchResults");
const selectedBar = document.querySelector("#ownerDirectorySelectedBar");
const selectedText = document.querySelector("#ownerDirectorySelectedText");
if (!searchInput || !resultsBox || !selectedBar || !selectedText) return;

const q = normalizeTurkishSearch(searchInput.value);
if (q) {
const matches = owners.filter((o) =>
  normalizeTurkishSearch(`${o.firstName || ""} ${o.lastName || ""}`).includes(q)
).slice(0, 12);
if (resultsBox) resultsBox.hidden = false;
resultsBox?.replaceChildren();
if (!matches.length) {
  const empty = document.createElement("span");
  empty.style.fontSize = "13px";
  if (typeof empty !== "undefined" && empty) empty.textContent = "Eşleşen hak sahibi bulunamadı.";
  resultsBox?.append(empty);
} else {
  const directoryEligibility = typeof getSettlementEligibility === "function" ? getSettlementEligibility() : null;
  matches.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "secondary-button";
    btn.dataset.selectDirectoryOwner = m.id;
    btn.style.display = "inline-flex";
    btn.style.alignItems = "center";
    btn.style.gap = "8px";
    btn.style.flexWrap = "wrap";
    const codeInfo = m.buildingCode ? ` · ${m.buildingCode}` : "";
    const nameSpan = document.createElement("span");
    if (typeof nameSpan !== "undefined" && nameSpan) nameSpan.textContent = `${m.firstName} ${m.lastName}${codeInfo}`;
    btn?.append(nameSpan);

    const badgeSpan = document.createElement("span");
    const rowKeys = new Set(
      (directoryEligibility?.interestRows || [])
        .filter((row) => row.owner.id === m.id)
        .map((row) => row.key)
    );
    const prefs = (typeof storedPreferences !== "undefined" ? storedPreferences : []).filter((pref) =>
      pref.createdByOwnerId === m.id || (pref.memberKeys || []).some((key) => rowKeys.has(key))
    );
    badgeSpan.style.padding = "2px 8px";
    badgeSpan.style.borderRadius = "999px";
    badgeSpan.style.fontSize = "11px";
    badgeSpan.style.fontWeight = "600";
    if (!prefs.length) {
      badgeSpan.style.background = "#fef9c3";
      badgeSpan.style.border = "1px solid #fde047";
      badgeSpan.style.color = "#713f12";
      if (typeof badgeSpan !== "undefined" && badgeSpan) badgeSpan.textContent = "Henüz tercih yapmadı";
    } else {
      const typesText = prefs.map((pref) => {
        const kind = pref.type === "cash" ? "Nakit uzlaşması" : "Konut tercihi";
        const mode = pref.mode === "group" ? "Ortak" : "Tek başına";
        const detail = pref.type !== "cash" && pref.housingType ? ` · ${pref.housingType}` : "";
        return `${kind} (${mode}${detail})`;
      }).join(" — ");
      badgeSpan.style.background = "#dcfce7";
      badgeSpan.style.border = "1px solid #86efac";
      badgeSpan.style.color = "#14532d";
      if (typeof badgeSpan !== "undefined" && badgeSpan) badgeSpan.textContent = `Tercih yapıldı: ${typesText}`;
    }
    btn?.append(badgeSpan);
    resultsBox?.append(btn);
  });
}
} else {
if (resultsBox) resultsBox.hidden = true;
resultsBox?.replaceChildren();
}

const chosen = selectedDirectoryOwnerId
? owners.find((o) => o.id === selectedDirectoryOwnerId)
: null;
if (chosen) {
if (selectedBar) selectedBar.hidden = false;
const dirElig = typeof getSettlementEligibility === "function" ? getSettlementEligibility() : null;
const selRowKeys = new Set(
  (dirElig?.interestRows || [])
    .filter((row) => row.owner.id === chosen.id)
    .map((row) => row.key)
);
const selPrefs = (typeof storedPreferences !== "undefined" ? storedPreferences : []).filter((pref) =>
  pref.createdByOwnerId === chosen.id || (pref.memberKeys || []).some((key) => selRowKeys.has(key))
);
selectedText?.replaceChildren();
const titleNode = document.createElement("span");
if (typeof titleNode !== "undefined" && titleNode) titleNode.textContent = `Seçili hak sahibi: ${chosen.firstName} ${chosen.lastName} `;
const statusPill = document.createElement("span");
statusPill.style.display = "inline-flex";
statusPill.style.alignItems = "center";
statusPill.style.padding = "2px 9px";
statusPill.style.borderRadius = "999px";
statusPill.style.fontSize = "12px";
statusPill.style.fontWeight = "600";
if (!selPrefs.length) {
  statusPill.style.background = "#fef9c3";
  statusPill.style.border = "1px solid #fde047";
  statusPill.style.color = "#713f12";
  if (typeof statusPill !== "undefined" && statusPill) statusPill.textContent = "Henüz tercih yapmadı";
} else {
  const typesText = selPrefs.map((pref) => {
    const kind = pref.type === "cash" ? "Nakit uzlaşması" : "Konut tercihi";
    const mode = pref.mode === "group" ? "Ortak" : "Tek başına";
    const detail = pref.type !== "cash" && pref.housingType ? ` · ${pref.housingType}` : "";
    return `${kind} (${mode}${detail})`;
  }).join(" — ");
  statusPill.style.background = "#dcfce7";
  statusPill.style.border = "1px solid #86efac";
  statusPill.style.color = "#14532d";
  if (typeof statusPill !== "undefined" && statusPill) statusPill.textContent = `Tercih yapıldı: ${typesText}`;
}
selectedText?.append(titleNode, statusPill);
} else {
selectedDirectoryOwnerId = null;
if (selectedBar) selectedBar.hidden = true;
if (typeof selectedText !== "undefined" && selectedText) selectedText.textContent = "";
}
}

function getOwnerSaveFn() {
  if (typeof saveOwners === "function") return saveOwners;
  if (typeof persistOwners === "function") return persistOwners;
  return null;
}

function renderMissingTcPanel() {
  const panel = document.querySelector("#missingTcPanel");
  const listEl = document.querySelector("#missingTcList");
  const countEl = document.querySelector("#missingTcCount");
  if (!panel || !listEl || !countEl) return;

  const isStaff = typeof activeSession !== "undefined" && activeSession?.role !== "owner";
  if (panel) panel.hidden = !isStaff;
  if (!isStaff) return;

  const missingOwners = (Array.isArray(owners) ? owners : []).filter((o) => {
    const tc = String(o.identityNumber || "").replace(/\D/g, "");
    return tc.length !== 11;
  });
  if (typeof countEl !== "undefined" && countEl) countEl.textContent = `${missingOwners.length} kişi`;

  if (!missingOwners.length) {
    if (listEl) listEl.innerHTML = '<p class="search-result-message">TC kimlik numarası eksik hak sahibi bulunmuyor.</p>';
    return;
  }

  if (listEl) listEl.innerHTML = missingOwners.slice(0, 30).map((o) => {
    const fullName = `${o.firstName || ""} ${o.lastName || ""}`.trim() || "İsimsiz hak sahibi";
    const codeInfo = o.buildingCode ? ` · ${escapeHTML(o.buildingCode)}` : "";
    const currentTc = String(o.identityNumber || "").replace(/\D/g, "");
    return `<div class="panel" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;" data-missing-tc-row="${escapeHTML(o.id)}">
      <div>
        <strong>${escapeHTML(fullName)}</strong><small>${codeInfo}</small>
        <div style="font-size:12px;opacity:0.8;">Mevcut TC: ${currentTc ? escapeHTML(currentTc) : "Tanımlanmamış"}</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <input type="text" inputmode="numeric" maxlength="11" pattern="[0-9]{11}" placeholder="11 haneli TC no" value="${escapeHTML(currentTc)}" data-tc-input="${escapeHTML(o.id)}" style="width:160px;padding:6px 10px;border-radius:8px;border:1px solid rgba(15,23,42,0.2);">
        <button class="primary-button" type="button" data-save-owner-tc="${escapeHTML(o.id)}">TC kaydet</button>
      </div>
    </div>`;
  }).join("") + (missingOwners.length > 30
    ? `<p class="search-result-message">${missingOwners.length - 30} kayıt daha var; yeni TC kaydettikçe liste güncellenir.</p>`
    : "");
}

if (!window.__missingTcSaveBound) {
  window.__missingTcSaveBound = true;
  document.addEventListener("click", (event) => {
    const saveBtn = event.target.closest("[data-save-owner-tc]");
    if (!saveBtn) return;
    if (typeof activeSession !== "undefined" && activeSession?.role === "owner") return;
    const ownerId = saveBtn.dataset.saveOwnerTc;
    const input = document.querySelector(`[data-tc-input="${CSS.escape(ownerId)}"]`);
    if (!input) return;
    const cleanTc = String(input.value || "").replace(/\D/g, "");
    if (cleanTc.length !== 11) {
      input.focus();
      if (typeof showOwnerFeedback === "function") {
        showOwnerFeedback("Lütfen 11 haneli geçerli bir TC kimlik numarası girin.", true);
      }
      return;
    }
    const targetOwner = owners.find((o) => String(o.id) === String(ownerId));
    if (!targetOwner) return;
    targetOwner.identityNumber = cleanTc;
    const saver = getOwnerSaveFn();
    if (saver) saver();
    if (typeof showOwnerFeedback === "function") {
      showOwnerFeedback(`${targetOwner.firstName} ${targetOwner.lastName || ""} için TC (${cleanTc}) kaydedildi; hak sahibi artık bu TC ile giriş yapabilir.`, false);
    }
    if (typeof renderOwners === "function") renderOwners();
  });
}

function renderOwners() {
  renderMissingTcPanel();
{ const _el = document.querySelector("#ownerCount"); if (_el) _el.textContent = `${owners.length} kayıt`; }
updateOwnerDirectorySearchUI();

const visibleOwners = selectedDirectoryOwnerId
? owners.filter((o) => o.id === selectedDirectoryOwnerId)
: owners;

if (!visibleOwners.length) {
if (ownerList) ownerList.innerHTML = '<div class="empty-owners panel"><span class="empty-owners-icon">+</span><h3>Henüz hak sahibi kaydı yok</h3><p>Yeni bir kayıt oluşturmak için “Hak sahibi ekle” düğmesini kullanın.</p></div>';
return;
}

if (!selectedDirectoryOwnerId) {
    if (ownerList) ownerList.innerHTML = '<div class="empty-owners panel"><span class="empty-owners-icon">⌕</span><h3>Hak sahibi seçilmedi</h3><p>Yukarıdaki arama kutusuna ad veya soyad yazıp listeden bir hak sahibi seçin.</p></div>';
    return;
  }


  if (!visibleOwners.length) {
    selectedDirectoryOwnerId = null;
    if (ownerList) ownerList.innerHTML = '<div class="empty-owners panel"><span class="empty-owners-icon">⌕</span><h3>Hak sahibi seçilmedi</h3><p>Yukarıdaki arama kutusuna ad veya soyad yazıp listeden bir hak sahibi seçin.</p></div>';
    return;
  }

  if (ownerList) ownerList.innerHTML = visibleOwners.map((owner) => {
const identityNumber = String(owner.identityNumber || "").trim();
const parcels = getOwnerParcels(owner);
const interests = getOwnerInterests(owner);
const totalLandArea = getOwnerLandArea(owner);
const participationWarningMarkup = renderAcodeParticipationWarning(owner);
const holdingsMarkup = interests.length
  ? `<div class="owner-parcels"><strong>Arsa payları ve taşınmaz bilgileri</strong><ul>${interests.map((interest, index) => {
    const parcel = parcels.length === 1
      ? parcels[0]
      : parcels.length === interests.length
        ? parcels[index]
        : null;
    const location = [
      parcel?.ada && `Ada ${parcel.ada}`,
      parcel?.parcel && `Parsel ${parcel.parcel}`
    ].filter(Boolean).map(escapeHTML).join(" / ");
    const propertyCode = interest.buildingCode
      ? `Bina kodu: ${escapeHTML(interest.buildingCode)}`
      : "Bina kodu belirtilmemiş";
    const participation = interest.participationNumber
      ? ` · İştirak no: ${escapeHTML(interest.participationNumber)}`
      : "";
    const area = interest.landArea
      ? `${escapeHTML(formatArea(interest.landArea))} m²`
      : "Belirtilmemiş";
    const totalArea = parcel?.totalArea
      ? ` · Toplam ada alanı: ${escapeHTML(formatArea(parcel.totalArea))} m²`
      : "";
    return `<li><span>${propertyCode}${participation}<br>${location || "Ada / parsel belirtilmemiş"}${totalArea}</span><strong>Arsa payı: ${area}</strong></li>`;
  }).join("")}</ul></div>`
  : "";

return `<article class="owner-card panel">
  <div class="owner-card-top">
    <div><h3>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</h3>${owner.fatherName ? `<p class="owner-father-name">Baba adı: ${escapeHTML(owner.fatherName)}</p>` : ""}<span class="owner-status${owner.deceased ? " deceased" : ""}">${owner.deceased ? "Vefat etti" : "Aktif hak sahibi"}</span></div>
    <button class="secondary-button edit-owner-button" type="button" data-owner-id="${escapeHTML(owner.id)}">Düzenle</button>
  </div>
  ${participationWarningMarkup}
  <div class="owner-details">
    <div><span>TC kimlik numarası</span><strong>${identityNumber ? escapeHTML(identityNumber) : "Belirtilmemiş"}</strong></div>
    <div><span>Arsa payı toplamı</span><strong>${escapeHTML(formatArea(totalLandArea))} m²</strong></div>
    ${getOwnerConstructionArea(owner) ? `<div><span>Hisseye düşen inşaat alanı</span><strong>${escapeHTML(formatArea(getOwnerConstructionArea(owner)))} m²</strong></div>` : ""}
  </div>
  ${holdingsMarkup}
</article>`;
}).join("");
}

function createHoldingRow(interest) {
  const row = document.createElement("div");
  row.className = "holding-row";
  if (row) row.innerHTML = `<label class="form-field"><span>Taşınmaz kodu</span><input name="holdingBuildingCode" maxlength="80" value="${escapeHTML(interest.buildingCode || "")}"></label>
    <label class="form-field"><span>Tapu arsa payı (m²)</span><input name="holdingLandArea" type="number" min="0.01" step="0.01" required value="${escapeHTML(interest.landArea || "")}"></label>
    <label class="form-field"><span>İştirak numarası (isteğe bağlı)</span><input name="holdingParticipationNumber" type="number" min="1" step="1" value="${escapeHTML(normalizeParticipationNumber(interest.participationNumber))}"></label>
    <label class="form-field"><span>İnşaat alanı (m², bilgi amaçlı)</span><input name="holdingConstructionArea" type="number" min="0" step="0.01" value="${escapeHTML(interest.constructionArea || "")}"></label>
    <label class="form-field"><span>Nakit uzlaşma bedeli (TL, Excel)</span><input name="holdingCashSettlementAmount" type="number" min="0" step="0.01" value="${escapeHTML(interest.cashSettlementAmount ?? "")}"></label>
    <button class="remove-holding-button" type="button" aria-label="Taşınmaz payını kaldır">×</button>`;
  holdingList?.append(row);
}

function createHeirRow(heir) {
  const row = document.createElement("div");
  row.className = "heir-row";
  if (row) row.innerHTML = `<label class="form-field"><span>Adı</span><input name="heirFirstName" required maxlength="60" value="${escapeHTML(heir.firstName || "")}"></label>
    <label class="form-field"><span>Soyadı</span><input name="heirLastName" required maxlength="60" value="${escapeHTML(heir.lastName || "")}"></label>
    <label class="form-field"><span>TC kimlik numarası</span><input name="heirIdentityNumber" inputmode="numeric" pattern="[0-9]{11}" minlength="11" maxlength="11" required value="${escapeHTML(heir.identityNumber || "")}"></label>
    <label class="form-field"><span>Pay (m², isteğe bağlı)</span><input name="heirLandArea" type="number" min="0" step="0.01" value="${escapeHTML(heir.landArea || "")}"></label>
    <button class="remove-heir-button" type="button" aria-label="İntikal kişisini kaldır">×</button>`;
  heirList?.append(row);
}

function createParcelRow(parcel) {
  const row = document.createElement("div");
  row.className = "parcel-row";
  if (row) row.innerHTML = `<label class="form-field"><span>Ada</span><input name="parcelAda" maxlength="30" value="${escapeHTML(parcel.ada || "")}"></label>
    <label class="form-field"><span>Parsel</span><input name="parcelNumber" maxlength="30" value="${escapeHTML(parcel.parcel || "")}"></label>
    <label class="form-field"><span>Toplam ada alanı (m²)</span><input name="parcelTotalArea" type="number" min="0" step="0.01" value="${escapeHTML(parcel.totalArea || "")}"></label>
    <button class="remove-parcel-button" type="button" aria-label="Taşınmaz bilgisini kaldır">×</button>`;
  parcelList?.append(row);
}

function openOwnerForm(owner) {
  ownerForm?.reset();
  holdingList?.replaceChildren();
  heirList?.replaceChildren();
  parcelList?.replaceChildren();
  ownerForm.elements.ownerId.value = owner ? owner.id : "";
  { const _el = document.querySelector("#ownerFormTitle"); if (_el) _el.textContent = owner ? "Hak sahibi bilgilerini güncelle" : "Yeni hak sahibi"; }
  if (owner) {
    ownerForm.elements.firstName.value = owner.firstName;
    ownerForm.elements.lastName.value = owner.lastName;
    ownerForm.elements.fatherName.value = owner.fatherName || "";
    ownerForm.elements.identityNumber.value = owner.identityNumber;
    ownerForm.elements.structureStatus.value = getStructureStatus(owner);
    ownerForm.elements.constructionPermit.value = owner.constructionPermit || "unknown";
    ownerForm.elements.appraisalValue.value = owner.appraisalValue || "";
    deceasedInput.checked = Boolean(owner.deceased);
    (owner.heirs || []).forEach(createHeirRow);
  }
  const interests = owner ? getOwnerInterests(owner) : [{}];
  interests.forEach(createHoldingRow);
  const parcels = owner ? getOwnerParcels(owner) : [];
  if (parcels.length) parcels.forEach(createParcelRow);
  else createParcelRow({});
  if (heirsSection) heirsSection.hidden = !deceasedInput.checked;
  if (ownerFormPanel) ownerFormPanel.hidden = false;
  ownerFormPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
  ownerForm.elements.firstName.focus();
}

function closeOwnerForm() {
  if (ownerFormPanel) ownerFormPanel.hidden = true;
  ownerForm?.reset();
  holdingList?.replaceChildren();
  heirList?.replaceChildren();
  parcelList?.replaceChildren();
}

document.querySelector("#addOwnerButton")?.addEventListener("click", () => {
  if (ownerFeedback) ownerFeedback.hidden = true;
  openOwnerForm();
});
document.querySelector("#closeOwnerForm")?.addEventListener("click", closeOwnerForm);
document.querySelector("#cancelOwnerForm")?.addEventListener("click", closeOwnerForm);
document.querySelector("#addHeirButton")?.addEventListener("click", () => createHeirRow({}));
document.querySelector("#addParcelButton")?.addEventListener("click", () => createParcelRow({}));
document.querySelector("#addHoldingButton")?.addEventListener("click", () => createHoldingRow({}));
document.querySelector("#toggleCalculationSettings")?.addEventListener("click", (event) => {
  const isOpen = calculationSettingsPanel.hidden;
  if (calculationSettingsPanel) calculationSettingsPanel.hidden = !isOpen;
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) calculationSettingsPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
});
document.querySelector("#cancelCalculationSettings")?.addEventListener("click", () => {
  if (calculationSettingsPanel) calculationSettingsPanel.hidden = true;
  document.querySelector("#toggleCalculationSettings").setAttribute("aria-expanded", "false");
});
calculationSettingsForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(calculationSettingsForm);
  const updatedSettings = {
    conversionRate: 0.67,
    twoRoomArea: formData.get("twoRoomArea"),
    threeRoomArea: formData.get("threeRoomArea"),
    housingUnitPrice: formData.get("housingUnitPrice"),
    additionalUnitPrice: formData.get("additionalUnitPrice"),
    landUnitValue: formData.get("landUnitValue")
  };

  try {
    localStorage.setItem(calculationSettingsKey, JSON.stringify(updatedSettings));
    calculationSettings = updatedSettings;
    renderEntitlementResults();
    showCalculationFeedback("Değerler kaydedildi; hakediş karşılaştırmaları güncellendi.", false);
  } catch (error) {
    showCalculationFeedback("Değerler kaydedilemedi. Tarayıcı depolama alanını kontrol edin.", true);
    console.error("Hesaplama değerleri saklanamadı:", error);
  }
});
manualHousingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  renderManualHousingResults();
});
preferenceSearchForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = preferenceSearchInput.value.trim();
  const normalizedQuery = normalizeSearchText(query);
  const identityQuery = query.replace(/\D/g, "");
  if (normalizedQuery.length < 2 && identityQuery.length < 2) {
    if (preferenceSearchResults) preferenceSearchResults.innerHTML = '<p class="search-result-message">Arama için en az iki harf veya rakam girin.</p>';
    if (preferenceSearchResults) preferenceSearchResults.hidden = false;
    return;
  }

  let searchableOwners = owners;
  if (activeSession?.role === "owner") {
    const accessibleOwnerIds = getAccessibleOwnerIds(activeSession.ownerId);
    searchableOwners = owners.filter((owner) => accessibleOwnerIds.has(owner.id));
  }
  const matches = searchableOwners.filter((owner) => {
    const nameMatches = normalizeSearchText(`${owner.firstName} ${owner.lastName}`).includes(normalizedQuery);
    const identityNumber = String(owner.identityNumber || "").replace(/\D/g, "");
    const identityMatches = identityQuery.length >= 2 && identityNumber.includes(identityQuery);
    return nameMatches || identityMatches;
  });
  renderPreferenceSearchResults(matches);
});
preferenceSearchResults?.addEventListener("click", (event) => {
  const ownerButton = event.target.closest("[data-preference-owner-id]");
  if (!ownerButton) return;
  const targetId = String(ownerButton.dataset.preferenceOwnerId || "");
  const owner = owners.find((item) => String(item.id) === targetId);
  if (!owner || !selectedPreferenceOwner) return;
  selectedPreferenceOwnerId = owner.id;
  preferenceGroupSelections = new Map();
  preferenceGroupPickerOpen = new Set();
  if (preferenceFeedback) preferenceFeedback.hidden = true;
  if (preferenceSearchResults) preferenceSearchResults.hidden = true;
  if (selectedPreferenceOwner) selectedPreferenceOwner.hidden = false;
  try {
    renderSelectedPreferenceOwner(owner);
  } catch (err) {
    console.error("renderSelectedPreferenceOwner hatası:", err);
    if (selectedPreferenceOwner) selectedPreferenceOwner.innerHTML = `<p class="search-result-message">Seçim yüklenirken hata oluştu: ${escapeHTML(err?.message || String(err))}</p>`;
  }
  if (selectedPreferenceOwner) selectedPreferenceOwner.hidden = false;
  selectedPreferenceOwner?.scrollIntoView({ behavior: "smooth", block: "start" });
});
selectedPreferenceOwner?.addEventListener("click", (event) => {
  const toggleGroupListButton = event.target.closest("[data-toggle-preference-group-list]");
  if (toggleGroupListButton) {
    const groupId = toggleGroupListButton.dataset.togglePreferenceGroupList;
    if (preferenceGroupPickerOpen.has(groupId)) preferenceGroupPickerOpen.delete(groupId);
    else preferenceGroupPickerOpen.add(groupId);
    const selectedOwner = owners.find((owner) => owner.id === selectedPreferenceOwnerId);
    if (selectedOwner) renderSelectedPreferenceOwner(selectedOwner);
    return;
  }
  const groupMemberButton = event.target.closest("[data-preference-group-member]");
  if (groupMemberButton) {
    const groupId = groupMemberButton.dataset.groupBaseId;
    const ownerId = groupMemberButton.dataset.groupOwnerId;
    const group = getPreferenceGroupDefinitions(getSettlementEligibility()).find((item) => item.id === groupId);
    if (!group || !group.rows.some((row) => row.owner.id === ownerId)) return;
    const selectedIds = preferenceGroupSelections.get(groupId) || new Set([selectedPreferenceOwnerId]);
    if (groupMemberButton.dataset.preferenceGroupMember === "add") selectedIds.add(ownerId);
    else if (ownerId !== selectedPreferenceOwnerId) selectedIds.delete(ownerId);
    preferenceGroupSelections.set(groupId, selectedIds);
    const selectedOwner = owners.find((owner) => owner.id === selectedPreferenceOwnerId);
    if (selectedOwner) renderSelectedPreferenceOwner(selectedOwner);
    return;
  }
  const finalizeButton = event.target.closest("[data-finalize-preference]");
  if (finalizeButton) {
    if (activeSession?.role === "owner") return;
    const prefToFinalize = storedPreferences.find((item) => item.id === finalizeButton.dataset.finalizePreference);
    if (prefToFinalize) {
      prefToFinalize.staffFinalized = true;
      prefToFinalize.finalizedByRole = "staff";
      prefToFinalize.finalizedAt = new Date().toISOString();
      if (typeof persistPreferences === "function") persistPreferences();
      showPreferenceFeedback("Tercih personel tarafından kesinleştirildi; değiştirme ve iptal yetkisi yalnızca personelde.", false);
      renderPreferenceResults();
      const selectedOwner = owners.find((o) => o.id === selectedPreferenceOwnerId);
      if (selectedOwner) renderSelectedPreferenceOwner(selectedOwner);
    }
    return;
  }
  const cancelButton = event.target.closest("[data-cancel-preference]");
  if (cancelButton) {
    const targetPref = storedPreferences.find((item) => item.id === cancelButton.dataset.cancelPreference);
    if (targetPref?.staffFinalized && activeSession?.role === "owner") {
      if (preferenceFeedback) {
        if (preferenceFeedback) preferenceFeedback.hidden = false;
        preferenceFeedback.textContent = "Bu tercih personel tarafından kesinleştirilmiştir; hak sahibi iptal edemez.";
      }
      return;
    }
    cancelPreference(cancelButton.dataset.cancelPreference);
    return;
  }
  const saveButton = event.target.closest("[data-save-preference]");
  if (saveButton) {
    const existingPref = storedPreferences.find((item) => item.id === saveButton.dataset.preferenceKey);
    if (existingPref?.staffFinalized && activeSession?.role === "owner") {
      if (preferenceFeedback) {
        if (preferenceFeedback) preferenceFeedback.hidden = false;
        preferenceFeedback.textContent = "Bu tercih personel tarafından kesinleştirilmiştir; hak sahibi değiştiremez.";
      }
      return;
    }
    const eligibility = getSettlementEligibility();
    savePreference(getPreferenceSubject(saveButton.dataset.preferenceKey), saveButton.dataset.preferenceType, eligibility);
    const savedPref = storedPreferences.find((item) => item.id === saveButton.dataset.preferenceKey);
    if (savedPref && typeof savedPref.staffFinalized !== "boolean") {
      savedPref.staffFinalized = false;
      if (typeof persistPreferences === "function") persistPreferences();
    }
    // Ortak tercih kaydedildiğinde grup seçimlerini sıfırla, böylece
    // getPreferenceGroupSubject kayıttan tüm grubu okur ve tüm üyeler "Tercih yapıldı" görür.
    preferenceGroupSelections = new Map();
    return;
  }
  if (event.target.closest(".clear-preference-owner")) {
    selectedPreferenceOwnerId = null;
    preferenceGroupSelections = new Map();
    preferenceGroupPickerOpen = new Set();
    renderedPreferenceSubjects = new Map();
    if (selectedPreferenceOwner) selectedPreferenceOwner.hidden = true;
    selectedPreferenceOwner?.replaceChildren();
  }
});
preferenceRecordsElement?.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-preference]");
  if (!removeButton) return;
  cancelPreference(removeButton.dataset.removePreference);
});
ownerSearchForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  clearSelectedOwner();
  clearSelectedProperty();
  if (propertySearchResults) propertySearchResults.hidden = true;
  const query = normalizeSearchText(ownerSearchInput.value);
  if (query.length < 2) {
    if (ownerSearchResults) ownerSearchResults.innerHTML = '<p class="search-result-message">Arama için en az iki harf girin.</p>';
    if (ownerSearchResults) ownerSearchResults.hidden = false;
    return;
  }

  const matches = owners.filter((owner) =>
    normalizeSearchText(`${owner.firstName} ${owner.lastName}`).includes(query)
  );
  renderOwnerSearchResults(matches);
});
propertySearchForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  clearSelectedProperty();
  clearSelectedOwner();
  if (ownerSearchResults) ownerSearchResults.hidden = true;
  const query = propertySearchInput.value.trim().toLocaleUpperCase("tr-TR").replace(/\s+/g, "");
  if (query.length < 2) {
    if (propertySearchResults) propertySearchResults.innerHTML = '<p class="search-result-message">Arama için en az iki karakterli E kodu girin.</p>';
    if (propertySearchResults) propertySearchResults.hidden = false;
    return;
  }

  const codes = [...new Set(getSettlementEligibility().interestRows
    .map((row) => row.buildingCode)
    .filter((code) => code.startsWith("E") && code.replace(/\s+/g, "").includes(query)))]
    .sort((left, right) => left.localeCompare(right, "tr"));
  renderPropertySearchResults(codes);
});
ownerSearchResults?.addEventListener("click", (event) => {
  const resultButton = event.target.closest(".owner-search-result");
  if (!resultButton) return;
  const owner = owners.find((item) => item.id === resultButton.dataset.ownerId);
  if (!owner) return;

  selectedOwnerId = owner.id;
  clearSelectedProperty();
  if (propertySearchResults) propertySearchResults.hidden = true;
  if (ownerSearchResults) ownerSearchResults.hidden = true;
  renderSelectedOwner(owner);
  document?.querySelectorAll("#entitlementRows tr[data-owner-id]").forEach((row) => {
    if (typeof row !== "undefined" && row && row.classList) row.classList.toggle("selected-entitlement-row", row.dataset.ownerId === selectedOwnerId);
  });
  selectedOwnerDetail?.scrollIntoView({ behavior: "smooth", block: "start" });
});
propertySearchResults?.addEventListener("click", (event) => {
  const resultButton = event.target.closest("[data-building-code]");
  if (!resultButton) return;

  selectedBuildingCode = resultButton.dataset.buildingCode;
  clearSelectedOwner();
  if (ownerSearchResults) ownerSearchResults.hidden = true;
  if (propertySearchResults) propertySearchResults.hidden = true;
  renderSelectedProperty(selectedBuildingCode);
  selectedPropertyDetail?.scrollIntoView({ behavior: "smooth", block: "start" });
});
selectedOwnerDetail?.addEventListener("click", (event) => {
  if (event.target.closest(".clear-owner-selection")) clearSelectedOwner();
});
selectedPropertyDetail?.addEventListener("click", (event) => {
  if (event.target.closest(".clear-property-selection")) clearSelectedProperty();
});
deceasedInput?.addEventListener("change", () => {
  if (heirsSection) heirsSection.hidden = !deceasedInput.checked;
  if (deceasedInput.checked && !heirList.children.length) createHeirRow({});
});

parcelList?.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-parcel-button");
  if (removeButton) removeButton.closest(".parcel-row").remove();
});

holdingList?.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-holding-button");
  if (removeButton && holdingList.children.length > 1) removeButton.closest(".holding-row").remove();
});

heirList?.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-heir-button");
  if (removeButton) removeButton.closest(".heir-row").remove();
});

ownerList?.addEventListener("click", (event) => {
  const editButton = event.target.closest(".edit-owner-button");
  if (!editButton) return;
  const owner = owners.find((item) => item.id === editButton.dataset.ownerId);
  if (owner) openOwnerForm(owner);
});

function extractInheritedEaCode(owner, interests) {
const candidates = [
owner?.buildingCode || "",
...(interests || []).map((i) => i.buildingCode || "")
].join(" ");
const match = candidates.match(/\b([EA])\b/i) || candidates.match(/([EA])[-_\s]?\d*/i);
if (!match) return "";
return match[1].toUpperCase();
}

function updateHeirAreaBalanceNote() {
const noteEl = document.querySelector("#heirAreaBalanceNote");
if (!noteEl) return;
if (!deceasedInput.checked) {
if (typeof noteEl !== "undefined" && noteEl) noteEl.textContent = "";
return;
}
const holdingAreas = [...holdingList?.querySelectorAll('[name="holdingLandArea"]')].map((el) => Number(el.value) || 0);
const targetArea = roundedArea(holdingAreas.reduce((a, b) => a + b, 0));
const heirAreas = [...heirList?.querySelectorAll('[name="heirLandArea"]')].map((el) => Number(el.value) || 0);
const heirSum = roundedArea(heirAreas.reduce((a, b) => a + b, 0));
const diff = roundedArea(heirSum - targetArea);
const ok = Math.abs(diff) <= 0.02;
noteEl.style.color = ok ? "#15803d" : "#b91c1c";
if (typeof noteEl !== "undefined" && noteEl) noteEl.textContent = `Mirasçı toplamı: ${formatArea(heirSum)} m² / Hak sahibi arsa payı: ${formatArea(targetArea)} m²` + (ok ? " (Eşit)" : ` (Fark: ${formatArea(diff)} m²)`);
}

document.addEventListener("input", (event) => {
if (event.target && event.target.id === "ownerDirectorySearchInput") {
updateOwnerDirectorySearchUI();
} else if (event.target && (event.target.name === "heirLandArea" || event.target.name === "holdingLandArea")) {
updateHeirAreaBalanceNote();
}
});

document.addEventListener("click", (event) => {
const pickBtn = event.target.closest("[data-select-directory-owner]");
if (pickBtn) {
selectedDirectoryOwnerId = pickBtn.dataset.selectDirectoryOwner;
const searchInput = document.querySelector("#ownerDirectorySearchInput");
const resultsBox = document.querySelector("#ownerDirectorySearchResults");
if (searchInput) searchInput.value = "";
if (resultsBox) {
  if (resultsBox) resultsBox.hidden = true;
  resultsBox?.replaceChildren();
}
renderOwners();
return;
}
if (event.target.closest("#clearSelectedOwnerDirectoryBtn")) {
selectedDirectoryOwnerId = null;
renderOwners();
}
});

deceasedInput?.addEventListener("change", () => {
if (heirsSection) heirsSection.hidden = !deceasedInput.checked;
if (deceasedInput.checked && !heirList.children.length) createHeirRow({});
updateHeirAreaBalanceNote();
});

ownerForm?.addEventListener("submit", (event) => {
event.preventDefault();
if (!storageReady) return;

const formData = new FormData(ownerForm);
const deceased = deceasedInput.checked;
const parcels = [...parcelList?.querySelectorAll(".parcel-row")].map((row) => ({
ada: row.querySelector('[name="parcelAda"]').value.trim(),
parcel: row.querySelector('[name="parcelNumber"]').value.trim(),
totalArea: row.querySelector('[name="parcelTotalArea"]').value
})).filter((parcel) => parcel.ada || parcel.parcel || parcel.totalArea);

const interests = [...holdingList?.querySelectorAll(".holding-row")].map((row) => ({
buildingCode: row.querySelector('[name="holdingBuildingCode"]').value.trim(),
landArea: row.querySelector('[name="holdingLandArea"]').value,
participationNumber: normalizeParticipationNumber(row.querySelector('[name="holdingParticipationNumber"]').value),
constructionArea: row.querySelector('[name="holdingConstructionArea"]').value,
cashSettlementAmount: row.querySelector('[name="holdingCashSettlementAmount"]').value
}));

const landArea = roundedArea(interests.reduce((sum, interest) => sum + (Number(interest.landArea) || 0), 0));
const constructionArea = interests.reduce((sum, interest) => sum + (Number(interest.constructionArea) || 0), 0);
const existingId = String(formData.get("ownerId") || "").trim();
const previousOwner = existingId ? owners.find((item) => item.id === existingId) : null;

if (deceased) {
const rawHeirRows = [...heirList?.querySelectorAll(".heir-row")];
if (!rawHeirRows.length) {
  showOwnerFeedback("Ölü seçeneği işaretlendiğinde en az bir mirasçı eklemelisiniz.", true);
  return;
}
const heirEntries = rawHeirRows.map((row) => ({
  firstName: row.querySelector('[name="heirFirstName"]').value.trim(),
  lastName: row.querySelector('[name="heirLastName"]').value.trim(),
  identityNumber: row.querySelector('[name="heirIdentityNumber"]').value.trim(),
  landArea: roundedArea(Number(row.querySelector('[name="heirLandArea"]').value) || 0)
}));

const heirSum = roundedArea(heirEntries.reduce((sum, hItem) => sum + hItem.landArea, 0));
if (Math.abs(heirSum - landArea) > 0.02) {
  showOwnerFeedback(
    `Mirasçıların toplam arsa m² değeri (${formatArea(heirSum)} m²), hak sahibinin toplam arsa m² değerine (${formatArea(landArea)} m²) eşit olmalıdır.`,
    true
  );
  return;
}

const commonParticipation = normalizeParticipationNumber(
  formData.get("heirCommonParticipationNumber") || (interests[0]?.participationNumber || "")
);
const eaCode = extractInheritedEaCode(previousOwner, interests);

const replacementHeirOwners = heirEntries.map((heir, idx) => {
  const ratio = landArea > 0 ? heir.landArea / landArea : 1 / heirEntries.length;
  const heirInterests = (interests.length ? interests : [{
    buildingCode: eaCode || "",
    landArea: String(heir.landArea),
    participationNumber: commonParticipation,
    constructionArea: "",
    cashSettlementAmount: ""
  }]).map((intr) => {
    const baseIntrArea = Number(intr.landArea) || 0;
    const scaledArea = interests.length === 1
      ? heir.landArea
      : roundedArea(baseIntrArea * ratio);
    let codeVal = String(intr.buildingCode || "").trim();
    if (eaCode && !codeVal.toUpperCase().includes(eaCode)) {
      codeVal = codeVal ? `${eaCode} - ${codeVal}` : eaCode;
    }
    return {
      ...intr,
      buildingCode: codeVal,
      landArea: String(scaledArea),
      participationNumber: commonParticipation || intr.participationNumber || "",
      constructionArea: intr.constructionArea
        ? String(roundedArea((Number(intr.constructionArea) || 0) * ratio))
        : ""
    };
  });

  const inheritedBuildingCodes = [
    ...new Set(heirInterests.map((i) => i.buildingCode).filter(Boolean))
  ];
  if (eaCode && !inheritedBuildingCodes.some((c) => c.toUpperCase().includes(eaCode))) {
    inheritedBuildingCodes.unshift(eaCode);
  }

  return {
    id: `${Date.now()}-heir-${idx}-${Math.random().toString(36).slice(2, 7)}`,
    firstName: heir.firstName,
    lastName: heir.lastName,
    fatherName: formData.get("fatherName").trim(),
    identityNumber: heir.identityNumber,
    landArea: String(heir.landArea),
    constructionArea: constructionArea ? String(roundedArea(constructionArea * ratio)) : "",
    buildingCode: inheritedBuildingCodes.join(", "),
    participationNumber: commonParticipation,
    interests: heirInterests,
    structureStatus: formData.get("structureStatus"),
    constructionPermit: formData.get("constructionPermit"),
    appraisalValue: formData.get("appraisalValue")
      ? String(roundedArea((Number(formData.get("appraisalValue")) || 0) * ratio))
      : "",
    parcels,
    deceased: false,
    heirs: []
  };
});

const snapshot = [...owners];
const existingIndex = previousOwner ? owners.findIndex((item) => item.id === previousOwner.id) : -1;
if (existingIndex >= 0) {
  owners.splice(existingIndex, 1, ...replacementHeirOwners);
} else {
  owners.push(...replacementHeirOwners);
}

if (!persistOwners()) {
  owners.length = 0;
  owners.push(...snapshot);
  return;
}

selectedDirectoryOwnerId = replacementHeirOwners[0]?.id || null;
renderOwners();
renderEntitlementResults();
closeOwnerForm();
showOwnerFeedback(`${replacementHeirOwners.length} mirasçı kaydı oluşturuldu ve hak sahipliği devredildi.`, false);
return;
}

const buildingCodes = [...new Set(interests.map((interest) => interest.buildingCode).filter(Boolean))];
const owner = {
id: existingId || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
firstName: formData.get("firstName").trim(),
lastName: formData.get("lastName").trim(),
fatherName: formData.get("fatherName").trim(),
identityNumber: formData.get("identityNumber").trim(),
landArea: String(landArea),
constructionArea: constructionArea ? String(roundedArea(constructionArea)) : "",
buildingCode: buildingCodes.join(", "),
participationNumber: interests.length === 1 ? interests[0].participationNumber : "",
interests,
structureStatus: formData.get("structureStatus"),
constructionPermit: formData.get("constructionPermit"),
appraisalValue: formData.get("appraisalValue"),
parcels,
deceased: false,
heirs: []
};
const existingIndex = owners.findIndex((item) => item.id === owner.id);
if (existingIndex < 0) owners.push(owner);
else owners[existingIndex] = owner;

if (!persistOwners()) {
if (existingIndex < 0) owners.pop();
else loadOwners();
return;
}

renderOwners();
renderEntitlementResults();
closeOwnerForm();
showOwnerFeedback(existingIndex < 0 ? "Hak sahibi kaydı eklendi." : "Hak sahibi bilgileri güncellendi.", false);
});

loadCalculationSettings();
loadPreferences();
loadOwners();
fetchAndImportExcelOwners();
renderEntitlementResults();
loadProjectGallery();
function renderHeirsListing() {
  const allHeirs = [];
  const ownersList = window.EXCEL_EMBEDDED_OWNERS || owners;

  ownersList.forEach((owner) => {
    // Use owner's explicit heirs array if available and has data
    // Otherwise, create heir entry from owner's own data
    const ownerHeirs = Array.isArray(owner.heirs) && owner.heirs.length > 0
      ? owner.heirs
      : [{ firstName: owner.firstName || "", lastName: owner.lastName || "", identityNumber: owner.identityNumber || "", landArea: owner.landArea !== undefined && owner.landArea !== null ? owner.landArea : "" }];

    ownerHeirs.forEach((heir) => {
      // Add totalLandArea from owner for the "Arsa Payı (m²)" column
      // Add constructionArea data for the "Miras Payı (m²)" column
      // Ada/Parsel info from owner's parcels
      const parcels = owner.parcels || [];
      const ada = parcels.length > 0 ? parcels[0].ada || owner.buildingCode || "" : (owner.buildingCode || "");
      const parcel = parcels.length > 0 ? parcels[0].parcel || "" : "";

      allHeirs.push({
        firstName: heir.firstName || "",
        lastName: heir.lastName || "",
        identityNumber: heir.identityNumber || owner.identityNumber || "",
        landArea: heir.landArea !== undefined && heir.landArea !== null ? heir.landArea : (owner.landArea !== undefined && owner.landArea !== null ? owner.landArea : ""),
        totalLandArea: owner.landArea !== undefined && owner.landArea !== null ? owner.landArea : "",
        constructionArea: heir.landArea !== undefined && heir.landArea !== null && heir.landArea !== ""
          ? heir.landArea
          : (owner.landArea !== undefined && owner.landArea !== null && owner.landArea !== "")
              ? owner.landArea
              : "",
        ada: ada,
        parcel: parcel
      });
    });
  });

  const tableBody = document.querySelector("#heirsTableBody");
  const totalCount = document.querySelector("#totalHeirsCount");

  if (allHeirs.length === 0) {
    if (tableBody) tableBody.innerHTML = '<tr><td colspan="5" class="empty-state">Kayıtlı mirasçı bulunamadı.</td></tr>';
    if (typeof totalCount !== "undefined" && totalCount) totalCount.textContent = "0";
    return;
  }

  if (tableBody) tableBody.innerHTML = allHeirs.map((heir) => {
    const fullName = `${heir.firstName} ${heir.lastName}`.trim();
    // TC Kimlik No: Heir'den elde edilecekse göster, yoksa owner'dan alın
    const tcNumber = (heir.identityNumber || owner.identityNumber)
      ? `\`${heir.identityNumber || owner.identityNumber}\``
      : "Belirtilmemiş";
    // 3. Sütun: totalLandArea (Arsa Payı / Tapu Alanı) - formatArea ile biçimlendirilmiş
    const landArea = heir.totalLandArea !== undefined && heir.totalLandArea !== ""
      ? `${formatArea(heir.totalLandArea)} m²`
      : "-";
    // 4. Sütun: constructionArea (Hisseye düşen inşaa alanı / entitled area)
    const mirasPayi = heir.constructionArea !== undefined && heir.constructionArea !== ""
      ? heir.constructionArea + " m²"
      : "-";
    // 5. Sütun: Ada/Parsel bilgisi
    const adaParcel = heir.ada || heir.parcel
      ? `${heir.ada ? `Ada ${heir.ada}` : ""}${heir.parcel ? ` / Parsel ${heir.parcel}` : ""}`
      : (heir.totalLandArea ? `Ada: ${heir.totalLandArea}` : "Bilgi yok");
    return `<tr>
      <td>${escapeHTML(fullName)}</td>
      <td>${tcNumber}</td>
      <td>${landArea}</td>
      <td>${mirasPayi}</td>
      <td>${escapeHTML(adaParcell || "Bilgi yok")}</td>
    </tr>`;
  }).join("");

  if (typeof totalCount !== "undefined" && totalCount) totalCount.textContent = allHeirs.length;
}

loadCalculationSettings();


let floorPlanObjectUrls = [];

function getFloorPlansByType(planType) {
return openProjectGalleryDatabase().then((database) => new Promise((resolve, reject) => {
const tx = database.transaction("floorPlans", "readonly");
const req = tx.objectStore("floorPlans").getAll();
req.onsuccess = () => resolve((req.result || []).filter((item) => item.planType === planType));
req.onerror = () => reject(req.error || new Error("Kat planlari okunamadi."));
}));
}

function saveFloorPlanItem(record) {
return openProjectGalleryDatabase().then((database) => new Promise((resolve, reject) => {
const tx = database.transaction("floorPlans", "readwrite");
tx.objectStore("floorPlans").put(record);
tx.oncomplete = () => resolve();
tx.onerror = () => reject(tx.error || new Error("Kat plani kaydedilemedi."));
}));
}

function deleteFloorPlanItem(id) {
return openProjectGalleryDatabase().then((database) => new Promise((resolve, reject) => {
const tx = database.transaction("floorPlans", "readwrite");
tx.objectStore("floorPlans").delete(id);
tx.oncomplete = () => resolve();
tx.onerror = () => reject(tx.error || new Error("Kat plani silinemedi."));
}));
}

function renderFloorPlanType(planType, items) {
const canManage = isStaffGalleryAllowed();
const label = document.querySelector(`label[for="${planType === "2+1" ? "floorPlanInput_2_1" : "floorPlanInput_3_1"}"]`);
if (label) {
if (label) label.hidden = !canManage;
label.style.display = canManage ? "inline-flex" : "none";
}
const list = document.querySelector(`.floor-plan-list[data-plan-list="${planType}"]`);
if (!list) return;
list?.replaceChildren();
if (!items.length) {
const empty = document.createElement("p");
empty.style.cssText = "margin:0;font-size:12px;opacity:0.75;";
empty.textContent = canManage
  ? `${planType} kat plani henuz eklenmedi. Yukle butonunu kullanabilirsiniz.`
  : `${planType} kat plani henuz eklenmedi.`;
list?.append(empty);
return;
}
items.forEach((item) => {
const card = document.createElement("div");
card.style.cssText = "border:1px solid rgba(15,23,42,0.12);border-radius:8px;padding:6px;background:#fff;display:flex;flex-direction:column;gap:6px;";
const img = document.createElement("img");
const blob = item.blob instanceof Blob ? item.blob : new Blob([item.blob], { type: item.type || "image/png" });
const url = URL.createObjectURL(blob);
floorPlanObjectUrls.push(url);
img.src = url;
img.alt = item.name || `${planType} kat plani`;
img.style.cssText = "width:100%;height:110px;object-fit:cover;border-radius:6px;display:block;";
const title = document.createElement("span");
if (typeof title !== "undefined" && title) title.textContent = item.name || `${planType} kat plani`;
title.style.cssText = "font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
card?.append(img, title);
if (canManage) {
  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "project-image-remove";
  if (typeof delBtn !== "undefined" && delBtn) delBtn.textContent = "Kaldir";
  delBtn.dataset.removeFloorPlan = item.id;
  delBtn.dataset.planType = planType;
  card?.append(delBtn);
}
list?.append(card);
});
}

async function loadFloorPlans() {
floorPlanObjectUrls.forEach((u) => URL.revokeObjectURL(u));
floorPlanObjectUrls = [];
for (const planType of ["2+1", "3+1"]) {
try {
  renderFloorPlanType(planType, await getFloorPlansByType(planType));
} catch {
  renderFloorPlanType(planType, []);
}
}
}

document?.querySelectorAll(".floor-plan-input").forEach((input) => {
input.addEventListener("change", async () => {
if (!isStaffGalleryAllowed()) { input.value = ""; return; }
const planType = input.dataset.planType;
const files = [...input.files].filter((f) => f.type.startsWith("image/"));
for (const file of files) {
  await saveFloorPlanItem({
    id: `${planType}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    planType,
    name: file.name,
    type: file.type,
    blob: file
  });
}
input.value = "";
await loadFloorPlans();
});
});

document.addEventListener("click", async (event) => {
const btn = event.target.closest("[data-remove-floor-plan]");
if (!btn) return;
if (!isStaffGalleryAllowed()) return;
await deleteFloorPlanItem(btn.dataset.removeFloorPlan);
await loadFloorPlans();
});

const _origUpdatePerms = typeof updateProjectGalleryPermissions === "function" ? updateProjectGalleryPermissions : null;
if (_origUpdatePerms) {
const _wrappedPerms = function() {
_origUpdatePerms();
loadFloorPlans();
};
updateProjectGalleryPermissions = _wrappedPerms;
}
setTimeout(loadFloorPlans, 100);





if (!window.__tcAssignmentNavClickBound) {
  window.__tcAssignmentNavClickBound = true;
  document.addEventListener("click", (event) => {
    const btn = event.target.closest('.nav-link[data-view="tc-assignment"], [data-view="tc-assignment"]');
    if (!btn) return;
    event.preventDefault();
    event.stopPropagation();

    if (typeof activeSession !== "undefined" && activeSession?.role === "owner") return;

    document?.querySelectorAll('[data-view]').forEach((item) => {
      const active = item === btn;
      if (typeof item !== "undefined" && item && item.classList) item.classList.toggle("active", active);
      item.setAttribute("aria-current", active ? "page" : "false");
    });

    document?.querySelectorAll('.view').forEach((viewEl) => {
      const isTarget = viewEl.id === "view-tc-assignment";
      if (viewEl) viewEl.hidden = !isTarget;
      if (typeof viewEl !== "undefined" && viewEl && viewEl.classList) viewEl.classList.toggle("active", isTarget);
    });

    if (typeof renderMissingTcPanel === "function") {
      renderMissingTcPanel();
    }
  }, true);
}




// === TC_MENU_VISIBLE_AND_OPEN ===
function syncTcAssignmentMenuAndView(openNow = false) {
  const tcBtn = document.querySelector('[data-view="tc-assignment"]');
  const tcView = document.querySelector('#view-tc-assignment');
  const isOwner = typeof activeSession !== "undefined" && activeSession?.role === "owner";
  if (tcBtn) {
    if (tcBtn) tcBtn.hidden = Boolean(isOwner);
    tcBtn.style.display = isOwner ? "none" : "";
  }
  if (openNow && !isOwner && tcView) {
    document?.querySelectorAll('[data-view]').forEach((el) => {
      const active = el === tcBtn;
      if (typeof el !== "undefined" && el && el.classList) el.classList.toggle("active", active);
      el.setAttribute("aria-current", active ? "page" : "false");
    });
    document?.querySelectorAll('.view').forEach((v) => {
      const target = v.id === "view-tc-assignment";
      if (v) v.hidden = !target;
      if (typeof v !== "undefined" && v && v.classList) v.classList.toggle("active", target);
    });
    if (typeof renderMissingTcPanel === "function") {
      renderMissingTcPanel();
    }
  }
}

if (!window.__tcAssignmentMenuHookBound) {
  window.__tcAssignmentMenuHookBound = true;
  document.addEventListener("click", (event) => {
    const btn = event.target.closest('[data-view="tc-assignment"]');
    if (btn) {
      event.preventDefault();
      event.stopPropagation();
      syncTcAssignmentMenuAndView(true);
    } else {
      setTimeout(() => syncTcAssignmentMenuAndView(false), 0);
    }
  }, true);
  // setInterval(() => syncTcAssignmentMenuAndView(false), 500);
}
// === END_TC_MENU_VISIBLE_AND_OPEN ===

// === FORCE_TC_NAV_VISIBLE ===
function ensureTcNavButton() {
const nav = document.querySelector(".main-nav");
if (!nav) return;
let btn = nav.querySelector('[data-view="tc-assignment"]');
if (!btn) {
const ownersBtn = nav.querySelector('[data-view="owners"]');
btn = document.createElement("button");
btn.type = "button";
btn.className = "nav-link";
btn.setAttribute("data-view", "tc-assignment");
btn.setAttribute("data-staff-only", "true");
if (btn) btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M7.5 10h3m-3 4h5m4.5-4.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm-2.5 5.5a3 3 0 0 1 5 0"/></svg><span>TC tan?mlama</span>';
if (ownersBtn && ownersBtn.parentNode === nav) {
  ownersBtn.insertAdjacentElement("afterend", btn);
} else {
  nav.appendChild(btn);
}
}
const isOwner = typeof activeSession !== "undefined" && activeSession?.role === "owner";
if (btn) btn.hidden = Boolean(isOwner);
btn.style.display = isOwner ? "none" : "";
}

if (!window.__forceTcNavBound) {
window.__forceTcNavBound = true;
document.addEventListener("click", (e) => {
const btn = e.target.closest('[data-view="tc-assignment"]');
if (!btn) return;
e.preventDefault();
e.stopPropagation();
document?.querySelectorAll(".nav-link").forEach((el) => {
  if (typeof el !== "undefined" && el && el.classList) el.classList.toggle("active", el === btn);
});
document?.querySelectorAll(".view").forEach((v) => {
  const match = v.id === "view-tc-assignment";
  if (v) v.hidden = !match;
  if (typeof v !== "undefined" && v && v.classList) v.classList.toggle("active", match);
});
if (typeof renderMissingTcPanel === "function") renderMissingTcPanel();
}, true);
setInterval(ensureTcNavButton, 400);
}
// === END_FORCE_TC_NAV_VISIBLE ===


// === TC_FALLBACK_RENDER_START ===
function ensureTcAssignmentPanelRendered() {
  const box = document.getElementById("missingTcPanel");
  if (!box) return;
  if (typeof renderMissingTcPanel === "function") {
    try { renderMissingTcPanel(); } catch (_) {}
  }
  if (box.innerHTML.trim() !== "") return;
  const list = typeof owners !== "undefined" && Array.isArray(owners) ? owners : [];
  const missing = list.filter((o) => !String((o && (o.identityNumber || o.tc || o.tcNo || "")) || "").replace(/\D/g, ""));
  if (!missing.length) {
    if (box) box.innerHTML = '<div style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;">TC numaras? eksik hak sahibi bulunamad? (toplam kay?t: ' + list.length + ').</div>';
    return;
  }
  if (box) box.innerHTML = missing.slice(0, 50).map((o, idx) => {
    const idVal = String(o.id ?? idx);
    const nameVal = String(o.fullName || [o.firstName, o.lastName].filter(Boolean).join(" ") || ("Kay?t #" + (idx + 1)));
    return '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px;margin-bottom:8px;border:1px solid #e2e8f0;border-radius:8px;background:#fff;">'
      + '<strong style="min-width:180px;">' + nameVal.replace(/</g, "&lt;") + '</strong>'
      + '<input type="text" maxlength="11" placeholder="11 haneli TC no" data-tc-fallback-id="' + idVal.replace(/"/g, "&quot;") + '" style="padding:6px 10px;border:1px solid #94a3b8;border-radius:6px;width:160px;" />'
      + '<button type="button" data-tc-fallback-save="' + idVal.replace(/"/g, "&quot;") + '" style="padding:6px 12px;border:0;border-radius:6px;background:#0f766e;color:#fff;cursor:pointer;">Kaydet</button>'
      + '</div>';
  }).join("");
}

document.addEventListener("click", (ev) => {
  const btn = ev.target.closest("[data-view]");
  if (btn && btn.getAttribute("data-view") === "tc-assignment") {
    setTimeout(ensureTcAssignmentPanelRendered, 0);
  }
  const saveBtn = ev.target.closest("[data-tc-fallback-save]");
  if (saveBtn) {
    const idVal = saveBtn.getAttribute("data-tc-fallback-save");
    const inp = document.querySelector('[data-tc-fallback-id="' + CSS.escape(idVal) + '"]');
    const tc = inp ? String(inp.value || "").replace(/\D/g, "") : "";
    if (tc.length !== 11) {
      alert("L?tfen 11 haneli TC numaras? girin.");
      return;
    }
    const list = typeof owners !== "undefined" && Array.isArray(owners) ? owners : [];
    const target = list.find((o, i) => String(o.id ?? i) === idVal);
    if (target) {
      target.identityNumber = tc;
      try { if (typeof saveOwnersToStorage === "function") saveOwnersToStorage(); } catch (_) {}
      ensureTcAssignmentPanelRendered();
    }
  }
});
// === TC_FALLBACK_RENDER_END ===




// === LOGIN_STAFF_FIX_START ===
if (!window.__loginRoleButtonsFixBound) {
  window.__loginRoleButtonsFixBound = true;
  document.addEventListener("click", (event) => {
    const staffBtn = event.target.closest("#showStaffLogin");
    const ownerBtn = event.target.closest("#showOwnerLogin");
    const backBtn = event.target.closest("#backToLoginChoices");
    const panel = document.querySelector("#loginFormPanel");
    const staffForm = document.querySelector("#staffLoginForm");
    const ownerForm = document.querySelector("#ownerLoginForm");

    if (staffBtn && panel && staffForm) {
      setTimeout(() => {
        if (panel) panel.hidden = false;
        panel.removeAttribute("hidden");
        if (staffForm) staffForm.hidden = false;
        staffForm.removeAttribute("hidden");
        if (ownerForm) ownerForm.hidden = true;
        const firstInput = staffForm.querySelector("input");
        if (firstInput) firstInput.focus();
      }, 0);
    } else if (ownerBtn && panel && ownerForm) {
      setTimeout(() => {
        if (panel) panel.hidden = false;
        panel.removeAttribute("hidden");
        if (ownerForm) ownerForm.hidden = false;
        ownerForm.removeAttribute("hidden");
        if (staffForm) staffForm.hidden = true;
        const firstInput = ownerForm.querySelector("input");
        if (firstInput) firstInput.focus();
      }, 0);
    } else if (backBtn && panel) {
      setTimeout(() => {
        if (panel) panel.hidden = true;
        if (staffForm) staffForm.hidden = true;
        if (ownerForm) ownerForm.hidden = true;
      }, 0);
    }
  });
}
// === LOGIN_STAFF_FIX_END ===

;(function () {
  let searchPanelOpen = false;
  let lastQuery = "";

  function pickOwnersList() {
    if (typeof owners !== "undefined" && Array.isArray(owners) && owners.length) return owners;
    if (typeof getEmbeddedList === "function") {
      const emb = getEmbeddedList();
      if (Array.isArray(emb) && emb.length) return emb;
    }
    return [];
  }

  function normText(v) {
    return String(v ?? "").toLocaleLowerCase("tr-TR").replace(/\s+/g, " ").trim();
  }

  function pickField(obj, keys) {
    if (!obj || typeof obj !== "object") return "";
    for (const k of keys) {
      if (obj[k] !== undefined && obj[k] !== null && String(obj[k]).trim() !== "") {
        return String(obj[k]).trim();
      }
    }
    return "";
  }

  function extractOwnerRow(o) {
    const first = o?.holdings?.[0] || o?.properties?.[0] || o?.parcels?.[0] || {};
    return {
      name: pickField(o, ["name", "fullName", "full_name", "adSoyad", "ad_soyad", "ADSOYAD", "adiSoyadi", "ownerName", "hakSahibi", "HAK SAHİBİ", "Hak Sahibi", "AD SOYAD", "Ad Soyad"]) || (o?.fullName || o?.adSoyad || o?.name || [o?.firstName, o?.lastName].filter(Boolean).join(" ") || "İsimsiz Hak Sahibi"),
      tc: pickField(o, ["identityNumber", "tc", "tcNo", "tckn", "identityNo", "TC", "TC NO", "TC KİMLİK NO"]) || "-",
      ada: pickField(o, ["ada", "block", "ADA", "Ada No"]) || pickField(first, ["ada", "block", "ADA"]) || "-",
      parsel: pickField(o, ["parsel", "parcel", "PARSEL", "Parsel No"]) || pickField(first, ["parsel", "parcel", "PARSEL"]) || "-"
    };
  }

  function findOwnersContainer() {
    const section =
      document.querySelector("#ownersView, #ownersSection, [data-view='owners'], [data-section='owners']") ||
      document.querySelector("main") ||
      document.body;
    let host = section.querySelector("#codexOwnerDirectoryBox");
    if (!host) {
      host = document.createElement("div");
      host.id = "codexOwnerDirectoryBox";
      host.style.cssText = "margin:16px 0;padding:14px;border:1px solid #d1d5db;border-radius:10px;background:#fff;";
      section.prepend(host);
    }
    return host;
  }

  function renderOwnerDirectory(queryText = lastQuery, openPanel = searchPanelOpen, focusInput = false) {
    lastQuery = queryText;
    searchPanelOpen = openPanel;
    const host = findOwnersContainer();
    if (!host) return;

    const q = normText(queryText);
    const rows = pickOwnersList().map(extractOwnerRow);
    const filtered = q
      ? rows.filter((r) => normText(`${r.name} ${r.tc} ${r.ada} ${r.parsel}`).includes(q))
      : rows;

    const cardsHtml = filtered.slice(0, 200).map((r) => `
      <div class="codex-owner-card" data-owner-trigger="1"
        style="padding:10px 12px;border:1px solid #e5e7eb;border-radius:8px;margin-bottom:8px;background:#f9fafb;cursor:pointer;">
        <div style="font-weight:700;font-size:15px;color:#111827;">${r.name}</div>
        <div style="font-size:13px;color:#374151;margin-top:4px;">
          <strong>TC:</strong> ${r.tc} &nbsp;|&nbsp;
          <strong>Ada:</strong> ${r.ada} &nbsp;|&nbsp;
          <strong>Parsel:</strong> ${r.parsel}
        </div>
      </div>`).join("");

    if (host) host.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
        <button id="codexOwnerToggleBtn" type="button"
          style="padding:8px 14px;border:1px solid #15803d;border-radius:8px;background:#f0fdf4;color:#15803d;font-weight:600;cursor:pointer;">
          Hak Sahibi Arama ${openPanel ? "Kapat" : "Aç"}
        </button>
        <span style="font-size:13px;color:#4b5563;">${filtered.length} / ${rows.length} kayıt</span>
      </div>
      <div id="codexOwnerSearchDrawer" style="display:${openPanel ? "flex" : "none"};gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
        <input id="codexOwnerSearchInput" type="search" value="${String(queryText).replace(/"/g, "&quot;")}"
          placeholder="Hak sahibi adı, TC, ada veya parsel ara..."
          style="flex:1;min-width:220px;padding:9px 12px;border:1px solid #9ca3af;border-radius:8px;" />
        <button id="codexOwnerSearchBtn" type="button"
          style="padding:9px 16px;border:0;border-radius:8px;background:#15803d;color:#fff;font-weight:600;cursor:pointer;">
          Ara
        </button>
      </div>
      <div id="codexOwnerDirectoryResults">${cardsHtml || '<div style="padding:12px;color:#6b7280;">Kayıt bulunamadı.</div>'}</div>
    `;

    const toggleBtn = host.querySelector("#codexOwnerToggleBtn");
    const input = host.querySelector("#codexOwnerSearchInput");
    const btn = host.querySelector("#codexOwnerSearchBtn");

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => renderOwnerDirectory(lastQuery, !searchPanelOpen, !searchPanelOpen));
    }
    const runSearch = () => renderOwnerDirectory(input ? input.value : "", true, false);
    if (btn) btn.addEventListener("click", runSearch);
    if (input) {
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); runSearch(); }
      });
      if (focusInput) setTimeout(() => input.focus(), 30);
    }

    host?.querySelectorAll("[data-owner-trigger='1']").forEach((card) => {
      card.addEventListener("click", () => {
        const ownerName = card.querySelector("div")?.textContent?.trim() || "";
        renderOwnerDirectory(ownerName, true, true);
      });
    });
  }

  window.renderOwnerDirectory = renderOwnerDirectory;
  document.addEventListener("DOMContentLoaded", () => renderOwnerDirectory("", false, false));
  document.addEventListener("click", (e) => {
    const trigger = e.target && e.target.closest("a,button,[data-view],[data-tab]");
    if (trigger && /hak.?sahip|owner/i.test(trigger.textContent || trigger.dataset.view || trigger.dataset.tab || "")) {
      setTimeout(() => renderOwnerDirectory(lastQuery, searchPanelOpen, false), 80);
    }
  });
})();
// === OWNER_SESSION_DOM_LOCK_V2 ===
function readActiveSessionSafe() {
  if (typeof activeSession !== "undefined" && activeSession && activeSession.role) return activeSession;
  try {
    const raw = sessionStorage.getItem("esentepe-demo-session");
    return raw ? JSON.parse(raw) : null;
  } catch (_) { return null; }
}
function enforceOwnerDomLock() {
  const sess = readActiveSessionSafe();
  if (!sess || !sess.role) return;
  const isStaff = sess.role === "staff";
  document.body.dataset.sessionRole = sess.role;
  if (isStaff) document.body.dataset.staffLoggedIn = "1";
  else delete document.body.dataset.staffLoggedIn;
  const label = isStaff ? "Personel oturumu" : "Hak sahibi oturumu";
  document.querySelectorAll("#currentSessionLabel, .topbar-actions span, [data-session-label]").forEach((el) => {
    el.textContent = label;
  });
  const list = (typeof owners !== "undefined" && Array.isArray(owners) && owners.length)
    ? owners
    : (Array.isArray(window.EXCEL_EMBEDDED_OWNERS) ? window.EXCEL_EMBEDDED_OWNERS : []);
  const me = !isStaff && sess.ownerId ? list.find((o) => String(o.id) === String(sess.ownerId)) : null;
  const input = document.getElementById("ownerSearchInput");
  const btn = document.getElementById("ownerSearchBtn");
  if (input) {
    input.readOnly = !isStaff;
    if (!isStaff && me) input.value = me.identityNumber || [me.firstName, me.lastName].filter(Boolean).join(" ");
  }
  if (btn) btn.disabled = !isStaff;
  if (!isStaff && me) {
    const tc = String(me.identityNumber || "").trim();
    const full = [me.firstName, me.lastName].filter(Boolean).join(" ").trim().toLowerCase();
    ["#ownerSearchResults", "#searchResultsArea"].forEach((sel) => {
      const box = document.querySelector(sel);
      if (!box) return;
      box.querySelectorAll("button, a, tr, li, article, .search-result-item, .owner-result").forEach((item) => {
        const txt = (item.textContent || "").toLowerCase();
        if (!txt.trim()) return;
        const keep = (tc && txt.includes(tc)) || (full && txt.includes(full));
        if (!keep && item.closest("#ownerSearchResults, #searchResultsArea") === box) {
          item.remove();
        }
      });
    });
  }
}
document.addEventListener("DOMContentLoaded", () => setTimeout(enforceOwnerDomLock, 0));
window.addEventListener("load", () => setTimeout(enforceOwnerDomLock, 120));
new MutationObserver(() => enforceOwnerDomLock()).observe(document.documentElement, { childList: true, subtree: true });

// === OWNER_LOCK_V3 ===
function applyOwnerLockV3() {
  let sess = null;
  try { sess = JSON.parse(sessionStorage.getItem("esentepe-demo-session") || "null"); } catch (_) {}
  if (!sess || !sess.role) return;
  const isOwner = sess.role === "owner";
  document.body.dataset.sessionRole = sess.role;
  const text = isOwner ? "Hak sahibi oturumu" : "Personel oturumu";
  document.querySelectorAll(".topbar-actions span, #currentSessionLabel").forEach((el) => { el.textContent = text; });
  const input = document.getElementById("ownerSearchInput");
  const btn = document.getElementById("ownerSearchBtn");
  const form = document.getElementById("ownerSearchForm");
  if (!isOwner) {
    if (input) { input.readOnly = false; input.disabled = false; }
    if (btn) btn.disabled = false;
    return;
  }
  const list = (typeof owners !== "undefined" && Array.isArray(owners) && owners.length)
    ? owners : (Array.isArray(window.EXCEL_EMBEDDED_OWNERS) ? window.EXCEL_EMBEDDED_OWNERS : []);
  const me = sess.ownerId ? list.find((o) => String(o.id) === String(sess.ownerId)) : null;
  const val = me ? (me.identityNumber || [me.firstName, me.lastName].filter(Boolean).join(" ")) : "";
  if (input) {
    input.readOnly = true;
    input.setAttribute("readonly", "readonly");
    if (val && input.value !== val) input.value = val;
  }
  if (btn) btn.disabled = true;
  if (form && !form.dataset.ownerLockBound) {
    form.dataset.ownerLockBound = "1";
    form.addEventListener("submit", (ev) => { ev.preventDefault(); applyOwnerLockV3(); }, true);
  }
}
setInterval(applyOwnerLockV3, 400);
window.addEventListener("load", () => setTimeout(applyOwnerLockV3, 150));
