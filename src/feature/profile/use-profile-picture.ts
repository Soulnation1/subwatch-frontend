import { toast } from "@/components/ui/toast";
import * as ImagePicker from "expo-image-picker";
import { validateProfilePicture } from "./profile-api";
import { useRemoveProfilePicture, useUploadProfilePicture } from "./use-profile";

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Please try again.";

// Shared by the profile and edit-profile screens.
export function useProfilePicture() {
  const upload = useUploadProfilePicture();
  const remove = useRemoveProfilePicture();
  const busy = upload.isPending || remove.isPending;

  const pickPicture = async () => {
    if (busy) return;
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (result.canceled || !result.assets?.[0]) return;

      const asset = result.assets[0];
      const invalid = validateProfilePicture(asset);
      if (invalid) {
        toast.error(invalid);
        return;
      }

      upload.mutate(asset, {
        onSuccess: () => toast.success("Profile picture updated"),
        onError: (e) => toast.error(errorMessage(e)),
      });
    } catch (e) {
      toast.error(errorMessage(e));
    }
  };

  const removePicture = () => {
    remove.mutate(undefined, {
      onSuccess: () => toast.success("Profile picture removed"),
      onError: (e) => toast.error(errorMessage(e)),
    });
  };

  return {
    pickPicture,
    removePicture,
    busy,
    uploading: upload.isPending,
    removing: remove.isPending,
  };
}
