import Link from 'next/link';
export default function NotFound() { return <><h1>Page not found</h1><p className="mt-2">The address may have changed. Start again from Home.</p><Link className="btn btn-main mt-4" href="/">Go to Home</Link></>; }
