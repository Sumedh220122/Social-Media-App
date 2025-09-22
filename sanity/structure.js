// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure = (S) =>
  S.list()
    .title('Blog')
    .items([
      S.documentTypeListItem('tweet').title('Tweets'),
      S.documentTypeListItem('comment').title('Comments'),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && !['tweet', 'comment'].includes(item.getId()),
      ),
    ])
