import { PrismaClient } from '@prisma/client';
import { Message, CreateMessageInput, UpdateMessageInput } from '../models/message';
/**
 * Repository class for Message entity using Prisma ORM.
 * Replicates the behavior of the original InMemoryMessageRepository.
 */
export declare class MessageRepository {
    private prisma;
    constructor(prisma: PrismaClient);
    /**
     * Retrieves all messages from the database.
     * Equivalent to Java: Iterable<Message> findAll()
     */
    findAll(): Promise<Message[]>;
    /**
     * Finds a message by its unique identifier.
     * Equivalent to Java: Message findMessage(Long id)
     * @param id - The message ID to look up
     * @returns The message if found, null otherwise
     */
    findById(id: number): Promise<Message | null>;
    /**
     * Creates a new message in the database.
     * Used when the message has no ID (new message).
     * @param data - The message data to create
     * @returns The created message with generated id and created timestamp
     */
    create(data: CreateMessageInput): Promise<Message>;
    /**
     * Updates an existing message in the database.
     * Used when the message has an ID (existing message).
     * @param id - The ID of the message to update
     * @param data - The updated message data
     * @returns The updated message
     */
    update(id: number, data: UpdateMessageInput): Promise<Message>;
    /**
     * Saves a message - creates if no id, updates if id exists.
     * Replicates the original InMemoryMessageRepository.save() behavior:
     *   if (id == null) { id = counter.incrementAndGet(); message.setId(id); }
     *   this.messages.put(id, message);
     * @param message - The message to save (partial, with optional id)
     * @returns The saved message
     */
    save(message: Partial<Message> & CreateMessageInput): Promise<Message>;
    /**
     * Deletes a message by its unique identifier.
     * Equivalent to Java: void deleteMessage(Long id)
     * @param id - The ID of the message to delete
     */
    deleteMessage(id: number): Promise<void>;
}
//# sourceMappingURL=messageRepository.d.ts.map