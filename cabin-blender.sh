set -e
BLENDER_RUNTIME="${BLENDER_RUNTIME:-$HOME/Library/Application Support/Steam/steamapps/common/Blender/Blender.app/Contents/MacOS/Blender}"
"$BLENDER_RUNTIME" -b --factory-startup -t 3 --python-exit-code 1 -P interior.py
