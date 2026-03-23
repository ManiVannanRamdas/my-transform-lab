import { MessageRepository } from '../repositories/messageRepository';
import { Message } from '../models/message';
/**
 * Service class for Message entity business logic.
 * All methods are async to support database operations via Prisma.
 */
export declare class MessageService {
    private messageRepository;
    constructor(messageRepository: MessageRepository);
    /**
     * Retrieves all messages.
     * Equivalent to Java controller: list() -> messageRepository.findAll()
     * @returns Array of all messages
     */
    getAllMessages(): Promise<Message[]>;
    /**
     * Retrieves a single message by its ID.
     * Equivalent to Java controller: view(@PathVariable("id") Message message)
     * Throws NotFoundError if the message does not exist.
     * @param id - The message ID
     * @returns The found message
     * @throws NotFoundError if no message exists with the given ID
     */
    getMessageById(id: number): Promise<Message>;
    /**
     * Creates a new message.
     * Equivalent to Java controller: create(@Valid Message message, ...)
     * The original saves with null id, which triggers auto-increment.
     * @param text - The message text content
     * @param summary - The message summary
     * @returns The created message with generated id and timestamp
     */
    createMessage(text: string, summary: string): Promise<Message>;
    /**
     * Updates an existing message.
     * Equivalent to the modify flow in the original app.
     * Verifies the message exists before updating.
     * @param id - The ID of the message to update
     * @param text - The updated text content
     * @param summary - The updated summary
     * @returns The updated message
     * @throws NotFoundError if no message exists with the given ID
     */
    updateMessage(id: number, text: string, summary: string): Promise<Message>;
    /**
     * Deletes a message by its ID.
     * Equivalent to Java controller: delete(@PathVariable("id") Long id)
     * @param id - The ID of the message to delete
     * @throws NotFoundError if no message exists with the given ID
     */
    deleteMessage(id: number): Promise<void>;
}
//# sourceMappingURL=messageService.d.ts.map