/**
 * AMASI Event Platform - Airtable Integration
 * ============================================
 * Comprehensive Airtable client with type-safe operations
 */

import Airtable from 'airtable';

// ============================================
// Configuration
// ============================================

// Handle missing env vars gracefully (for build time)
const apiKey = process.env.AIRTABLE_API_KEY || 'placeholder_key';
const baseId = process.env.AIRTABLE_BASE_ID || 'placeholder_base';

// Initialize Airtable
Airtable.configure({
  apiKey: apiKey,
});

const base = Airtable.base(baseId);

// Check if Airtable is properly configured
export const isAirtableConfigured = (): boolean => {
  return !!(process.env.AIRTABLE_API_KEY && process.env.AIRTABLE_BASE_ID);
};

// Table names
export const TABLES = {
  CONVOCATION_MASTER: process.env.AIRTABLE_CONVOCATION_TABLE || 'Convocation_Master',
  EVENTS: process.env.AIRTABLE_EVENTS_TABLE || 'Events',
  PARTICIPANTS: process.env.AIRTABLE_PARTICIPANTS_TABLE || 'Participants',
  FEEDBACK_FORMS: 'Feedback_Forms',
  FEEDBACK_RESPONSES: 'Feedback_Responses',
  BADGE_TEMPLATES: 'Badge_Templates',
  CERTIFICATE_TEMPLATES: 'Certificate_Templates',
  USERS: 'Users',
} as const;

// ============================================
// Types
// ============================================

export interface AirtableRecord<T = Record<string, unknown>> {
  id: string;
  fields: T;
  createdTime?: string;
}

export interface PaginatedResult<T> {
  records: AirtableRecord<T>[];
  offset?: string;
  totalCount?: number;
}

export interface QueryOptions {
  filterByFormula?: string;
  sort?: { field: string; direction: 'asc' | 'desc' }[];
  maxRecords?: number;
  pageSize?: number;
  offset?: string;
  fields?: string[];
  view?: string;
}

// Convocation Record Type
export interface ConvocationRecord {
  'CONVOCATION NUMBER': string;
  'AMASI Number': string;
  'Name': string;
  'Category': string;
  'Email': string;
  'MOBILE': string;
  'SKILL COURSE PLACE': string;
  'Skill Course Name'?: string;
  // Address fields
  'The Address Shown Above is Correct'?: string;
  'Flat/Door/Block No'?: string;
  'Area/Locality'?: string;
  'Road/Street/Lane'?: string;
  'City/District'?: string;
  'STATE'?: string;
  'POSTAL/PIN CODE'?: string;
  'Full address'?: string;
  // Convocation fields
  'Are you available for convocation?'?: string;
  'UPDATED ARE YOU AVAILABLE'?: string;
  // Certificate fields
  'FMAS Certificate FULL'?: Airtable.Attachment[];
  'FMAS E certificate'?: Airtable.Attachment[];
  'Direct Download URL'?: string;
  'QR CODE'?: Airtable.Attachment[];
  'E BADGE'?: Airtable.Attachment[];
  'CONVOCATION BADGE'?: Airtable.Attachment[];
  // Dispatch fields
  'Send certificate'?: string;
  'Dispatch Status'?: string;
  'Tracking Number'?: string;
  'Tracking status'?: string;
  'Dispatched to DTDC'?: string;
  'Billing Date'?: string;
  'Sticker Printed'?: boolean;
  'Reprint Check box'?: boolean;
  'Label'?: Airtable.Attachment[];
  // Validation fields
  'AMASI Number Match Status'?: string;
  'DISCREPANCY'?: string;
  // Form links
  'FORM'?: string;
  'new Form for Address'?: string;
  'AIRTABLE FORM'?: string;
  // Timestamps
  'UPDATED TIME'?: string;
  'record updated'?: string;
  'Last Modified Tracking status'?: string;
}

// Event Record Type
export interface EventRecord {
  event_id?: number;
  event_code: string;
  event_name: string;
  event_type: string;
  program: string;
  venue?: string;
  city?: string;
  state?: string;
  start_date: string;
  end_date: string;
  status: string;
  registration_open?: boolean;
  tito_event_slug?: string;
  total_capacity?: number;
}

// Participant Record Type
export interface ParticipantRecord {
  participant_id?: number;
  registration_number: string;
  event?: string[];
  first_name: string;
  last_name: string;
  full_name?: string;
  email: string;
  phone?: string;
  ticket_type: string;
  role: string;
  amasi_number?: string;
  organization?: string;
  city?: string;
  state?: string;
  checked_in?: boolean;
  checked_in_at?: string;
  badge_printed?: boolean;
  tito_ticket_url?: string;
  tito_reference?: string;
  custom_data?: string;
  notes?: string;
}

// ============================================
// Generic CRUD Operations
// ============================================

/**
 * Get all records from a table with pagination support
 */
export async function getRecords<T = Record<string, unknown>>(
  tableName: string,
  options: QueryOptions = {}
): Promise<PaginatedResult<T>> {
  const config: Record<string, any> = {};

  if (options.filterByFormula) {
    config.filterByFormula = options.filterByFormula;
  }
  if (options.sort) {
    config.sort = options.sort;
  }
  if (options.maxRecords) {
    config.maxRecords = options.maxRecords;
  }
  if (options.pageSize) {
    config.pageSize = options.pageSize;
  }
  if (options.fields) {
    config.fields = options.fields;
  }
  if (options.view) {
    config.view = options.view;
  }

  const records: AirtableRecord<T>[] = [];

  try {
    await base(tableName)
      .select(config)
      .eachPage((pageRecords, fetchNextPage) => {
        records.push(
          ...pageRecords.map((record) => ({
            id: record.id,
            fields: record.fields as T,
            createdTime: record._rawJson?.createdTime,
          }))
        );
        fetchNextPage();
      });

    return { records };
  } catch (error) {
    console.error(`Error fetching records from ${tableName}:`, error);
    throw new Error(`Failed to fetch records from ${tableName}`);
  }
}

/**
 * Get records with pagination (single page)
 */
export async function getRecordsPaginated<T = Record<string, unknown>>(
  tableName: string,
  options: QueryOptions = {}
): Promise<PaginatedResult<T>> {
  const config: Record<string, any> = {
    pageSize: options.pageSize || 100,
  };

  if (options.filterByFormula) {
    config.filterByFormula = options.filterByFormula;
  }
  if (options.sort) {
    config.sort = options.sort;
  }
  if (options.fields) {
    config.fields = options.fields;
  }
  if (options.view) {
    config.view = options.view;
  }

  try {
    const query = base(tableName).select(config);
    const page = await query.firstPage();

    return {
      records: page.map((record) => ({
        id: record.id,
        fields: record.fields as T,
        createdTime: record._rawJson?.createdTime,
      })),
    };
  } catch (error) {
    console.error(`Error fetching paginated records from ${tableName}:`, error);
    throw new Error(`Failed to fetch records from ${tableName}`);
  }
}

/**
 * Get a single record by ID
 */
export async function getRecord<T = Record<string, unknown>>(
  tableName: string,
  recordId: string
): Promise<AirtableRecord<T> | null> {
  try {
    const record = await base(tableName).find(recordId);
    return {
      id: record.id,
      fields: record.fields as T,
      createdTime: record._rawJson?.createdTime,
    };
  } catch (error) {
    console.error(`Error fetching record ${recordId} from ${tableName}:`, error);
    return null;
  }
}

/**
 * Create a new record
 */
export async function createRecord<T = Record<string, unknown>>(
  tableName: string,
  fields: Partial<T>
): Promise<AirtableRecord<T>> {
  try {
    const record = await base(tableName).create(fields as Airtable.FieldSet);
    return {
      id: record.id,
      fields: record.fields as T,
      createdTime: record._rawJson?.createdTime,
    };
  } catch (error) {
    console.error(`Error creating record in ${tableName}:`, error);
    throw new Error(`Failed to create record in ${tableName}`);
  }
}

/**
 * Update a record by ID
 */
export async function updateRecord<T = Record<string, unknown>>(
  tableName: string,
  recordId: string,
  fields: Partial<T>
): Promise<AirtableRecord<T>> {
  try {
    const record = await base(tableName).update(recordId, fields as Airtable.FieldSet);
    return {
      id: record.id,
      fields: record.fields as T,
      createdTime: record._rawJson?.createdTime,
    };
  } catch (error) {
    console.error(`Error updating record ${recordId} in ${tableName}:`, error);
    throw new Error(`Failed to update record in ${tableName}`);
  }
}

/**
 * Delete a record by ID
 */
export async function deleteRecord(tableName: string, recordId: string): Promise<boolean> {
  try {
    await base(tableName).destroy(recordId);
    return true;
  } catch (error) {
    console.error(`Error deleting record ${recordId} from ${tableName}:`, error);
    throw new Error(`Failed to delete record from ${tableName}`);
  }
}

/**
 * Bulk create records (max 10 at a time due to Airtable limits)
 */
export async function bulkCreate<T = Record<string, unknown>>(
  tableName: string,
  records: Partial<T>[]
): Promise<AirtableRecord<T>[]> {
  const results: AirtableRecord<T>[] = [];

  // Process in batches of 10
  for (let i = 0; i < records.length; i += 10) {
    const batch = records.slice(i, i + 10);
    try {
      const created = await base(tableName).create(
        batch.map((fields) => ({ fields: fields as Airtable.FieldSet }))
      );
      results.push(
        ...created.map((record) => ({
          id: record.id,
          fields: record.fields as T,
          createdTime: record._rawJson?.createdTime,
        }))
      );
    } catch (error) {
      console.error(`Error bulk creating records in ${tableName}:`, error);
      throw new Error(`Failed to bulk create records in ${tableName}`);
    }
  }

  return results;
}

/**
 * Bulk update records (max 10 at a time due to Airtable limits)
 */
export async function bulkUpdate<T = Record<string, unknown>>(
  tableName: string,
  records: { id: string; fields: Partial<T> }[]
): Promise<AirtableRecord<T>[]> {
  const results: AirtableRecord<T>[] = [];

  // Process in batches of 10
  for (let i = 0; i < records.length; i += 10) {
    const batch = records.slice(i, i + 10);
    try {
      const updated = await base(tableName).update(
        batch.map((record) => ({
          id: record.id,
          fields: record.fields as Airtable.FieldSet,
        }))
      );
      results.push(
        ...updated.map((record) => ({
          id: record.id,
          fields: record.fields as T,
          createdTime: record._rawJson?.createdTime,
        }))
      );
    } catch (error) {
      console.error(`Error bulk updating records in ${tableName}:`, error);
      throw new Error(`Failed to bulk update records in ${tableName}`);
    }
  }

  return results;
}

/**
 * Bulk delete records (max 10 at a time due to Airtable limits)
 */
export async function bulkDelete(tableName: string, recordIds: string[]): Promise<boolean> {
  // Process in batches of 10
  for (let i = 0; i < recordIds.length; i += 10) {
    const batch = recordIds.slice(i, i + 10);
    try {
      await base(tableName).destroy(batch);
    } catch (error) {
      console.error(`Error bulk deleting records from ${tableName}:`, error);
      throw new Error(`Failed to bulk delete records from ${tableName}`);
    }
  }

  return true;
}

// ============================================
// Convocation-Specific Functions
// ============================================

/**
 * Look up a convocation record by email, AMASI number, or convocation number
 */
export async function lookupConvocationRecord(
  identifier: string
): Promise<AirtableRecord<ConvocationRecord> | null> {
  const cleanIdentifier = identifier.trim();

  // Build OR formula to search by multiple fields
  const formula = `OR(
    {CONVOCATION NUMBER} = "${cleanIdentifier}",
    LOWER({Email}) = "${cleanIdentifier.toLowerCase()}",
    {AMASI Number} = "${cleanIdentifier}"
  )`;

  try {
    const { records } = await getRecords<ConvocationRecord>(TABLES.CONVOCATION_MASTER, {
      filterByFormula: formula,
      maxRecords: 1,
    });

    return records[0] || null;
  } catch (error) {
    console.error('Error looking up convocation record:', error);
    throw new Error('Failed to lookup convocation record');
  }
}

/**
 * Get convocation records by course
 */
export async function getConvocationByCourse(
  courseName: string
): Promise<AirtableRecord<ConvocationRecord>[]> {
  const formula = `FIND("${courseName}", {SKILL COURSE PLACE})`;

  const { records } = await getRecords<ConvocationRecord>(TABLES.CONVOCATION_MASTER, {
    filterByFormula: formula,
    sort: [{ field: 'CONVOCATION NUMBER', direction: 'asc' }],
  });

  return records;
}

/**
 * Get dispatch queue - records ready for dispatch
 */
export async function getDispatchQueue(
  courseFilter?: string
): Promise<AirtableRecord<ConvocationRecord>[]> {
  let formula = `AND(
    {The Address Shown Above is Correct} = "Yes",
    OR({Are you available for convocation?} = "No", {Are you available for convocation?} = ""),
    OR({Dispatch Status} = "", {Dispatch Status} = "Ready", {Dispatch Status} = "Pending")
  )`;

  if (courseFilter) {
    formula = `AND(${formula}, FIND("${courseFilter}", {SKILL COURSE PLACE}))`;
  }

  const { records } = await getRecords<ConvocationRecord>(TABLES.CONVOCATION_MASTER, {
    filterByFormula: formula,
    sort: [{ field: 'CONVOCATION NUMBER', direction: 'asc' }],
  });

  return records;
}

/**
 * Get convocation statistics for dashboard
 */
export async function getConvocationStats(courseFilter?: string) {
  let baseFormula = courseFilter
    ? `FIND("${courseFilter}", {SKILL COURSE PLACE})`
    : 'TRUE()';

  const { records } = await getRecords<ConvocationRecord>(TABLES.CONVOCATION_MASTER, {
    filterByFormula: baseFormula,
  });

  const stats = {
    total: records.length,
    addressSubmitted: 0,
    addressPending: 0,
    attendingConvocation: 0,
    notAttending: 0,
    dispatchReady: 0,
    dispatched: 0,
    delivered: 0,
    rto: 0,
  };

  records.forEach((record) => {
    const fields = record.fields;

    // Address status
    if (fields['The Address Shown Above is Correct'] === 'Yes') {
      stats.addressSubmitted++;
    } else {
      stats.addressPending++;
    }

    // Convocation attendance
    if (fields['Are you available for convocation?'] === 'Yes') {
      stats.attendingConvocation++;
    } else if (fields['Are you available for convocation?'] === 'No') {
      stats.notAttending++;
    }

    // Dispatch status
    switch (fields['Dispatch Status']) {
      case 'Ready':
        stats.dispatchReady++;
        break;
      case 'Dispatched':
        stats.dispatched++;
        break;
      case 'Delivered':
        stats.delivered++;
        break;
      case 'RTO':
        stats.rto++;
        break;
    }
  });

  return stats;
}

/**
 * Update dispatch status for multiple records
 */
export async function updateDispatchStatus(
  trackingData: { id: string; trackingNumber: string }[],
  dispatchDate: string
): Promise<AirtableRecord<ConvocationRecord>[]> {
  const updates = trackingData.map((item) => ({
    id: item.id,
    fields: {
      'Dispatch Status': 'Dispatched',
      'Tracking Number': item.trackingNumber,
      'Tracking status': 'In Transit',
      'Dispatched to DTDC': dispatchDate,
      'Billing Date': dispatchDate,
    } as Partial<ConvocationRecord>,
  }));

  return bulkUpdate<ConvocationRecord>(TABLES.CONVOCATION_MASTER, updates);
}

/**
 * Submit address form data
 */
export async function submitAddressForm(
  recordId: string,
  data: {
    nameOnCertificate: string;
    flatDoorBlock: string;
    areaLocality: string;
    roadStreet?: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
    attendingConvocation: boolean;
  }
): Promise<AirtableRecord<ConvocationRecord>> {
  const fields: Partial<ConvocationRecord> = {
    'Name': data.nameOnCertificate,
    'Flat/Door/Block No': data.flatDoorBlock,
    'Area/Locality': data.areaLocality,
    'Road/Street/Lane': data.roadStreet || '',
    'City/District': data.city,
    'STATE': data.state,
    'POSTAL/PIN CODE': data.pincode,
    'MOBILE': data.phone,
    'The Address Shown Above is Correct': 'Yes',
    'Are you available for convocation?': data.attendingConvocation ? 'Yes' : 'No',
    'UPDATED TIME': new Date().toISOString(),
  };

  // If not attending convocation, mark as ready for dispatch
  if (!data.attendingConvocation) {
    fields['Send certificate'] = '✅ Yes, we can send the certificate';
    fields['Dispatch Status'] = 'Ready';
  }

  return updateRecord<ConvocationRecord>(TABLES.CONVOCATION_MASTER, recordId, fields);
}

// ============================================
// Event Functions
// ============================================

/**
 * Get all events
 */
export async function getEvents(options?: QueryOptions): Promise<AirtableRecord<EventRecord>[]> {
  const { records } = await getRecords<EventRecord>(TABLES.EVENTS, {
    sort: [{ field: 'start_date', direction: 'desc' }],
    ...options,
  });
  return records;
}

/**
 * Get event by ID
 */
export async function getEvent(eventId: string): Promise<AirtableRecord<EventRecord> | null> {
  return getRecord<EventRecord>(TABLES.EVENTS, eventId);
}

// ============================================
// Participant Functions
// ============================================

/**
 * Get participants for an event
 */
export async function getParticipants(
  eventId: string,
  options?: QueryOptions
): Promise<AirtableRecord<ParticipantRecord>[]> {
  const formula = `FIND("${eventId}", ARRAYJOIN({event}))`;

  const { records } = await getRecords<ParticipantRecord>(TABLES.PARTICIPANTS, {
    filterByFormula: formula,
    sort: [{ field: 'registration_number', direction: 'asc' }],
    ...options,
  });

  return records;
}

/**
 * Check in a participant
 */
export async function checkInParticipant(
  participantId: string
): Promise<AirtableRecord<ParticipantRecord>> {
  return updateRecord<ParticipantRecord>(TABLES.PARTICIPANTS, participantId, {
    checked_in: true,
    checked_in_at: new Date().toISOString(),
  });
}

/**
 * Find participant by registration number or Tito URL
 */
export async function findParticipant(
  eventId: string,
  identifier: string
): Promise<AirtableRecord<ParticipantRecord> | null> {
  let formula: string;

  if (identifier.startsWith('https://ti.to/')) {
    // Tito URL
    formula = `AND(
      FIND("${eventId}", ARRAYJOIN({event})),
      {tito_ticket_url} = "${identifier}"
    )`;
  } else if (identifier.includes('@')) {
    // Email
    formula = `AND(
      FIND("${eventId}", ARRAYJOIN({event})),
      LOWER({email}) = "${identifier.toLowerCase()}"
    )`;
  } else {
    // Registration number
    formula = `AND(
      FIND("${eventId}", ARRAYJOIN({event})),
      {registration_number} = "${identifier}"
    )`;
  }

  const { records } = await getRecords<ParticipantRecord>(TABLES.PARTICIPANTS, {
    filterByFormula: formula,
    maxRecords: 1,
  });

  return records[0] || null;
}

// ============================================
// Utility Functions
// ============================================

/**
 * Build filter formula from search params
 */
export function buildSearchFormula(
  searchTerm: string,
  searchFields: string[]
): string {
  if (!searchTerm.trim()) return 'TRUE()';

  const conditions = searchFields.map(
    (field) => `FIND(LOWER("${searchTerm}"), LOWER({${field}}))`
  );

  return `OR(${conditions.join(', ')})`;
}

/**
 * Build filter formula from multiple conditions
 */
export function buildFilterFormula(
  conditions: { field: string; operator: string; value: string | boolean | number }[]
): string {
  if (conditions.length === 0) return 'TRUE()';

  const formulas = conditions.map(({ field, operator, value }) => {
    switch (operator) {
      case 'equals':
        return typeof value === 'boolean'
          ? `{${field}} = ${value ? 'TRUE()' : 'FALSE()'}`
          : `{${field}} = "${value}"`;
      case 'contains':
        return `FIND("${value}", {${field}})`;
      case 'isEmpty':
        return `{${field}} = BLANK()`;
      case 'isNotEmpty':
        return `{${field}} != BLANK()`;
      case 'greaterThan':
        return `{${field}} > ${value}`;
      case 'lessThan':
        return `{${field}} < ${value}`;
      default:
        return `{${field}} = "${value}"`;
    }
  });

  return `AND(${formulas.join(', ')})`;
}

export default base;
