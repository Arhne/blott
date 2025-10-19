export function timeFormat(unixTime: number) {
  const date = new Date(unixTime * 1000);
  return date.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export const news = [
  {
    id: 1,
    url: "https://example.com/news1",
    image: "/images/news1.jpg",
    headline: "New Feature Released",
    summary: "We have released a new feature that will enhance your experience.",
    datetime: "212 June 2021",
  },
  {
    id: 2,
    url: "https://example.com/news2",
    image: "/images/news2.jpg",
    headline: "Company Achieves Milestone",
    summary: "Our services will be down for scheduled maintenance on June 5th.",
    datetime: "12 June 2021",
  },
  {
    id: 3,
    url: "https://example.com/news2",
    image: "/images/news2.jpg",
    headline: "Company Achieves Milestone",
    summary: "Our services will be down for scheduled maintenance on June 5th.",
    datetime: "12 June 2021",
  },
  {
    id: 4,
    url: "https://example.com/news2",
    image: "/images/news2.jpg",
    headline: "Company Achieves Milestone",
    summary: "Our services will be down for scheduled maintenance on June 5th.",
    datetime: "12 June 2021",
  },
];