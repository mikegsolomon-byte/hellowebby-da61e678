import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.hellowebby.com";

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
  /** true = keep out of search and do not follow links; "follow" = keep out of search but still follow links. */
  noindex?: boolean | "follow";
}

const PageMeta = ({ title, description, path, noindex }: PageMetaProps) => {
  const url = `${SITE_URL}${path}`;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {noindex ? (
        <meta name="robots" content={noindex === "follow" ? "noindex, follow" : "noindex,nofollow"} />
      ) : null}
    </Helmet>
  );
};

export default PageMeta;
