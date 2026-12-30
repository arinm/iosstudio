import type home from "@/content/en/home.json";
import type ui from "@/content/en/ui.json";

/** The English files are the shape every language has to follow;
 *  `npm run check:content` compares them. */
export type Ui = typeof ui;
export type Home = typeof home;
