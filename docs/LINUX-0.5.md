# Archived native Linux preview

These instructions apply only to v0.5.0 Preview 1. See the [Windows guide](../README.md) for v0.6.1.

## Install and set Steam launch options


1. Fully exit Fields of Mistria. Download **`Mistria-Journal-v0.5.0-preview.1-Linux.ddcompanion`** from the [Linux preview release](https://github.com/H3lping/Mistria-Journal---DroidDeck-DSCompanion/releases/tag/v0.5.0-preview.1). Leave it packaged. GitHub’s automatic source archives are for development.
2. Place the file in `Download/DroidDeck/Companions/`. In DroidDeck Preview, open **Companion → Packages → All companions**, import the file and enable it for Fields of Mistria. Allow game file reads.
3. Use the **native Linux game**. In Steam, open **Library → Fields of Mistria → Properties → General → Launch Options**. Keep a copy of any existing options. Replace the old journal line with this single line.

```sh
sh -c 'if [ -r ./mj-start.sh ]; then exec sh ./mj-start.sh "$@"; else exec "$@"; fi' -- %command%
```

4. Launch from Steam through DroidDeck. Open the companion and tap **⚙**. Look for **Linux reader**, **Save read** and the expected saved date. The Linux environment needs Python 3 for save tracking.

If the script is missing, Steam starts normally without automatic tracking. Re-enable the package with the game closed, then check **⚙ → Run check** for OK beside both files. Restore your previous options if uninstalling permanently.
