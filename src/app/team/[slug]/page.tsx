import MemberProfileClient from './MemberProfileClient';

export async function generateStaticParams() {
    return [
        { slug: 'noman-ghafoor' },
        { slug: 'ameer-hamza' },
        { slug: 'ameer-hamza-mobile' },
        { slug: 'olivia' },
        { slug: 'liam' },
        { slug: 'noah' },
        { slug: 'ethan' },
        { slug: 'sophia' },
    ];
}

export default function Page() {
    return <MemberProfileClient />;
}
