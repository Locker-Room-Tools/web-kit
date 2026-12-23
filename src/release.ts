/** Presentation fields only. Each site owns its release source, ordering and URLs. */
export interface Release {
  tag: string;
  date: string;
  when: string;
  title: string;
  summary: string;
  prerelease?: boolean;
  archive?: boolean;
  breaking?: boolean;
}
