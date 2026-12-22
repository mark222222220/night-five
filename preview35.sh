#!/bin/sh
set -eu
node mix35.cjs
N=$(node -p "require('./take35/drives.json').length")
"${FFMPEG:-ffmpeg}" -v warning -nostdin -y -framerate 30 -i take35/%04d.jpg -f f32le -ar 48000 -ac 2 -i take35/mix.raw -frames:v "$N" -c:v libx264 -threads 3 -preset veryfast -crf 21 -maxrate 19M -bufsize 30M -pix_fmt yuv420p -vf "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 224k -movflags +faststart -shortest "take35/Дрифт и магнитола.mp4"
