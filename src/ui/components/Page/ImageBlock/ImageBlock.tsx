import { extractCaptionClasses, richTextKey } from '../../lib.js'
import { RichText } from '../../RichText/index.js'
import type { ImageBlockProps } from './ImageBlock.types'
import '../../tokens.css'
import './ImageBlock.css'

export const ImageBlock = ({ block }: ImageBlockProps) => {
  let cname = 'rotion-image-ratio-unknown'
  if (block.image?.width && block.image.height) {
    const { width, height } = block.image
    cname = width > height ? 'rotion-image-ratio-landscape' : 'rotion-image-ratio-portrait'
  }
  const { classes, caption } = extractCaptionClasses(block.image.caption)
  const wrapperClass = ['rotion-image', ...classes.map((v) => `rotion-image-opt-${v}`)].join(' ')

  return (
    <div className={wrapperClass}>
      <div className="rotion-image-area">
        <img className={`rotion-image-img ${cname}`} src={block.image?.src} alt="" />
      </div>
      <div className="rotion-image-caption">
        {caption.map((v, i) => (
          <RichText textObject={v} key={richTextKey(v.plain_text, i)} />
        ))}
      </div>
    </div>
  )
}

export default ImageBlock
