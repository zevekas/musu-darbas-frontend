import ky from 'ky'
import { useMutation } from '@tanstack/react-query'

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024 // 5 MB
export const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const

export type ImageValidationError = 'type' | 'size'

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`

type CloudinaryUploadResponse = {
  secure_url: string
  public_id: string
  width: number
  height: number
}

export function validateImage(file: File): ImageValidationError | null {
  if (!(ACCEPTED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
    return 'type'
  }
  if (file.size > MAX_IMAGE_SIZE) return 'size'
  return null
}

export async function uploadImage(file: File): Promise<string> {
  const body = new FormData()
  body.append('file', file)
  body.append('upload_preset', UPLOAD_PRESET)

  // Plain ky, NOT useApi(), because dont need and cant send Clerk bearer token
  const { secure_url } = await ky
    .post(UPLOAD_URL, { body, timeout: 60_000 })
    .json<CloudinaryUploadResponse>()

  return secure_url
}

export function useUploadImage() {
  return useMutation({ mutationFn: uploadImage })
}
