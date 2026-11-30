import Menu from '@/components/Navbar/Menu'
import PageTitle from '@/components/PageTitle/PageTitle'
import { MultiImageBlockProps, MultiImageCenterTextBlock, MultiImageTextBlock } from '@/components/TextSections/MultiImageTextSections'
import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { GET_CHIMNEYS } from '@/queries'
import { Metadata } from 'next'
import { draftMode } from 'next/headers'

export type SectionImageProps = {
    _id?: string
    title?: string
    url: string
    description?: string
    sys?: {
        id: string
    }
}

export type BlockProps = {
    _id?: string
    sectionTitle?: string
    sectionText?: any
    sectionImage?: SectionImageProps | null
    sectionImages?: SectionImageProps[]
    order: number
    centerTextsection?: boolean
    sys?: {
        id: string
    }
}

export const metadata: Metadata = {
    title: 'Chimneys',
    description: `Skorstenar & Murbruk`,
}

const Chimneys = async () => {
    const { isEnabled } = await draftMode()
    const client = isEnabled ? previewClient : apolloClient

    const { data } = await client.query({
        query: GET_CHIMNEYS,
        variables: {
            preview: isEnabled,
        },
    })

    const chimneyData = data?.chimneyTextSectionsCollection?.items ?? []

    const mappedChimneyData: MultiImageBlockProps[] = [...chimneyData]
        .map((section) => ({
            _id: section._id,
            sectionTitle: section.sectionTitle,
            sectionText: section.sectionText,
            sectionImages: section.sectionImageCollection?.items ?? [],
            order: section.order,
            sys: section.sys,
            centerTextsection: section.centerTextsection,
        }))
        .sort((a, b) => a.order - b.order)

    return (
        <main className="bg-primaryBgLight dark:bg-primaryBgDark">
            <Menu withBg={true} />
            <section className=" relative z-10 min-h-screen  ">
                <div className="mx-auto mt-20 md:py-12 px-6 md:px-12">
                    <PageTitle>Murstock och skorstenar</PageTitle>
                    <div className='flex flex-col py-6'>
                        {mappedChimneyData.map((block) =>
                            block.centerTextsection === true ? (
                                <MultiImageCenterTextBlock
                                    key={block.sys?.id ?? block.order}
                                    className='py-8 lg:py-10'
                                    block={block}
                                    showImage={true}
                                />
                            ) : (
                                <MultiImageTextBlock.Section
                                    key={block.sys?.id ?? block.order}
                                    className='my-12'
                                    reverse={block.order % 2 === 0}
                                >
                                    <MultiImageTextBlock block={block} showImage={true} />
                                </MultiImageTextBlock.Section>
                            ),
                        )}
                    </div>


                </div>
            </section>
        </main>
    )
}
export default Chimneys
