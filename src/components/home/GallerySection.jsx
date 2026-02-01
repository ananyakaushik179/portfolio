
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const thoughts = [
  { id: 1, title: "Morning Light", date: "Oct 12", content: "The way the sun hits the corner of the room, creating a perfect triangle of warmth." },
  { id: 2, title: "Silence", date: "Oct 15", content: "There is a loud kind of comfort in the silence of a Sunday morning." },
  { id: 3, title: "Coffee Stains", date: "Oct 18", content: "Imperfect circles on a wooden table. Evidence of life, of presence." },
  { id: 4, title: "Turning Pages", date: "Oct 20", content: "The smell of old paper and the sound of a story unfolding." },
];

const GallerySection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-serif text-stone-800 mb-12 text-center italic">collected moments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {thoughts.map((thought, index) => (
            <motion.div
              key={thought.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-white hover:shadow-sm transition-all duration-300 border-stone-100 hover:border-stone-300">
                <CardContent className="p-8 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-xs font-sans tracking-widest text-stone-400 uppercase">{thought.date}</span>
                    <h3 className="mt-4 text-xl font-serif text-stone-800">{thought.title}</h3>
                    <p className="mt-4 text-sm text-stone-500 font-light leading-relaxed">
                      {thought.content}
                    </p>
                  </div>
                  <div className="mt-8 self-end w-2 h-2 bg-stone-200" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
