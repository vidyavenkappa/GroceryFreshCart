import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Search, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddItemModal } from "../components/add-item-modal";
import { CategoryCard } from "../components/category-card";
import { type GroceryItem } from "@shared/schema";

export default function Home() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const { data: groceryItems = [], isLoading } = useQuery<GroceryItem[]>({
    queryKey: ["/api/grocery-items"],
  });

  const filteredItems = groceryItems.filter(item => {
    if (activeFilter === "all") return true;
    if (activeFilter === "pending") return !item.purchased;
    return item.frequency === activeFilter;
  });

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, GroceryItem[]>);

  const totalItems = groceryItems.length;
  const pendingItems = groceryItems.filter(item => !item.purchased).length;
  const purchasedItems = groceryItems.filter(item => item.purchased).length;
  const weeklyItems = groceryItems.filter(item => item.frequency === "weekly").length;

  const filterButtons = [
    { key: "all", label: "All Items" },
    { key: "weekly", label: "Weekly" },
    { key: "bi-weekly", label: "Bi-weekly" },
    { key: "monthly", label: "Monthly" },
    { key: "pending", label: "Pending" }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-fresh-green">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen font-inter">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-fresh-green rounded-xl p-2">
                <ShoppingCart className="text-white h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">FreshCart</h1>
                <p className="text-sm text-gray-500">Smart Grocery Management</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => setIsAddModalOpen(true)}
                className="bg-fresh-green text-white hover:bg-green-600"
                data-testid="button-add-item"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-search">
                <Search className="h-5 w-5 text-gray-500" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Items</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-total-items">{totalItems}</p>
              </div>
              <div className="bg-blue-50 p-2 rounded-lg">
                <ShoppingCart className="h-5 w-5 text-sky-blue" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending</p>
                <p className="text-2xl font-bold text-orange-600" data-testid="text-pending-items">{pendingItems}</p>
              </div>
              <div className="bg-orange-50 p-2 rounded-lg">
                <div className="h-5 w-5 rounded-full border-2 border-orange-500"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Purchased</p>
                <p className="text-2xl font-bold text-fresh-green" data-testid="text-purchased-items">{purchasedItems}</p>
              </div>
              <div className="bg-green-50 p-2 rounded-lg">
                <div className="h-5 w-5 rounded-full bg-fresh-green flex items-center justify-center">
                  <div className="h-2 w-2 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">This Week</p>
                <p className="text-2xl font-bold text-purple-600" data-testid="text-weekly-items">{weeklyItems}</p>
              </div>
              <div className="bg-purple-50 p-2 rounded-lg">
                <div className="h-5 w-5 grid grid-cols-7 gap-px">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="bg-purple-500 rounded-sm h-full"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {filterButtons.map(({ key, label }) => (
            <Button
              key={key}
              variant={activeFilter === key ? "default" : "secondary"}
              size="sm"
              onClick={() => setActiveFilter(key)}
              className={activeFilter === key 
                ? "bg-fresh-green text-white hover:bg-green-600" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }
              data-testid={`button-filter-${key}`}
            >
              {label}
            </Button>
          ))}
        </div>
      </section>

      {/* Category Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {Object.entries(groupedItems).map(([category, items]) => (
            <CategoryCard 
              key={category} 
              category={category} 
              items={items} 
            />
          ))}
          
          {Object.keys(groupedItems).length === 0 && (
            <div className="col-span-full text-center py-12">
              <ShoppingCart className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No items found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {activeFilter === "all" 
                  ? "Get started by adding your first grocery item."
                  : `No items match the ${activeFilter} filter.`
                }
              </p>
              <div className="mt-6">
                <Button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-fresh-green text-white hover:bg-green-600"
                  data-testid="button-add-first-item"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Item
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden">
        <Button 
          size="icon"
          onClick={() => setIsAddModalOpen(true)}
          className="h-14 w-14 rounded-full bg-fresh-green text-white hover:bg-green-600 shadow-lg"
          data-testid="button-add-item-mobile"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>

      <AddItemModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </div>
  );
}
