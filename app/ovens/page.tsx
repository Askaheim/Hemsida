import Menu from '@/components/Navbar/Menu'
import PageTitle from '@/components/PageTitle/PageTitle'
import {
    MultiImageBlockProps,
    MultiImageCenterTextBlock,
    MultiImageTextBlock,
} from '@/components/TextSections/MultiImageTextSections'
import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { GET_OVENS } from '@/queries'
import { Metadata } from 'next'
import { draftMode } from 'next/headers'

export const metadata: Metadata = {
    title: 'Kakelugnar',
    description: `Kakelugnar som tjänst`,
}

const Ovens = async () => {
    const { isEnabled } = await draftMode()
    const client = isEnabled ? previewClient : apolloClient

    const { data } = await client.query({
        query: GET_OVENS,
        variables: {
            preview: isEnabled,
        },
    })

    const ovensData = data?.tileovenspageTextSectionsCollection?.items ?? []

    const mappedOvensData: MultiImageBlockProps[] = [...ovensData]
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
        <main className='bg-primaryBgLight dark:bg-primaryBgDark'>
            <Menu withBg={true} />
            <section className='relative z-10 min-h-screen'>
                <div className='mx-auto mt-20 px-6 md:px-12 md:py-12'>
                    <PageTitle>Kakelugnar</PageTitle>
                    <div className='flex flex-col py-6'>
                        {mappedOvensData.map((block) =>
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

export default Ovens