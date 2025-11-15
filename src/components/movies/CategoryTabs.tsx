import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type MovieCategory = 'popular' | 'top_rated' | 'now_playing';

interface CategoryTabsProps {
  category: MovieCategory;
  onCategoryChange: (value: MovieCategory) => void;
  children: React.ReactNode;
}

const CategoryTabs = ({ category, onCategoryChange, children }: CategoryTabsProps) => {
  return (
    <Tabs value={category} onValueChange={(value) => onCategoryChange(value as MovieCategory)} className="w-full">
      <TabsList className="glass-strong border-white/20 px-1 sm:px-2 gap-1 sm:gap-2 rounded-3xl h-auto sm:h-12 flex-wrap sm:flex-nowrap w-full sm:w-auto">
        <TabsTrigger 
          value="popular"
          className="data-[state=active]:glass data-[state=active]:text-yellow-400 data-[state=active]:shadow-lg data-[state=active]:shadow-yellow-400/20 transition-all duration-300 rounded-2xl px-3 sm:px-6 py-2 sm:py-1 text-sm sm:text-base flex-1 sm:flex-initial min-w-0"
        >
          <span className="truncate">Populares</span>
        </TabsTrigger>
        <TabsTrigger 
          value="top_rated"
          className="data-[state=active]:glass data-[state=active]:text-yellow-400 data-[state=active]:shadow-lg data-[state=active]:shadow-yellow-400/20 transition-all duration-300 rounded-2xl px-3 sm:px-6 py-2 sm:py-1 text-sm sm:text-base flex-1 sm:flex-initial min-w-0"
        >
          <span className="truncate">Mais Bem Avaliados</span>
        </TabsTrigger>
        <TabsTrigger 
          value="now_playing"
          className="data-[state=active]:glass data-[state=active]:text-yellow-400 data-[state=active]:shadow-lg data-[state=active]:shadow-yellow-400/20 transition-all duration-300 rounded-2xl px-3 sm:px-6 py-2 sm:py-1 text-sm sm:text-base flex-1 sm:flex-initial min-w-0"
        >
          <span className="truncate">Em Cartaz</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value={category} className="mt-6 sm:mt-8 animate-slide-up">
        {children}
      </TabsContent>
    </Tabs>
  );
};

export default CategoryTabs;

