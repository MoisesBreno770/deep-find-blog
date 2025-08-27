interface CreateCommentDTO {
    text: string;
    mediaUrl?: string | null;
    postId: string;
    authorId: string;
}