import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Post } from '@/types';

interface PostState {
  globalPosts: Post[];
  setGlobalPosts: (posts: Post[]) => void;
  posts: Record<number, Post[]>; // store posts grouped by user id
  setPosts: (userId: number, posts: Post[]) => void;
  addPost: (userId: number, post: Post) => void;
  apiIsLoading: boolean;
  setApiIsLoading: (loading: boolean) => void;
  apiError: string | null;
  setApiError: (error: string | null) => void;
}

export const usePostStore = create<PostState>()(
  persist(
    (set) => ({
      globalPosts: [],
      setGlobalPosts: (posts) => set({ globalPosts: posts }),
      posts: {},
      setPosts: (userId, userPosts) =>
        set((state) => ({
          posts: { ...state.posts, [userId]: userPosts },
        })),
      addPost: (userId, post) =>
        set((state) => {
          const currentPosts = state.posts[userId] || [];
          return {
            posts: { ...state.posts, [userId]: [post, ...currentPosts] },
            globalPosts: [post, ...state.globalPosts],
          };
        }),
      apiIsLoading: false,
      setApiIsLoading: (loading) => set({ apiIsLoading: loading }),
      apiError: null,
      setApiError: (error) => set({ apiError: error }),
    }),
    {
      name: 'post-storage',
      partialize: (state) => ({ posts: state.posts, globalPosts: state.globalPosts }),
    }
  )
);
