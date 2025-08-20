import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GroceryItem } from "@/components/grocery-item";
import { type GroceryItem as GroceryItemType } from "@shared/schema";

interface CategoryCardProps {
  category: string;
  items: GroceryItemType[];
}

const categoryConfig = {
  "Fruits & Vegetables": {
    gradient: "from-category-fruits to-yellow-400",
    icon: "🍎",
  },
  "Toiletries": {
    gradient: "from-category-toiletries to-purple-400", 
    icon: "🧴",
  },
  "Dairy & Eggs": {
    gradient: "from-category-dairy to-cyan-400",
    icon: "🧀",
  },
  "Pantry Staples": {
    gradient: "from-category-pantry to-orange-400",
    icon: "🍞",
  },
  "Meat & Seafood": {
    gradient: "from-category-meat to-red-400",
    icon: "🥩",
  },
  "Beverages": {
    gradient: "from-blue-500 to-blue-400",
    icon: "🥤",
  },
  "Snacks": {
    gradient: "from-yellow-500 to-yellow-400",
    icon: "🍿",
  },
  "Frozen Foods": {
    gradient: "from-cyan-500 to-cyan-400",
    icon: "🧊",
  },
} as const;

export function CategoryCard({ category, items }: CategoryCardProps) {
  const config = categoryConfig[category as keyof typeof categoryConfig] || {
    gradient: "from-gray-500 to-gray-400",
    icon: "📦",
  };

  const pendingItems = items.filter(item => !item.purchased).length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className={`bg-gradient-to-r ${config.gradient} p-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <span className="text-white text-lg">{config.icon}</span>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg" data-testid={`text-category-${category}`}>
                {category}
              </h3>
              <p className="text-white/80 text-sm" data-testid={`text-category-stats-${category}`}>
                {items.length} items • {pendingItems} pending
              </p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-white/80 hover:text-white hover:bg-white/10"
            data-testid={`button-add-to-category-${category}`}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        {items.length === 0 ? (
          <div className="text-center py-6 text-gray-500">
            <p className="text-sm">No items in this category</p>
          </div>
        ) : (
          items.map((item) => (
            <GroceryItem key={item.id} item={item} />
          ))
        )}
      </div>
    </div>
  );
}
