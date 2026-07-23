// components/admin/homepage/comparisons/ui/page.tsx
import { Compare } from '@/components/ui/compare';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import TrueFocus from '@/components/TrueFocus';

type RoleData = {
  text: string;
  image: string | null;
  description: string;
};

type Comparison = {
  _id: string;
  cybrom: RoleData;
  competitor: RoleData;
};

type Props = {
  comparisons: Comparison[];
};

export default async function ComparisonPage() {
  const api = process.env.NEXT_PUBLIC_BASE_URL || 'https://cybrom.com';
  let comparisons: Comparison[] = [];

  try {
    const response = await fetch(`${api}/api/homepage/comparison`);
    const data = await response.json();
    comparisons = data?.data || [];
  } catch (error) {
    console.error('Error loading data:', error);
  }

  return (
    <section className='p-3'>
      <TrueFocus
        sentence="Competitor Cybrom"
        manualMode={true}
        blurAmount={5}
        borderColor="red"
        animationDuration={1}
        pauseBetweenAnimations={1}
      />
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
        {comparisons.length === 0 ? (
          <div className="col-span-3">
            <Skeleton className="h-10 w-1/3 mx-auto" />
            <Skeleton className="h-6 w-1/2 mx-auto" />
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        ) : (
          comparisons.map((item, index) => (
            <div
              key={index}
              className='p-3 border rounded-3xl dark:bg-neutral-900 bg-neutral-100 border-neutral-200 dark:border-neutral-800 px-3'
            >
              <Compare
                firstImage={item.cybrom.image || ''}
                secondImage={item.competitor.image || ''}
                firstImageClassName="object-cover object-center"
                secondImageClassname="object-cover object-center"
                className="h-[250px] w-full md:h-[350px] md:w-[100%]"
                slideMode="hover"
              />
            </div>
          ))
        )}
      </div>
    </section>
  );
}
