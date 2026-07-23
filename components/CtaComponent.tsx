import CardSwap, { Card } from './CardSwap';
import Image from 'next/image';

export default function Demo() {
  return (
    <div className="flex bg-[#175F8E] h-[500px] m-6 rounded-2xl overflow-hidden">
      
      {/* Left content - now centered properly */}
      <div className="w-full flex flex-col justify-center items-center text-left px-6 gap-4">
        <span className="inline-block bg-yellow-300 text-yellow-900 font-bold text-xs px-2 py-1 rounded-full">
          Work in Progress
        </span>

        <h2 className="text-3xl font-bold text-white">Join Us Today!</h2>

        <p className="text-lg text-white">
          Sign up now and explore the amazing features we have for you.
        </p>

        {/* Images section */}
        <div className="flex flex-wrap justify-center gap-3 mb-4 mt-2">
          <Image
            src="/images/logo1.png"
            alt="Logo 1"
            width={60}
            height={60}
            className="rounded-full"
          />
          <Image
            src="/images/logo2.png"
            alt="Logo 2"
            width={60}
            height={60}
            className="rounded-full"
          />
          <Image
            src="/images/logo3.png"
            alt="Logo 3"
            width={60}
            height={60}
            className="rounded-full"
          />
        </div>

        <button className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
          Get Started
        </button>
      </div>

      {/* Right CardSwap section */}
      <div className="w-[75%] h-full relative overflow-hidden">
        <CardSwap
          cardDistance={60}
          verticalDistance={70}
          delay={5000}
          pauseOnHover={false}
        >
          <Card>
            <h3>Card 1</h3>
            <p>Your content here</p>
          </Card>
          <Card>
            <h3>Card 2</h3>
            <p>Your content here</p>
          </Card>
          <Card>
            <h3>Card 3</h3>
            <p>Your content here</p>
          </Card>
        </CardSwap>
      </div>
    </div>
  );
}
