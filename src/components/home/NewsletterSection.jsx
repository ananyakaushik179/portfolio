
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const NewsletterSection = () => {
  return (
    <section className="py-24 px-6 bg-[#fdfbf7] flex flex-col items-center">
      <div className="max-w-md w-full text-center space-y-8">
        <h2 className="text-2xl md:text-3xl font-serif text-stone-800 italic">letters from us</h2>
        <p className="text-stone-500 font-light">
          Occasional thoughts, playlists, and visual inspiration sent to your inbox.
        </p>

        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <Input
            type="email"
            placeholder="your email address"
            className="text-center font-light border-stone-300 focus-visible:ring-stone-400 bg-transparent h-12"
          />
          <Button
            variant="outline"
            className="h-12 border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white transition-all uppercase tracking-widest text-xs"
          >
            Subscribe
          </Button>
        </form>

        <div className="pt-12 w-full flex items-center justify-center gap-4">
          <Separator className="w-12 bg-stone-300" />
          <span className="text-stone-300 text-xs font-serif italic">no spam, just peace</span>
          <Separator className="w-12 bg-stone-300" />
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
