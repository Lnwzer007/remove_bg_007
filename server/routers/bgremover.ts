import { z } from 'zod';
import { publicProcedure, router } from '../_core/trpc';
import { TRPCError } from '@trpc/server';
import { storagePut } from '../storage';
import { generateImage } from '../_core/imageGeneration';

/**
 * Background removal router
 * Handles image upload and background removal processing
 * Uses Manus built-in image generation API for unlimited free processing
 */
export const bgRemoverRouter = router({
  /**
   * Process image to remove background
   * Accepts base64 image data and returns processed image URL
   * Uses Manus built-in image generation API (unlimited, free)
   */
  removeBackground: publicProcedure
    .input(
      z.object({
        imageData: z.string().describe('Base64 encoded image data'),
        fileName: z.string().describe('Original file name'),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Validate image data
        if (!input.imageData || !input.imageData.startsWith('data:image/')) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Invalid image data format',
          });
        }

        // Extract MIME type and validate
        const mimeMatch = input.imageData.match(/data:([^;]+);/);
        const mimeType = mimeMatch?.[1] || '';
        const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
        
        if (!allowedMimes.includes(mimeType)) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Only JPG, PNG, and WEBP images are supported',
          });
        }

        // Convert base64 to buffer
        const base64Data = input.imageData.split(',')[1];
        if (!base64Data) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Invalid base64 image data',
          });
        }

        const imageBuffer = Buffer.from(base64Data, 'base64');

        // Validate file size (max 10MB)
        const maxSize = 10 * 1024 * 1024;
        if (imageBuffer.length > maxSize) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Image file is too large (max 10MB)',
          });
        }

        // Upload original image to storage first
        const timestamp = Date.now();
        const uploadKey = `uploads/${timestamp}-${input.fileName}`;
        const { url: uploadedImageUrl } = await storagePut(
          uploadKey,
          imageBuffer,
          mimeType
        );

        // Use Manus built-in image generation API to remove background
        // This is unlimited and free for all users
        const result = await generateImage({
          prompt: 'Remove the background from this image and make it transparent. Keep only the main subject.',
          originalImages: [
            {
              url: uploadedImageUrl,
              mimeType: 'image/png',
            },
          ],
        });

        if (!result.url) {
          throw new TRPCError({
            code: 'INTERNAL_SERVER_ERROR',
            message: 'Failed to process image. Please try again.',
          });
        }

        return {
          success: true,
          url: result.url,
          fileName: input.fileName,
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }

        console.error('Background removal error:', error);
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to process image. Please try again.',
        });
      }
    }),
});
