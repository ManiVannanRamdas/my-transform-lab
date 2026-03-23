/**
 * Preservation Property Tests - Property 2
 *
 * Validates: Requirements 3.1, 3.2, 3.3, 3.4
 *
 * These tests capture baseline behavior that MUST remain unchanged after the bugfix.
 * They are written against UNFIXED code and must PASS both before and after the fix.
 *
 * Preservation targets:
 * - DELETE /api/messages/:id returns 204 No Content with empty body
 * - Invalid (non-numeric) IDs on GET/PUT/DELETE return 400 with { error, message, statusCode }
 */

import request from 'supertest';
import fc from 'fast-check';
import app from '../../src/app';
import { MessageService } from '../../src/services/messageService';

// Mock the MessageService module
jest.mock('../../src/services/messageService');

/**
 * Arbitrary that generates non-numeric ID strings (strings that parseInt returns NaN for).
 * Uses alphabetic characters to guarantee they are never parseable as integers.
 */
const nonNumericIdArb = fc.array(
  fc.constantFrom('a', 'b', 'c', 'x', 'y', 'z'),
  { minLength: 1, maxLength: 10 }
).map(chars => chars.join(''));

describe('Preservation - Property 2: DELETE and error responses unchanged', () => {
  let mockDelete: jest.Mock;

  beforeEach(() => {
    // Access the mock instance already created by the controller at module load time.
    // jest.mock hoists above imports, so new MessageService() in the controller
    // creates an auto-mocked instance. We configure its methods here.
    const mockInstance = (MessageService as jest.MockedClass<typeof MessageService>).mock.instances[0] as any;
    mockDelete = mockInstance.deleteMessage as jest.Mock;
    mockDelete.mockReset();
    mockDelete.mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  /**
   * Validates: Requirements 3.1
   * DELETE /api/messages/:id with a valid numeric ID returns 204 with no body.
   */
  it('DELETE /api/messages/:id with valid ID returns 204 with empty body', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.integer({ min: 1, max: 10000 }),
        async (id) => {
          mockDelete.mockResolvedValue(undefined);

          const res = await request(app).delete(`/api/messages/${id}`);

          expect(res.status).toBe(204);
          // 204 No Content should have no body
          expect(res.body).toEqual({});
          expect(res.text).toBe('');
        }
      ),
      { numRuns: 20 }
    );
  });

  /**
   * Validates: Requirements 3.2
   * GET /api/messages/:id with non-numeric ID returns 400 with error shape.
   */
  it('GET /api/messages/:id with non-numeric ID returns 400 Bad Request', async () => {
    await fc.assert(
      fc.asyncProperty(
        nonNumericIdArb,
        async (invalidId: string) => {
          const res = await request(app).get(`/api/messages/${encodeURIComponent(invalidId)}`);

          expect(res.status).toBe(400);
          expect(res.body).toEqual({
            error: 'Bad Request',
            message: 'Invalid message ID',
            statusCode: 400,
          });
        }
      ),
      { numRuns: 20 }
    );
  });

  /**
   * Validates: Requirements 3.2
   * PUT /api/messages/:id with non-numeric ID returns 400 with error shape.
   */
  it('PUT /api/messages/:id with non-numeric ID returns 400 Bad Request', async () => {
    await fc.assert(
      fc.asyncProperty(
        nonNumericIdArb,
        async (invalidId: string) => {
          const res = await request(app)
            .put(`/api/messages/${encodeURIComponent(invalidId)}`)
            .send({ text: 'test', summary: 'test' });

          expect(res.status).toBe(400);
          expect(res.body).toEqual({
            error: 'Bad Request',
            message: 'Invalid message ID',
            statusCode: 400,
          });
        }
      ),
      { numRuns: 20 }
    );
  });

  /**
   * Validates: Requirements 3.2
   * DELETE /api/messages/:id with non-numeric ID returns 400 with error shape.
   */
  it('DELETE /api/messages/:id with non-numeric ID returns 400 Bad Request', async () => {
    await fc.assert(
      fc.asyncProperty(
        nonNumericIdArb,
        async (invalidId: string) => {
          const res = await request(app).delete(`/api/messages/${encodeURIComponent(invalidId)}`);

          expect(res.status).toBe(400);
          expect(res.body).toEqual({
            error: 'Bad Request',
            message: 'Invalid message ID',
            statusCode: 400,
          });
        }
      ),
      { numRuns: 20 }
    );
  });
});
