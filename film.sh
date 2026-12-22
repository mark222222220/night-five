#!/bin/sh
set -eu
node film-mix.cjs
N=$(node -p "require('./film/drives.json').length")
"${FFMPEG:-ffmpeg}" -v warning -nostdin -y -framerate 30 -i film/%04d.jpg -f f32le -ar 48000 -ac 2 -i film/mix.raw -frames:v "$N" -c:v libx264 -threads 3 -preset veryfast -crf 17 -pix_fmt yuv420p -vf "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 224k -movflags +faststart -shortest "film/Поездка.mp4"
