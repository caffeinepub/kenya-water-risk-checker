import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type CountyData, CountyRiskLevel } from "../backend";
import { useActor } from "./useActor";

export function useGetAllCounties() {
  const { actor, isFetching } = useActor();
  return useQuery<CountyData[]>({
    queryKey: ["counties"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCounties();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCountyByName(name: string) {
  const { actor, isFetching } = useActor();
  return useQuery<CountyData>({
    queryKey: ["county", name],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCountyByName(name);
    },
    enabled: !!actor && !isFetching && !!name,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateAllFields() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CountyData) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateAllFields(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["counties"] });
    },
  });
}

export { CountyRiskLevel };
