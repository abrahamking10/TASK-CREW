import TaskCard from "./(components)/TaskCard";
import TaskCarousel from "./(components)/TaskCarousel";
import FullCarousel from "./(components)/FullCarousel";

export default function Home() {
  return (
    <main className="flex flex-col flex-1 items-start justify-start bg-zinc-50 font-sans dark:bg-black py-8 px-8">
      <div className="flex flex-col items-center justify-center w-full h-[40vh]">
        <div className="flex flex-col items-center my-4">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold font-mono w-full sm:w-3/4 text-center px-4">Task management built for real <span className="text-green-600 italic underline font-bold">accountability</span></h1>
          <p className="text-sm sm:text-base md:text-lg font-medium w-full sm:w-3/4 md:w-1/2 text-center px-4 mt-4">Task Crew helps families and businesses assign tasks, track progress, and stay organized, keeping you in control.</p>
        </div>
      </div>
      <FullCarousel />
    </main>
  );
}
