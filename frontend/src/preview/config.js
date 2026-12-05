// Never enable the local preview in a production build.
export const previewMode =
  process.env.NODE_ENV === 'development' &&
  process.env.REACT_APP_PREVIEW_MODE === 'true';
