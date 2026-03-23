/**
 * Bug Condition Exploration Test - Property 1
 *
 * Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5
 *
 * This test verifies that all successful responses from the message controller
 * are wrapped in the ApiResponse envelope: { success: true, data: <payload>, timestamp: <ISO string> }
 *
 * EXPECTED TO FAIL on unfixed code — failure confirms the bug exists.
 * The controller currently returns raw data via res.json(data) without the envelope.
 */

import request from 'supertest';
import fc from 'fast-check';
import app from '../../src/app';
import { MessageService } from '../../src/services/messageService';

// Mock the MessageService module
jest.mock('../../src/services/messageService');

const ISO_8601_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;

function assertApiResponseEnvelope(body: any): void {
  expect(body).toHaveProperty('success', true);
  expect(body).toHaveProperty('data');
  expect(body.data).not.toBeUndefined();
  expect(body).toHaveProperty('timestamp');
  expect(typeof body.timestamp).toBe('string');
  expect(body.timestamp).toMatch(ISO_8601_REGEX);
}

describe('Bug Condition Exploration - Property 1: Successful responses wrapped in ApiResponse envelope', () => {
  let mockGetAll: jest.Mock;
  let mockGetById: jest.Mock;
  let mockCreate: jest.Mock;
  let mockUpdate: jest.Mock;

  beforeEach(() => {
    // Access the mock instance already created by the controller at module load time.
    // jest.mock hoists above imports, so new MessageService() in the controller
    // creates an auto-mocked instance. We configure its methods here.
    const mockInstance = (MessageService as jest.MockedClass<typeof MessageService>).mock.instances[0] as any;

    mockGetAll = mockInstance.getAllMessages as jest.Mock;
    mockGetById = mockInstance.getMessageById as jest.Mock;
    mockCreate = mockInstance.createMessage as jest.Mock;
    mockUpdate = mockInstance.updateMessage as jest.Mock;

    // Reset mocks between tests
    mockGetAll.mockReset();
    mockGetById.mockReset();
    mockCreate.mockReset();
    mockUpdate.mockReset();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  /**
   * Validates: Requirements 1.1
   * GET /api/messages should return { success: true, data: [...], timestamp: "..." }
   */
  it('GET /api/messages returns ApiResponse envelope with data array', async () => {
    const mockMessages = [
      { id: 1, text: 'Hello', summary: 'Greeting', created: new Date('2024-01-01T00:00:00Z') },
      { id: 2, text: 'World', summary: 'Planet', created: new Date('2024-01-02T00:00:00Z') },
    ];
    mockGetAll.mockResolvedValue(mockMessages);

    const res = await request(app).get('/api/messages');

    expect(res.status).toBe(200);
    assertApiResponseEnvelope(res.body);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data).toHaveLength(2);
  });

  /**
   * Validates: Requirements 1.2
   * GET /api/messages/:id should return { success: true, data: {...}, timestamp: "..." }
   */
  it('GET /api/messages/:id returns ApiResponse envelope with data object', async () => {
    const mockMessage = { id: 1, text: 'Hello', summary: 'Greeting', created: new Date('2024-01-01T00:00:00Z') };
    mockGetById.mockResolvedValue(mockMessage);

    const res = await request(app).get('/api/messages/1');

    expect(res.status).toBe(200);
    assertApiResponseEnvelope(res.body);
    expect(res.body.data).toHaveProperty('id', 1);
    expect(res.body.data).toHaveProperty('text', 'Hello');
  });

  /**
   * Validates: Requirements 1.3
   * POST /api/messages should return { success: true, data: {...}, timestamp: "..." }
   */
  it('POST /api/messages returns ApiResponse envelope with created message', async () => {
    const createdMessage = { id: 3, text: 'New msg', summary: 'New', created: new Date('2024-01-03T00:00:00Z') };
    mockCreate.mockResolvedValue(createdMessage);

    const res = await request(app)
      .post('/api/messages')
      .send({ text: 'New msg', summary: 'New' });

    expect(res.status).toBe(201);
    assertApiResponseEnvelope(res.body);
    expect(res.body.data).toHaveProperty('id', 3);
  });

  /**
   * Validates: Requirements 1.4
   * PUT /api/messages/:id should return { success: true, data: {...}, timestamp: "..." }
   */
  it('PUT /api/messages/:id returns ApiResponse envelope with updated message', async () => {
    const updatedMessage = { id: 1, text: 'Updated', summary: 'Upd', created: new Date('2024-01-01T00:00:00Z') };
    mockUpdate.mockResolvedValue(updatedMessage);

    const res = await request(app)
      .put('/api/messages/1')
      .send({ text: 'Updated', summary: 'Upd' });

    expect(res.status).toBe(200);
    assertApiResponseEnvelope(res.body);
    expect(res.body.data).toHaveProperty('text', 'Updated');
  });

  /**
   * Validates: Requirements 1.3, 1.5
   * Property-based test: POST /api/messages with random text/summary
   * always returns ApiResponse envelope
   */
  it('POST /api/messages returns ApiResponse envelope for all generated inputs', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1, maxLength: 200 }),
        fc.string({ minLength: 1, maxLength: 100 }),
        async (text, summary) => {
          const createdMessage = { id: 10, text, summary, created: new Date() };
          mockCreate.mockResolvedValue(createdMessage);

          const res = await request(app)
            .post('/api/messages')
            .send({ text, summary });

          // Validation may reject some inputs (whitespace-only after trim), skip those
          if (res.status === 400) return;

          expect(res.status).toBe(201);
          assertApiResponseEnvelope(res.body);
          expect(res.body.data).toHaveProperty('text');
          expect(res.body.data).toHaveProperty('summary');
        }
      ),
      { numRuns: 20 }
    );
  });

  /**
   * Validates: Requirements 1.4, 1.5
   * Property-based test: PUT /api/messages/:id with random text/summary
   * always returns ApiResponse envelope
   */
  it('PUT /api/messages/:id returns ApiResponse envelope for all generated inputs', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1, maxLength: 200 }),
        fc.string({ minLength: 1, maxLength: 100 }),
        async (text, summary) => {
          const updatedMessage = { id: 1, text, summary, created: new Date() };
          mockUpdate.mockResolvedValue(updatedMessage);

          const res = await request(app)
            .put('/api/messages/1')
            .send({ text, summary });

          // Validation may reject some inputs (whitespace-only after trim), skip those
          if (res.status === 400) return;

          expect(res.status).toBe(200);
          assertApiResponseEnvelope(res.body);
          expect(res.body.data).toHaveProperty('text');
          expect(res.body.data).toHaveProperty('summary');
        }
      ),
      { numRuns: 20 }
    );
  });
});
