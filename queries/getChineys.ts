import { gql } from '@apollo/client'

export const GET_CHIMNEYS = gql`
query getChimneysData($preview: Boolean) {
  chimneyTextSectionsCollection(limit: 10, preview: $preview) {
    items {
      _id
      sys {
        id
      }
      sectionTitle
      sectionText {
        json
      }
      sectionImageCollection {
        items {
          _id
          title
          url
          sys {
            id
          }
          description
        }
      }
      order
      centerTextsection
    }
  }
}
`
