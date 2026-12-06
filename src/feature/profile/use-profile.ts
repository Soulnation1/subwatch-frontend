import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getProfile,
  removeProfilePicture,
  uploadProfilePicture,
  type Profile,
} from "./profile-api";

export const useProfile = () => useQuery({ queryKey: ["profile"], queryFn: getProfile });

const useProfileMutation = <TVariables>(mutationFn: (variables: TVariables) => Promise<Profile>) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: (profile) => {
      queryClient.setQueryData(["profile"], profile);
      // The dashboard header shows the same avatar.
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
};

// TODO: call PATCH /api/profile once the backend supports it. For now the change
// is only applied to the cached profile.
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useProfileMutation(async (input: { fullName: string }) => {
    const current = queryClient.getQueryData<Profile>(["profile"]);
    if (!current) throw new Error("Profile isn't loaded yet.");
    return { ...current, ...input };
  });
};

export const useUploadProfilePicture = () => useProfileMutation(uploadProfilePicture);

export const useRemoveProfilePicture = () => useProfileMutation(() => removeProfilePicture());
