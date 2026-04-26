import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_TITLE = 'Dhirendra Kumar | Web Designer & Frontend Developer';
const DEFAULT_DESCRIPTION =
  'Portfolio website of Dhirendra Kumar. Building modern, responsive websites for small businesses, shops, salons, and schools.';
const DEFAULT_KEYWORDS =
  'Dhirendra Kumar, frontend developer, web designer, React developer, small business website, salon website, school website, portfolio website';
const DEFAULT_IMAGE = '/images/og-cover.svg';

function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }

  tag.setAttribute('content', content);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }

  link.setAttribute('href', url);
}

function toAbsoluteUrl(pathOrUrl, origin) {
  if (!pathOrUrl) {
    return `${origin}${DEFAULT_IMAGE}`;
  }

  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }

  return `${origin}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

function Seo({
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  image = DEFAULT_IMAGE,
  type = 'website',
  noIndex = false,
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const configuredUrl = import.meta.env.VITE_SITE_URL;
    const normalizedConfiguredUrl = configuredUrl
      ? /^https?:\/\//i.test(configuredUrl)
        ? configuredUrl
        : `https://${configuredUrl}`
      : window.location.origin;
    const siteOrigin = normalizedConfiguredUrl.replace(/\/+$/, '');
    const pageUrl = `${siteOrigin}${pathname}`;
    const pageTitle = title ? `${title} | Dhirendra Kumar` : DEFAULT_TITLE;
    const pageDescription = description || DEFAULT_DESCRIPTION;
    const absoluteImage = toAbsoluteUrl(image, siteOrigin);

    document.title = pageTitle;

    setMeta('name', 'description', pageDescription);
    setMeta('name', 'keywords', keywords);
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    setMeta('name', 'theme-color', '#f3f4f8');

    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', 'Dhirendra Kumar Portfolio');
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', pageDescription);
    setMeta('property', 'og:url', pageUrl);
    setMeta('property', 'og:image', absoluteImage);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', pageTitle);
    setMeta('name', 'twitter:description', pageDescription);
    setMeta('name', 'twitter:image', absoluteImage);

    setCanonical(pageUrl);
  }, [description, image, keywords, noIndex, pathname, title, type]);

  return null;
}

export default Seo;
