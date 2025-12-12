import { NextRequest, NextResponse } from "next/server";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

// Airtable configuration
const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
const TABLE_NAME = "Convocation_Master";

// Demo data for testing when Airtable is not configured
const DEMO_RECORD = {
  id: "recDEMO123456",
  convocationNumber: "119AEC1001",
  amasiNumber: "16131",
  name: "Dr. Surabhi Matta",
  email: "demo@example.com",
  mobile: "8120572275",
  category: "Skill Course with FMAS Exam - Surgeon",
  skillCoursePlace: "119 FMAS Chandigarh",
  flatDoorBlock: "",
  areaLocality: "",
  roadStreetLane: "",
  cityDistrict: "",
  state: "",
  pincode: "",
  addressCorrect: "",
  availableForConvocation: "",
  dispatchStatus: "",
};

interface AirtableRecord {
  id: string;
  fields: Record<string, any>;
}

async function searchAirtable(query: string): Promise<AirtableRecord | null> {
  if (!AIRTABLE_API_KEY) {
    throw new Error("Airtable API key not configured");
  }

  // Build filter formula to search by convocation number, email, or AMASI number
  const searchValue = query.trim();
  const filterFormula = encodeURIComponent(
    `OR(
      {CONVOCATION NUMBER} = "${searchValue}",
      LOWER({Email}) = "${searchValue.toLowerCase()}",
      {AMASI Number} = "${searchValue}"
    )`
  );

  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(TABLE_NAME)}?filterByFormula=${filterFormula}&maxRecords=1`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${AIRTABLE_API_KEY}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.json();
    console.error("Airtable error:", error);
    throw new Error("Failed to search records");
  }

  const data = await response.json();
  return data.records?.[0] || null;
}

function formatRecord(record: AirtableRecord) {
  const fields = record.fields;
  
  return {
    id: record.id,
    convocationNumber: fields["CONVOCATION NUMBER"] || "",
    amasiNumber: fields["AMASI Number"] || "",
    name: fields["Name"] || "",
    email: fields["Email"] || "",
    mobile: fields["MOBILE"] || "",
    category: fields["Category"] || "",
    skillCoursePlace: fields["SKILL COURSE PLACE"] || "",
    flatDoorBlock: fields["Flat/Door/Block No"] || "",
    areaLocality: fields["Area/Locality"] || "",
    roadStreetLane: fields["Road/Street/Lane"] || "",
    cityDistrict: fields["City/District"] || "",
    state: fields["STATE"] || "",
    pincode: fields["POSTAL/PIN CODE"] || "",
    addressCorrect: fields["The Address Shown Above is Correct"] || "",
    availableForConvocation: fields["Are you available for convocation?"] || "",
    dispatchStatus: fields["Dispatch Status"] || "",
  };
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q");

    if (!query || query.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid search query" },
        { status: 400 }
      );
    }

    // Demo mode - return sample data if Airtable not configured
    if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
      console.log("Demo mode: Airtable not configured, returning sample data");
      return NextResponse.json({
        success: true,
        record: DEMO_RECORD,
        addressAlreadySubmitted: false,
        demoMode: true,
        message: "Demo mode: Airtable not configured. Using sample data."
      });
    }

    const record = await searchAirtable(query);

    if (!record) {
      return NextResponse.json(
        { 
          error: "No record found with the provided details. Please check your Email, AMASI Number, or Convocation Number and try again." 
        },
        { status: 404 }
      );
    }

    const formattedRecord = formatRecord(record);

    // Check if address is already submitted
    const addressAlreadySubmitted = formattedRecord.addressCorrect === "Yes";

    return NextResponse.json({
      success: true,
      record: formattedRecord,
      addressAlreadySubmitted,
      message: addressAlreadySubmitted 
        ? "You have already submitted your address. You can update it below if needed."
        : undefined
    });

  } catch (error: any) {
    console.error("Lookup error:", error);
    return NextResponse.json(
      { error: error.message || "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
