#!/bin/zsh
cd "$(dirname "$0")"
"$HOME/Library/Application Support/Steam/steamapps/common/Blender/Blender.app/Contents/MacOS/Blender" -t 3 -b --factory-startup --python-exit-code 2 -P gloves.py
