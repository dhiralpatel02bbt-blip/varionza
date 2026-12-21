/** Turns a heading into the id used for its #section link. */
export const slug = (title: string) => title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
