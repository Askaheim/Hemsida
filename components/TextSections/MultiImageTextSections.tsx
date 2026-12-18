import Typography from '@/components/Typography/Typography'
import { cn } from '@/utils/utils'
import { ContentfulLivePreview } from '@contentful/live-preview'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import Image from 'next/image'
import React from 'react'
import { richTextOptions } from '../RichTextOptions/RichTextOptions'
import { BlockProps, SectionProps } from './TextSection.types'

export type SectionImageItem = {
    _id?: string
    title?: string
    url: string
    description?: string
    sys?: {
        id: string
    }
}

export type MultiImageBlockProps = Omit<BlockProps, 'sectionImage'> & {
    sectionImages?: SectionImageItem[]
}

type MultiImageTextBlockComponentProps = React.HTMLAttributes<HTMLDivElement> & {
    block: MultiImageBlockProps
    variant?: 'light' | 'dark'
    showImage?: boolean
}

export const MultiImageCenterTextBlock: React.FC<MultiImageTextBlockComponentProps> = ({
    block,
    className,
    showImage = true,
    ...props
}) => {
    const images = block.sectionImages ?? []

    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center gap-8 pt-20 pb-12 md:gap-10 lg:gap-12',
                className,
            )}
            {...props}
        >
            <div className='text-primaryText flex w-full flex-col gap-6 wrap-break-word'>
                <Typography
                    {...ContentfulLivePreview.getProps({
                        entryId: block.sys?.id ?? '',
                        fieldId: 'sectionTitle',
                        locale: 'us-EN',
                    })}
                    variant='h2'
                    className='font-advisor dark:text-text-primary-dark light:text-text-primary-light wrap-break-word hyphens-auto text-center font-normal'
                >
                    {block.sectionTitle}
                </Typography>
                <article
                    {...ContentfulLivePreview.getProps({
                        entryId: block.sys?.id ?? '',
                        fieldId: 'sectionText',
                        locale: 'us-EN',
                    })}
                    className='font-poppins dark:text-text-primary-dark light:text-text-primary-light flex flex-col gap-4 text-center text-xl font-normal'
                >
                    {block.sectionText &&
                        documentToReactComponents(block.sectionText.json, richTextOptions)}
                </article>
            </div>

            {showImage && images.length > 0 && (
                <div className='flex w-full flex-col gap-6'>
                    {images.map((image, idx) => (
                        <Image
                            key={image.sys?.id ?? image._id ?? idx}
                            src={image.url}
                            alt={image.description || image.title || 'Bild för text blocket'}
                            width={3120}
                            height={1760}
                            quality={100}
                            className='aspect-square h-full w-full rounded-lg object-cover object-center'
                            {...ContentfulLivePreview.getProps({
                                assetId: image.sys?.id ?? '',
                                fieldId: 'file',
                                locale: 'sv-SE',
                            })}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export const MultiImageTextBlock: React.FC<MultiImageTextBlockComponentProps> & {
    Section: React.FC<SectionProps>
} = ({ block, className, variant = 'dark', showImage = true, ...props }) => {
    const images = block.sectionImages ?? []

    return (
        <div
            className={cn(
                'grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10 md:group-data-[reverse="true"]:[&>div]:odd:order-2 md:[&>div]:even:order-2 md:group-data-[reverse="true"]:[&>div]:even:order-1',
                { 'text-white': variant === 'light' },
                className,
            )}
            {...props}
        >
            <div className='flex flex-col gap-6'>
                <Typography
                    {...ContentfulLivePreview.getProps({
                        entryId: block.sys?.id ?? '',
                        fieldId: 'sectionTitle',
                        locale: 'sv-SE',
                    })}
                    variant='h2'
                    className='font-advisor dark:text-text-primary-dark light:text-text-primary-light wrap-break-word'
                >
                    {block.sectionTitle}
                </Typography>
                <article
                    {...ContentfulLivePreview.getProps({
                        entryId: block.sys?.id ?? '',
                        fieldId: 'sectionText',
                        locale: 'sv-SE',
                    })}
                    className='font-poppins dark:text-text-primary-dark light:text-text-primary-light flex flex-col gap-4'
                >
                    {block.sectionText &&
                        documentToReactComponents(block.sectionText.json, richTextOptions)}
                </article>
            </div>

            {showImage && images.length > 0 && (
                <div className='flex flex-col gap-6'>
                    {images.map((image, idx) => (
                        <Image
                            key={image.sys?.id ?? image._id ?? idx}
                            src={image.url}
                            alt={image.description || image.title || 'Bild för text blocket'}
                            width={1760}
                            height={993}
                            className='w-full rounded-lg object-contain object-center'
                            {...ContentfulLivePreview.getProps({
                                assetId: image.sys?.id ?? '',
                                fieldId: 'file',
                                locale: 'sv-SE',
                            })}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

const Section: React.FC<SectionProps> = ({
    children,
    className,
    reverse = false,
    ...props
}) => {
    return (
        <section
            data-reverse={reverse}
            className={cn('group flex flex-col gap-8 md:gap-16', className)}
            {...props}
        >
            {children}
        </section>
    )
}

MultiImageTextBlock.Section = Section