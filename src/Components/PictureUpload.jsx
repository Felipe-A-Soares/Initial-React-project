import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Clip from '../assets/clip.png'

const SUPPORTED_IMAGE_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/webp'
])

const MAX_PROFILE_IMAGE_BYTES = 16 * 1024

function canvasToBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => blob ? resolve(blob) : reject(new Error('Unable to process the selected image.')),
      'image/jpeg',
      quality
    )
  })
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Unable to read the selected image.'))
    reader.readAsDataURL(blob)
  })
}

async function createProfileImage(file) {
  if (!SUPPORTED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Select a PNG, JPEG, GIF, or WebP image.')
  }

  let bitmap

  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('Unable to process the selected image.')
  }

  try {
    let maxDimension = 512

    while (maxDimension >= 128) {
      const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(bitmap.width * scale))
      canvas.height = Math.max(1, Math.round(bitmap.height * scale))
      const context = canvas.getContext('2d')

      if (!context) {
        throw new Error('Unable to process the selected image.')
      }

      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)

      for (const quality of [0.82, 0.65, 0.45, 0.25, 0.1]) {
        const blob = await canvasToBlob(canvas, quality)
        if (blob.size < MAX_PROFILE_IMAGE_BYTES) {
          return blobToDataUrl(blob)
        }
      }

      maxDimension = Math.floor(maxDimension * 0.75)
    }

    throw new Error('The image is too complex. Select a smaller image.')
  } finally {
    bitmap.close()
  }
}

const PictureUpload = forwardRef(function PictureUpload(_, ref) {

  const [picturePreview, setPicturePreview] = useState('')
  const [pictureFile, setPictureFile] = useState(null)
  const pictureInput = useRef()

  useEffect(() => {
    return () => {
      if (picturePreview) {
        URL.revokeObjectURL(picturePreview)
      }
    }
  }, [picturePreview])

  function clearPicture() {
    setPicturePreview('')
    setPictureFile(null)
    pictureInput.current.value = ''
  }

  async function getProfileImage() {
    return pictureFile ? createProfileImage(pictureFile) : undefined
  }

  useImperativeHandle(ref, () => ({
    clear: clearPicture,
    getProfileImage
  }))

  function handlePictureChange(event) {
    const file = event.currentTarget.files?.[0]
    if (file && !SUPPORTED_IMAGE_TYPES.has(file.type)) {
      window.alert('Select a PNG, JPEG, GIF, or WebP image.')
      event.currentTarget.value = ''
      return
    }

    setPictureFile(file ?? null)
    setPicturePreview(file ? URL.createObjectURL(file) : '')
  }

  function handlePictureClick() {
    if (picturePreview) {
      if (window.confirm('Remove the selected picture?')) {
        clearPicture()
      }
      return
    }

    pictureInput.current.click()
  }

  return (
    <><button className="upload-picture" type="button" aria-label="Upload picture" title="Upload picture" onClick={handlePictureClick}>
        <img className={picturePreview ? 'picture-preview' : 'clip-fallback'} src={picturePreview || Clip} alt="" />
      </button>
      <input type="file" accept="image/png,image/jpeg,image/gif,image/webp" ref={pictureInput} name="picture" onChange={handlePictureChange} hidden />
    </>)
})

export default PictureUpload
