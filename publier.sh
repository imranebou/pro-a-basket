#!/bin/zsh
# Publie sur GitHub Pages ce qui a changé (appelé après la mise à jour quotidienne). Ne fait rien s'il n'y a pas de changement.
cd "$(dirname "$0")" || exit 1
export PATH=/opt/homebrew/bin:/usr/bin:/bin
git add data.js stats.js photos.js ligues.js coord.js photos_j photos_l photos_hd 2>/dev/null
git diff --cached --quiet && { echo "Rien à publier"; exit 0; }
git commit -q -m "Mise à jour automatique des données $(date +%d/%m/%Y)" || exit 1
git push -q "https://x-access-token:$(gh auth token)@github.com/imranebou/pro-a-basket.git" main && echo "Publié"
