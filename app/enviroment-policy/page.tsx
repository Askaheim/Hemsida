import Menu from '@/components/Navbar/Menu'
import PageTitle from '@/components/PageTitle/PageTitle'
import { embeddedRichTextOptions } from '@/components/RichTextOptions/EmbeddedRichTextOptions'
import { richTextOptions } from '@/components/RichTextOptions/RichTextOptions'
import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { GET_INTEGRETY_POLICY } from '@/queries'
import { ContentfulLivePreview } from '@contentful/live-preview'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { draftMode } from 'next/headers'

const policy = async () => {
    const { isEnabled } = await draftMode()
    const client = isEnabled ? previewClient : apolloClient

    const { data } = await client.query({
        query: GET_INTEGRETY_POLICY,
        variables: {
            preview: isEnabled,
            title: 'Kvalitet och miljöpolicy',
        },
    })

    const policyContent = data?.integretyPolicyCollection?.items

    return (
        <div className='min-h-screen bg-primaryBgLight text-gray-900 dark:bg-primaryBgDark dark:text-gray-100'>
            <Menu />
            <main className='section-contain mt-20 max-w-5xl'>
                <PageTitle>{policyContent[0].policyTitle}</PageTitle>
                {policyContent && (
                    <article
                        {...ContentfulLivePreview.getProps({
                            entryId: policyContent[0]?.sys?.id,
                            fieldId: 'policy',
                            locale: 'sv-SE',
                        })}
                        className='my-16 px-4 md:my-32'
                    >
                        {documentToReactComponents(
                            policyContent[0].policyText.json,
                            embeddedRichTextOptions({
                                renderEmbeddedEntry: (node) => {
                                    const entryId = node.data.target?.sys?.id

                                    const embeddedEntry =
                                        policyContent[0].policyText.links.entries.block.find(
                                            (entry: any) => entry.sys.id === entryId
                                        )

                                    if (!embeddedEntry) return null

                                    switch (embeddedEntry.__typename) {
                                        case 'IntegretyPolicy':
                                            return (
                                                <details
                                                    key={embeddedEntry.sys.id}
                                                    className='my-6 rounded-lg border border-gray-300 p-4 dark:border-gray-700'
                                                >
                                                    <summary className='cursor-pointer font-semibold'>
                                                        {embeddedEntry.policyTitle}
                                                    </summary>

                                                    <div className='mt-4'>
                                                        {documentToReactComponents(
                                                            embeddedEntry.policyText.json,
                                                            richTextOptions
                                                        )}
                                                    </div>
                                                </details>
                                            )

                                        default:
                                            return null
                                    }
                                },
                            })
                        )}
                    </article>
                )}
            </main>
        </div>
    )
}
export default policy