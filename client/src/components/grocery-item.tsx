import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MoreVertical, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { type GroceryItem as GroceryItemType } from "@shared/schema";
import { cn } from "@/lib/utils";

interface GroceryItemProps {
  item: GroceryItemType;
}

const frequencyConfig = {
  weekly: { color: "bg-green-100 text-green-800", label: "Weekly" },
  "bi-weekly": { color: "bg-blue-100 text-blue-800", label: "Bi-weekly" },
  monthly: { color: "bg-purple-100 text-purple-800", label: "Monthly" },
} as const;

export function GroceryItem({ item }: GroceryItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateItemMutation = useMutation({
    mutationFn: async (updates: Partial<GroceryItemType>) => {
      const response = await apiRequest("PATCH", `/api/grocery-items/${item.id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/grocery-items"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update item. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteItemMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/grocery-items/${item.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/grocery-items"] });
      toast({
        title: "Item deleted",
        description: "The grocery item has been deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error", 
        description: "Failed to delete item. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePurchasedChange = (checked: boolean) => {
    updateItemMutation.mutate({ purchased: checked });
  };

  const handleDelete = () => {
    setIsDeleting(true);
    deleteItemMutation.mutate();
  };

  const frequencyStyle = frequencyConfig[item.frequency as keyof typeof frequencyConfig] || 
    { color: "bg-gray-100 text-gray-800", label: item.frequency };

  return (
    <div className={cn(
      "flex items-center justify-between p-3 bg-gray-50 rounded-lg transition-opacity",
      item.purchased && "opacity-60"
    )}>
      <div className="flex items-center space-x-3">
        <Checkbox
          checked={item.purchased}
          onCheckedChange={handlePurchasedChange}
          disabled={updateItemMutation.isPending}
          className="data-[state=checked]:bg-fresh-green data-[state=checked]:border-fresh-green"
          data-testid={`checkbox-item-${item.id}`}
        />
        <div>
          <p 
            className={cn(
              "font-medium text-gray-900",
              item.purchased && "line-through"
            )}
            data-testid={`text-item-name-${item.id}`}
          >
            {item.name}
          </p>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span 
              className={`${frequencyStyle.color} px-2 py-1 rounded-full text-xs`}
              data-testid={`badge-frequency-${item.id}`}
            >
              {frequencyStyle.label}
            </span>
            <span data-testid={`text-shop-${item.id}`}>{item.shop}</span>
          </div>
        </div>
      </div>
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-gray-400 hover:text-gray-600"
            data-testid={`button-menu-${item.id}`}
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem 
            onClick={handleDelete}
            disabled={isDeleting || deleteItemMutation.isPending}
            className="text-red-600 focus:text-red-600"
            data-testid={`button-delete-${item.id}`}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            {isDeleting || deleteItemMutation.isPending ? "Deleting..." : "Delete"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
