export interface Video {
    id: string;
    key: string;       // YouTube ID
    name: string;
    site: string;      // e.g. "YouTube"
    type: string;      // e.g. "Trailer", "Teaser"
    official: boolean;
}
