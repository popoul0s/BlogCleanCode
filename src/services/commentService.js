import { createComment } from "../models/Comment";

export const commentService = {
  create(author, text) {
    return createComment(Date.now(), author, text);
  }
};