'use client';

import { useState } from 'react';
import { usePostStore } from '@/store/usePostStore';
import { PostSchema, PostFormData } from '@/lib/schemas';
import { z } from 'zod';

interface AddPostFormProps {
  userId: number;
  onSuccess?: () => void;
}

export default function AddPostForm({ userId, onSuccess }: AddPostFormProps) {
  const addPost = usePostStore((state) => state.addPost);

  const [formData, setFormData] = useState<PostFormData>({ title: '', body: '' });
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const validatedData = PostSchema.parse(formData);

      const newPost = {
        userId,
        id: Date.now(),
        title: validatedData.title,
        body: validatedData.body,
      };

      addPost(userId, newPost);


      setFormData({ title: '', body: '' });
      setErrors({});
      alert('Post added successfully!');
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      if (error && typeof error === 'object' && 'issues' in error) {
        const zError = error as any;
        const newErrors: Record<string, string> = {};
        if (zError.errors && Array.isArray(zError.errors)) {
          zError.errors.forEach((err: any) => {
            if (err.path && err.path[0]) {
              newErrors[err.path[0].toString()] = err.message;
            }
          });
        }
        setErrors(newErrors);
      } else if (error instanceof z.ZodError) {

        const newErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-post-form-container">
      <form onSubmit={handleSubmit} className="add-post-form">
        <div className="form-group">
          <label htmlFor="title">Title <span className="required">*</span></label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Post Title"
            className={errors.title ? 'input-error' : ''}
          />
          {errors.title && <p className="error-text-sm">{errors.title}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="body">Body <span className="required">*</span></label>
          <textarea
            id="body"
            name="body"
            value={formData.body}
            onChange={handleChange}
            placeholder="Post Body"
            rows={4}
            className={errors.body ? 'input-error' : ''}
          />
          {errors.body && <p className="error-text-sm">{errors.body}</p>}
        </div>

        <button type="submit" disabled={isSubmitting} className="btn-submit">
          {isSubmitting ? 'Adding...' : 'Add Post'}
        </button>
      </form>
    </div>
  );
}
