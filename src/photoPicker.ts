import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

/**
 * Take or choose a square photo and copy it into the app's documents folder so it
 * survives app restarts. Returns the saved uri, or null if cancelled/denied.
 */
export async function pickItemPhoto(source: 'camera' | 'library'): Promise<string | null> {
  if (source === 'camera') {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return null;
  }
  const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.6 };
  const result =
    source === 'camera' ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options);
  if (result.canceled) return null;
  const uri = result.assets[0].uri;

  // On web the picker gives a data: URI that can be stored as is.
  if (Platform.OS === 'web') return uri;

  const dir = new Directory(Paths.document, 'item-photos');
  if (!dir.exists) dir.create();
  const dest = new File(dir, `${Date.now()}.jpg`);
  await new File(uri).copy(dest);
  return dest.uri;
}

/** Delete a photo saved by pickItemPhoto (no-op on web). */
export function deleteItemPhoto(uri: string) {
  if (Platform.OS === 'web') return;
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // Already gone: nothing to do.
  }
}
