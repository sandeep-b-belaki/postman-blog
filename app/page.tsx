import { redirect } from 'next/navigation';

export default function Home() {
  // Automatically redirect the root domain (/) to your blog post URL
  redirect('/blog/postman-beyond-basics');
}
