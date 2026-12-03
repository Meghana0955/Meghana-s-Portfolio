import { redirect } from 'next/navigation';

// The portfolio is a single page — send old section URLs to the matching anchor.
export default function Page() {
  redirect('/#recognition');
}
