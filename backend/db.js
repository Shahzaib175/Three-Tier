// ─────────────────────────────────────────────────────────────────
// db.js  —  Database Layer
//
// This file handles ALL data storage.
// Right now it uses simple in-memory storage (an array).
// Later, when you are ready for DynamoDB, you just flip the
// USE_DYNAMODB flag to true and fill in the .env credentials.
// The rest of the app (routes, server) does NOT need to change.
// ─────────────────────────────────────────────────────────────────

const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
} = require('@aws-sdk/lib-dynamodb');

// ── Decide which storage to use ───────────────
// DynamoDB is enabled only when AWS credentials are present in .env
const USE_DYNAMODB =
  process.env.AWS_ACCESS_KEY_ID &&
  process.env.AWS_SECRET_ACCESS_KEY &&
  process.env.DYNAMODB_TABLE_NAME
    ? true
    : false;

// ── In-Memory Storage (used when DynamoDB is not configured) ──
let inMemoryStore = [];

// ── DynamoDB Client Setup ─────────────────────
let docClient = null;

if (USE_DYNAMODB) {
  const client = new DynamoDBClient({
    region: process.env.AWS_REGION || 'us-east-1',
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
  });
  docClient = DynamoDBDocumentClient.from(client);
  console.log('✅ DynamoDB client initialized');
} else {
  console.log('ℹ️  DynamoDB not configured — using in-memory storage');
}

// ── saveItem: Save one item ───────────────────
async function saveItem(item) {
  if (USE_DYNAMODB) {
    // Save to DynamoDB
    const command = new PutCommand({
      TableName: process.env.DYNAMODB_TABLE_NAME,
      Item: item,
    });
    await docClient.send(command);
  } else {
    // Save to in-memory array
    inMemoryStore.push(item);
  }
}

// ── getAllItems: Retrieve all items ───────────
async function getAllItems() {
  if (USE_DYNAMODB) {
    // Scan all items from DynamoDB table
    const command = new ScanCommand({
      TableName: process.env.DYNAMODB_TABLE_NAME,
    });
    const result = await docClient.send(command);
    return result.Items || [];
  } else {
    // Return the in-memory array
    return inMemoryStore;
  }
}

// ── getStorageType: For info in health check ──
function getStorageType() {
  return USE_DYNAMODB ? 'AWS DynamoDB' : 'In-Memory (local)';
}

module.exports = { saveItem, getAllItems, getStorageType };
