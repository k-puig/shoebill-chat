export interface FetchMessageResponseDto {
    senderId: string
    text: string
    sentAt: Date
    updatedAt: Date | null
    /*
    image?: string
    post?: string
    */
}