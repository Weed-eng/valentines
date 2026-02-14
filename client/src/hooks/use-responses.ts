import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateResponse() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertResponse) => {
      const validated = api.responses.create.input.parse(data);
      const res = await fetch(api.responses.create.path, {
        method: api.responses.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.responses.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Something went wrong with saving your answer!");
      }
      return api.responses.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate any queries if we had a list view, for now just success toast
      console.log("Response saved!");
    },
    onError: (error) => {
      console.error("Failed to save response:", error);
      toast({
        title: "Oops!",
        description: "Could not save your response, but I know you meant YES! 😉",
        variant: "destructive",
      });
    },
  });
}
