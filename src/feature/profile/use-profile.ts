import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getProfile,
  removeProfilePicture,
  updateProfile,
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

export const useUpdateProfile = () => useProfileMutation(updateProfile);

export const useUploadProfilePicture = () => useProfileMutation(uploadProfilePicture);

export const useRemoveProfilePicture = () => useProfileMutation(() => removeProfilePicture());
