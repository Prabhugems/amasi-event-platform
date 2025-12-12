import { NextRequest, NextResponse } from "next/server";

// Airtable configuration
const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID || "appzvNGDFoceUXroM";
const TABLE_NAME = "Convocation_Master";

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
